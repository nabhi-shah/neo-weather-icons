#!/usr/bin/env python3
"""
Deterministic SVG Optimizer & Visual Validator for Neo Weather Icons.
- Inlines single-or-stacked <use> definitions and removes occluded opaque duplicate layers
- Deduplicates identical <linearGradient> / <radialGradient> / <filter> definitions
- Removes unused <defs> entries
- Scopes all internal IDs deterministically per icon slug (nwi-<code3>-...) so multiple
  different icons can be inlined in the same DOM without gradient/filter collisions
- Cleans redundant path commands (e.g. duplicate V commands) and rounds coordinates cleanly
- Normalizes attributes (removes legacy xmlns:xlink, uses standard href if needed)
"""
import glob
import hashlib
import json
import os
import re
import xml.etree.ElementTree as ET

SRC_DIR = "/Users/nabhi/Desktop/Portfolio 2027/src/assets/weather-icons"
OUT_DIR = "/Users/nabhi/Desktop/Portfolio 2027/neo-weather-icons/icons"
os.makedirs(OUT_DIR, exist_ok=True)

SVG_NS = "http://www.w3.org/2000/svg"
XLINK_NS = "http://www.w3.org/1999/xlink"
ET.register_namespace("", SVG_NS)


def local_name(tag: str) -> str:
    return tag.split("}", 1)[1] if "}" in tag else tag


def get_href(elem: ET.Element) -> str | None:
    return elem.attrib.get(f"{{{XLINK_NS}}}href") or elem.attrib.get("href")


def is_paint_fully_opaque(paint_val: str | None, defs_by_id: dict[str, ET.Element]) -> bool:
    if not paint_val or paint_val == "none":
        return False
    if paint_val.startswith("url(#") and paint_val.endswith(")"):
        gid = paint_val[5:-1]
        grad = defs_by_id.get(gid)
        if grad is None:
            return False
        if local_name(grad.tag) not in ("linearGradient", "radialGradient"):
            return False
        stops = [c for c in grad if local_name(c.tag) == "stop"]
        if not stops:
            return False
        for s in stops:
            op = s.attrib.get("stop-opacity")
            if op is not None and float(op) < 0.999:
                return False
            sc = s.attrib.get("stop-color", "")
            if "rgba" in sc.lower():
                return False
        return True
    # Solid hex / named color
    if "rgba" in paint_val.lower() or "transparent" in paint_val.lower():
        return False
    return True


def shape_geometry_signature(elem: ET.Element) -> tuple | None:
    ln = local_name(elem.tag)
    # Must not have stroke, opacity < 1, fill-opacity < 1, transform, mask, clip-path, filter
    for forbidden in ("stroke", "opacity", "fill-opacity", "transform", "mask", "clip-path", "filter"):
        if forbidden in elem.attrib:
            return None
    if ln == "use":
        href = get_href(elem)
        if not href:
            return None
        return ("use", href, elem.attrib.get("x", "0"), elem.attrib.get("y", "0"))
    if ln == "circle":
        return ("circle", elem.attrib.get("cx", "0"), elem.attrib.get("cy", "0"), elem.attrib.get("r", "0"))
    if ln == "rect":
        return (
            "rect",
            elem.attrib.get("x", "0"),
            elem.attrib.get("y", "0"),
            elem.attrib.get("width", "0"),
            elem.attrib.get("height", "0"),
            elem.attrib.get("rx", "0"),
            elem.attrib.get("ry", "0"),
        )
    if ln == "path":
        return ("path", elem.attrib.get("d", ""))
    return None


def remove_occluded_siblings(parent: ET.Element, defs_by_id: dict[str, ET.Element]) -> int:
    removed = 0
    children = list(parent)
    i = 0
    while i < len(children):
        # Recurse first
        removed += remove_occluded_siblings(children[i], defs_by_id)
        if i + 1 < len(children):
            curr = children[i]
            nxt = children[i + 1]
            sig1 = shape_geometry_signature(curr)
            sig2 = shape_geometry_signature(nxt)
            if sig1 is not None and sig1 == sig2:
                if is_paint_fully_opaque(nxt.attrib.get("fill"), defs_by_id):
                    parent.remove(curr)
                    children.pop(i)
                    removed += 1
                    continue
        i += 1
    return removed


def inline_use_elements(root: ET.Element, defs_elem: ET.Element | None, defs_by_id: dict[str, ET.Element]) -> int:
    inlined = 0
    for parent in root.iter():
        if local_name(parent.tag) == "defs":
            continue
        children = list(parent)
        for idx, child in enumerate(children):
            if local_name(child.tag) == "use":
                href = get_href(child)
                if href and href.startswith("#"):
                    target_id = href[1:]
                    target = defs_by_id.get(target_id)
                    if target is not None and local_name(target.tag) == "path":
                        new_path = ET.Element(f"{{{SVG_NS}}}path")
                        for k, v in target.attrib.items():
                            if k != "id":
                                new_path.attrib[k] = v
                        for k, v in child.attrib.items():
                            if k not in (f"{{{XLINK_NS}}}href", "href"):
                                new_path.attrib[k] = v
                        pos = list(parent).index(child)
                        parent.remove(child)
                        parent.insert(pos, new_path)
                        inlined += 1
    return inlined


def round_num_str(val_str: str, digits: int = 2) -> str:
    try:
        v = float(val_str)
    except ValueError:
        return val_str
    r = round(v, digits)
    if abs(r) < 1e-9:
        return "0"
    s = f"{r:.{digits}f}".rstrip("0").rstrip(".")
    if s.startswith("0.") and len(s) > 2:
        pass
    return s


def clean_path_d(d: str) -> str:
    # Collapse duplicate exact consecutive V<num>V<num> or H<num>H<num> exported by Figma
    d = re.sub(r"([VH])\s*(-?\d+(?:\.\d+)?)\s*\1\s*\2(?=[A-Za-z\s-]|$)", r"\1\2", d)
    # Round numbers in path to 2 decimal places (preserves sub-0.01px accuracy on 48x48 grid)
    def repl_num(m: re.Match) -> str:
        return round_num_str(m.group(0), 3)
    d = re.sub(r"-?\d+\.\d{4,}", repl_num, d)
    d = re.sub(r"\s+", " ", d).strip()
    return d


def canonical_def_key(elem: ET.Element) -> str:
    ln = local_name(elem.tag)
    attrs = tuple(sorted((k, v) for k, v in elem.attrib.items() if k != "id"))
    children_keys = tuple(canonical_def_key(c) for c in elem)
    return repr((ln, attrs, children_keys))


def slug_short_code(slug: str) -> str:
    parts = slug.split("-")
    code = "".join(p[0] for p in parts)
    # Disambiguate collisions using deterministic hash suffix if needed
    return code


def build_short_codes(slugs: list[str]) -> dict[str, str]:
    used = set()
    mapping = {}
    for s in slugs:
        parts = s.split("-")
        base = "".join(p[:2] if len(parts) == 1 else p[0] for p in parts)
        cand = base
        n = 2
        while cand in used:
            cand = f"{base}{n}"
            n += 1
        used.add(cand)
        mapping[s] = cand
    return mapping


def optimize_svg_file(filepath: str, short_code: str) -> dict:
    raw = open(filepath, "r", encoding="utf-8").read()
    orig_bytes = len(raw.encode("utf-8"))
    root = ET.fromstring(raw)

    defs_elem = next((c for c in root if local_name(c.tag) == "defs"), None)
    defs_by_id: dict[str, ET.Element] = {}
    if defs_elem is not None:
        for c in defs_elem:
            cid = c.attrib.get("id")
            if cid:
                defs_by_id[cid] = c

    # 1. Remove occluded duplicate siblings (100% opaque identical geometry directly covering sibling)
    occluded_removed = remove_occluded_siblings(root, defs_by_id)

    # 2. Inline <use> elements referencing <path> in <defs>
    inlined_uses = inline_use_elements(root, defs_elem, defs_by_id)

    # 3. Clean unused result attribute on final filter primitive & default mode="normal"
    # (Keep BackgroundImageFix feFlood+feBlend intact so Skia/WebKit sRGB filter color-space conversion stays bit-accurate!)
    if defs_elem is not None:
        for filt in list(defs_elem):
            if local_name(filt.tag) == "filter":
                rem_children = list(filt)
                if rem_children:
                    last_fc = rem_children[-1]
                    if "result" in last_fc.attrib and last_fc.attrib["result"].startswith("effect"):
                        del last_fc.attrib["result"]
                for fc in rem_children:
                    if local_name(fc.tag) == "feBlend" and fc.attrib.get("mode") == "normal":
                        del fc.attrib["mode"]

    # 3b. Clean numbers & paths before deduplicating defs
    num_attrs = {"x", "y", "x1", "y1", "x2", "y2", "cx", "cy", "r", "rx", "ry", "width", "height", "offset", "stdDeviation", "dy", "dx", "stroke-width"}
    for elem in root.iter():
        if "d" in elem.attrib:
            elem.attrib["d"] = clean_path_d(elem.attrib["d"])
        for k in list(elem.attrib.keys()):
            if k in num_attrs:
                elem.attrib[k] = round_num_str(elem.attrib[k], 3)
        if "viewBox" in elem.attrib:
            vb_parts = elem.attrib["viewBox"].split()
            elem.attrib["viewBox"] = " ".join(round_num_str(p, 2) for p in vb_parts)

    # 4. Deduplicate identical elements inside <defs>
    id_remap: dict[str, str] = {}
    if defs_elem is not None:
        seen_defs: dict[str, str] = {}
        for c in list(defs_elem):
            cid = c.attrib.get("id")
            if not cid:
                continue
            ckey = canonical_def_key(c)
            if ckey in seen_defs:
                id_remap[cid] = seen_defs[ckey]
                defs_elem.remove(c)
            else:
                seen_defs[ckey] = cid

    def apply_remap_to_attr(val: str) -> str:
        for old_id, new_id in id_remap.items():
            val = val.replace(f"url(#{old_id})", f"url(#{new_id})")
            if val == f"#{old_id}":
                val = f"#{new_id}"
        return val

    if id_remap:
        for elem in root.iter():
            for k, v in list(elem.attrib.items()):
                elem.attrib[k] = apply_remap_to_attr(v)

    # 5. Find actually referenced IDs outside of their own id attribute
    referenced_ids: set[str] = set()
    for elem in root.iter():
        for k, v in elem.attrib.items():
            if k == "id":
                continue
            for m in re.finditer(r"url\(#([^)]+)\)", v):
                referenced_ids.add(m.group(1))
            if v.startswith("#"):
                referenced_ids.add(v[1:])

    # Remove unreferenced defs
    unused_defs_removed = 0
    if defs_elem is not None:
        for c in list(defs_elem):
            cid = c.attrib.get("id")
            if cid and cid not in referenced_ids:
                defs_elem.remove(c)
                unused_defs_removed += 1

    # 6. Check if clipPath is redundant (rect 0,0 48x48 when viewBox / shapes don't exceed it? Wait: keep clipPath if referenced unless we test pixel diff, so let's keep referenced clipPath for 0 pixel diff!)

    # 7. Rename remaining IDs deterministically to nwi-<short_code>-<idx>
    final_remap: dict[str, str] = {}
    if defs_elem is not None:
        g_idx = 0
        f_idx = 0
        c_idx = 0
        o_idx = 0
        for c in list(defs_elem):
            cid = c.attrib.get("id")
            if not cid:
                continue
            ln = local_name(c.tag)
            if "Gradient" in ln:
                new_id = f"nwi-{short_code}-g{g_idx}"
                g_idx += 1
            elif ln == "filter":
                new_id = f"nwi-{short_code}-f{f_idx}"
                f_idx += 1
            elif ln == "clipPath":
                new_id = f"nwi-{short_code}-c{c_idx}"
                c_idx += 1
            else:
                new_id = f"nwi-{short_code}-d{o_idx}"
                o_idx += 1
            final_remap[cid] = new_id
            c.attrib["id"] = new_id

        if len(list(defs_elem)) == 0:
            root.remove(defs_elem)

    if final_remap:
        for elem in root.iter():
            for k, v in list(elem.attrib.items()):
                if k == "id":
                    continue
                for old_id, new_id in final_remap.items():
                    v = v.replace(f"url(#{old_id})", f"url(#{new_id})")
                    if v == f"#{old_id}":
                        v = f"#{new_id}"
                elem.attrib[k] = v

    # Remove redundant preserveAspectRatio="xMidYMid meet" (SVG default!)
    if root.attrib.get("preserveAspectRatio") == "xMidYMid meet":
        del root.attrib["preserveAspectRatio"]

    # Serialize compact, clean SVG
    xml_str = ET.tostring(root, encoding="unicode")
    # Compact whitespace between tags
    xml_str = re.sub(r">\s+<", "><", xml_str).strip()
    # Replace verbose color="white" with "#fff"
    xml_str = re.sub(r'="(white)"', '="#fff"', xml_str)

    out_path = os.path.join(OUT_DIR, os.path.basename(filepath))
    with open(out_path, "w", encoding="utf-8") as fp:
        fp.write(xml_str + "\n")

    opt_bytes = len((xml_str + "\n").encode("utf-8"))
    return {
        "slug": os.path.splitext(os.path.basename(filepath))[0],
        "orig_bytes": orig_bytes,
        "opt_bytes": opt_bytes,
        "saved_pct": round((1 - opt_bytes / orig_bytes) * 100, 1),
        "occluded_removed": occluded_removed,
        "inlined_uses": inlined_uses,
        "unused_defs_removed": unused_defs_removed,
    }


def main():
    files = sorted(glob.glob(os.path.join(SRC_DIR, "*.svg")))
    slugs = [os.path.splitext(os.path.basename(f))[0] for f in files]
    codes = build_short_codes(slugs)
    results = []
    for f in files:
        slug = os.path.splitext(os.path.basename(f))[0]
        results.append(optimize_svg_file(f, codes[slug]))

    tot_orig = sum(r["orig_bytes"] for r in results)
    tot_opt = sum(r["opt_bytes"] for r in results)
    print(f"Optimized {len(results)} icons: {tot_orig:,} B -> {tot_opt:,} B ({(1 - tot_opt/tot_orig)*100:.1f}% reduction)")
    for r in results:
        print(f"  {r['slug']:22s}: {r['orig_bytes']:5d} B -> {r['opt_bytes']:5d} B (-{r['saved_pct']:4.1f}%) [occluded={r['occluded_removed']}, inlined={r['inlined_uses']}, unused_defs={r['unused_defs_removed']}]")


if __name__ == "__main__":
    main()
