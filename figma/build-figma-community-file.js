// Neo Weather Icons — Complete Figma Community File Generator
// Builds:
//   1. "🖼️ Cover" — 1920x960 atmospheric weather gradient thumbnail + centered hero icon
//   2. "🌤️ Weather Icons (27)" — Local Variable Tokens + 27 reusable 48x48 Weather Icon Components + Showcase Grid
//   3. "📖 Overview & API" — Getting Started, npm SDK, Secure Edge API & WMO Code Cheat Sheet

const ICONS = [
  {
    "name": "aurora",
    "label": "Aurora Borealis",
    "category": "phenomena",
    "timeOfDay": "night",
    "wmoCodes": [],
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"48\" height=\"48\" fill=\"none\" viewBox=\"-1.55 -8.23 50 50\"><g clip-path=\"url(#nwi-au-c0)\"><path fill=\"url(#nwi-au-g0)\" d=\"M3 36.687c10.242-11.001 16.708 5 27.324-5.201 6.482-6.199 10.397-4.399 13.626-.8L44 8.402c-3.23-3.6-3.63-5.616-10.112.584C23.272 19.186 13.243 3.5 3 14.5z\"/><path fill=\"url(#nwi-au-g1)\" d=\"M1.944 35.782c-.61.655-.631 1.59-.047 2.09.583.499 1.55.373 2.16-.281L3 36.687zm28.38-4.295-.98-.983-.003.003zm12.411.275c.512.57 1.47.551 2.141-.044.671-.594.801-1.537.29-2.107l-1.216 1.076zM3 36.687l1.057.904c2.305-2.476 4.228-3.279 5.95-3.439 1.857-.173 3.684.368 5.845 1.059 2.049.655 4.424 1.455 7.001 1.333 2.708-.127 5.509-1.249 8.453-4.078l-.982-.979-.983-.98c-2.364 2.271-4.351 2.974-6.161 3.059-1.942.092-3.814-.509-5.988-1.204-2.063-.659-4.436-1.417-7.003-1.178-2.704.252-5.429 1.574-8.245 4.598zm27.324-5.2.979.982c3.058-2.925 5.186-3.657 6.732-3.569 1.634.093 3.135 1.118 4.7 2.862l1.215-1.075 1.216-1.076c-1.665-1.856-3.737-3.531-6.487-3.688-2.84-.162-5.91 1.306-9.335 4.581z\"/></g><defs><linearGradient id=\"nwi-au-g0\" x1=\"21\" x2=\"17.411\" y1=\"34.902\" y2=\"10.655\" gradientUnits=\"userSpaceOnUse\"><stop offset=\".057\" stop-color=\"#6EE7B7\" stop-opacity=\".98\"/><stop offset=\".36\" stop-color=\"#2DD4BF\" stop-opacity=\".76\"/><stop offset=\".74\" stop-color=\"#818CF8\" stop-opacity=\".3\"/><stop offset=\"1\" stop-color=\"#C084FC\" stop-opacity=\"0\"/></linearGradient><linearGradient id=\"nwi-au-g1\" x1=\"3.735\" x2=\"43.524\" y1=\"32.044\" y2=\"38.204\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#6EE7B7\"/><stop offset=\".24\" stop-color=\"#A7F3D0\"/><stop offset=\".68\" stop-color=\"#34D399\"/><stop offset=\"1\" stop-color=\"#38BDF8\"/></linearGradient><clipPath id=\"nwi-au-c0\"><path fill=\"#fff\" d=\"M0 0h48v48H0z\"/></clipPath></defs></svg>"
  },
  {
    "name": "blizzard",
    "label": "Blizzard / Heavy Snow",
    "category": "snow",
    "timeOfDay": "neutral",
    "wmoCodes": [
      75,
      86
    ],
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"48\" height=\"48\" fill=\"none\" viewBox=\"0.38 -0.88 47.44 47.44\"><path stroke=\"url(#nwi-bl-g0)\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"3.1\" d=\"M24.15 7v35M9 15.75l30.3 17.5m-30.3 0 30.3-17.5\"/><path stroke=\"url(#nwi-bl-g1)\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2.4\" d=\"M20.65 12.5c1.484 1.328 2.016 1.272 3.5 2.6l3.5-2.6m-6.5 24c1.484-1.328 1.516-1.272 3-2.6l3 2.6\"/><path stroke=\"url(#nwi-bl-g2)\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2.4\" d=\"m12.15 21 3.5-1-.6-3.9M36.15 28l-4 1 1.1 3.9\"/><path stroke=\"url(#nwi-bl-g2)\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2.4\" d=\"m15.05 32.9 1.1-3.9-4-1m21.1-11.9-1.1 3.9 4 .5\"/><defs><linearGradient id=\"nwi-bl-g0\" x1=\"13.545\" x2=\"38.262\" y1=\"10.5\" y2=\"34.955\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#fff\"/><stop offset=\".58\" stop-color=\"#DBEAFE\"/><stop offset=\"1\" stop-color=\"#7DD3FC\"/></linearGradient><linearGradient id=\"nwi-bl-g1\" x1=\"21.49\" x2=\"32.492\" y1=\"14.26\" y2=\"17.993\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#fff\"/><stop offset=\".58\" stop-color=\"#DBEAFE\"/><stop offset=\"1\" stop-color=\"#7DD3FC\"/></linearGradient><linearGradient id=\"nwi-bl-g2\" x1=\"15.12\" x2=\"25.327\" y1=\"17.78\" y2=\"35.694\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#fff\"/><stop offset=\".58\" stop-color=\"#DBEAFE\"/><stop offset=\"1\" stop-color=\"#7DD3FC\"/></linearGradient></defs></svg>"
  },
  {
    "name": "clear-day",
    "label": "Clear Day",
    "category": "clear-clouds",
    "timeOfDay": "day",
    "wmoCodes": [
      0
    ],
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"48\" height=\"48\" fill=\"none\" viewBox=\"1.56 -0.51 44.69 44.69\"><path fill=\"url(#nwi-cd-g0)\" d=\"M24 42.2c10.051 0 18.2-8.148 18.2-18.2S34.051 5.8 24 5.8 5.8 13.948 5.8 24 13.948 42.2 24 42.2\"/><defs><linearGradient id=\"nwi-cd-g0\" x1=\"12.352\" x2=\"36.376\" y1=\"10.168\" y2=\"37.832\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#FFF7C2\"/><stop offset=\".52\" stop-color=\"#FFD046\"/><stop offset=\"1\" stop-color=\"#FF8F24\"/></linearGradient></defs></svg>"
  },
  {
    "name": "clear-night",
    "label": "Clear Night",
    "category": "clear-clouds",
    "timeOfDay": "night",
    "wmoCodes": [
      0
    ],
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"48\" height=\"48\" fill=\"none\" viewBox=\"-0.41 -2.17 48.81 48.81\"><path fill=\"url(#nwi-cn-g0)\" stroke=\"url(#nwi-cn-g0)\" stroke-linejoin=\"round\" stroke-width=\"2.4\" d=\"M24 6c-3.465.007-6.854 1.013-9.76 2.899-2.907 1.885-5.208 4.57-6.627 7.731s-1.895 6.664-1.371 10.089c.523 3.424 2.024 6.626 4.321 9.219 2.298 2.593 5.296 4.468 8.633 5.399 3.337.932 6.872.88 10.181-.148s6.25-2.989 8.471-5.648 3.629-5.902 4.052-9.341c-1.317 1.233-2.867 2.19-4.56 2.814-1.693.623-3.494.901-5.296.817s-3.569-.528-5.196-1.306c-1.628-.779-3.083-1.876-4.279-3.226-1.197-1.35-2.11-2.926-2.687-4.636s-.806-3.516-.672-5.316c.133-1.799.626-3.553 1.449-5.158C21.481 8.583 22.618 7.159 24 6Z\"/><defs><linearGradient id=\"nwi-cn-g0\" x1=\"11.774\" x2=\"36.986\" y1=\"9.6\" y2=\"38.306\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#fff\"/><stop offset=\".56\" stop-color=\"#DDEAFF\"/><stop offset=\"1\" stop-color=\"#9EC0FF\"/></linearGradient></defs></svg>"
  },
  {
    "name": "cloudy-day",
    "label": "Cloudy Day",
    "category": "clear-clouds",
    "timeOfDay": "day",
    "wmoCodes": [
      2,
      3
    ],
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"48\" height=\"48\" fill=\"none\" viewBox=\"-0.59 -9.3 49.38 49.38\"><path fill=\"url(#nwi-cd2-g0)\" d=\"M13.825 24.465c0-6.561 5.319-11.88 11.88-11.88s11.88 5.319 11.88 11.88v11.88h-23.76z\"/><g filter=\"url(#nwi-cd2-f0)\"><circle cx=\"13.032\" cy=\"26.049\" r=\"10.296\" fill=\"url(#nwi-cd2-g1)\"/></g><g filter=\"url(#nwi-cd2-f1)\"><circle cx=\"37.585\" cy=\"28.425\" r=\"7.92\" fill=\"url(#nwi-cd2-g2)\"/></g><defs><linearGradient id=\"nwi-cd2-g0\" x1=\"19.528\" x2=\"31.408\" y1=\"14.961\" y2=\"35.157\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#C6DDFC\"/><stop offset=\"1\" stop-color=\"#89B0F2\"/></linearGradient><linearGradient id=\"nwi-cd2-g1\" x1=\"13.824\" x2=\"13.824\" y1=\"16.545\" y2=\"36.345\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#C8DFFF\"/><stop offset=\"1\" stop-color=\"#95B9F3\"/></linearGradient><linearGradient id=\"nwi-cd2-g2\" x1=\"38.194\" x2=\"38.194\" y1=\"21.114\" y2=\"36.345\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#BED9FF\"/><stop offset=\"1\" stop-color=\"#8EB3F2\"/></linearGradient><filter id=\"nwi-cd2-f0\" width=\"20.592\" height=\"26.928\" x=\"2.736\" y=\"15.753\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feColorMatrix in=\"SourceAlpha\" result=\"hardAlpha\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\"/><feOffset dy=\"6.336\"/><feGaussianBlur stdDeviation=\"3.168\"/><feComposite in2=\"hardAlpha\" k2=\"-1\" k3=\"1\" operator=\"arithmetic\"/><feColorMatrix values=\"0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0\"/><feBlend in2=\"shape\"/></filter><filter id=\"nwi-cd2-f1\" width=\"15.84\" height=\"22.176\" x=\"29.665\" y=\"20.505\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feColorMatrix in=\"SourceAlpha\" result=\"hardAlpha\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\"/><feOffset dy=\"6.336\"/><feGaussianBlur stdDeviation=\"3.168\"/><feComposite in2=\"hardAlpha\" k2=\"-1\" k3=\"1\" operator=\"arithmetic\"/><feColorMatrix values=\"0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0\"/><feBlend in2=\"shape\"/></filter></defs></svg>"
  },
  {
    "name": "cloudy-night",
    "label": "Cloudy Night",
    "category": "clear-clouds",
    "timeOfDay": "night",
    "wmoCodes": [
      2,
      3
    ],
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"48\" height=\"48\" fill=\"none\" viewBox=\"-0.78 -9.49 49.38 49.38\"><path fill=\"url(#nwi-cn2-g0)\" d=\"M13.825 24.465c0-6.561 5.319-11.88 11.88-11.88s11.88 5.319 11.88 11.88v11.88h-23.76z\"/><g filter=\"url(#nwi-cn2-f0)\"><circle cx=\"13.032\" cy=\"26.049\" r=\"10.296\" fill=\"url(#nwi-cn2-g1)\"/></g><g filter=\"url(#nwi-cn2-f1)\"><circle cx=\"37.585\" cy=\"28.425\" r=\"7.92\" fill=\"url(#nwi-cn2-g2)\"/></g><defs><linearGradient id=\"nwi-cn2-g0\" x1=\"19.528\" x2=\"31.408\" y1=\"14.961\" y2=\"35.157\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#A6BBD9\"/><stop offset=\"1\" stop-color=\"#768DB4\"/></linearGradient><linearGradient id=\"nwi-cn2-g1\" x1=\"13.824\" x2=\"13.824\" y1=\"16.545\" y2=\"36.345\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#A6BBD9\"/><stop offset=\"1\" stop-color=\"#91A7C9\"/></linearGradient><linearGradient id=\"nwi-cn2-g2\" x1=\"38.194\" x2=\"38.194\" y1=\"21.114\" y2=\"36.345\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#A6BBD9\"/><stop offset=\"1\" stop-color=\"#768DB4\"/></linearGradient><filter id=\"nwi-cn2-f0\" width=\"20.592\" height=\"26.928\" x=\"2.736\" y=\"15.753\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feColorMatrix in=\"SourceAlpha\" result=\"hardAlpha\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\"/><feOffset dy=\"6.336\"/><feGaussianBlur stdDeviation=\"3.168\"/><feComposite in2=\"hardAlpha\" k2=\"-1\" k3=\"1\" operator=\"arithmetic\"/><feColorMatrix values=\"0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0\"/><feBlend in2=\"shape\"/></filter><filter id=\"nwi-cn2-f1\" width=\"15.84\" height=\"22.176\" x=\"29.665\" y=\"20.505\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feColorMatrix in=\"SourceAlpha\" result=\"hardAlpha\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\"/><feOffset dy=\"6.336\"/><feGaussianBlur stdDeviation=\"3.168\"/><feComposite in2=\"hardAlpha\" k2=\"-1\" k3=\"1\" operator=\"arithmetic\"/><feColorMatrix values=\"0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0\"/><feBlend in2=\"shape\"/></filter></defs></svg>"
  },
  {
    "name": "drizzle-day",
    "label": "Drizzle Day",
    "category": "rain",
    "timeOfDay": "day",
    "wmoCodes": [
      51,
      53,
      55,
      56,
      57
    ],
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"48\" height=\"48\" fill=\"none\" viewBox=\"3.38 0.31 41.25 41.25\"><path fill=\"url(#nwi-dd-g0)\" d=\"M15.241 19.9c0-5.468 4.432-9.9 9.9-9.9 5.467 0 9.9 4.432 9.9 9.9v9.9h-19.8z\"/><g filter=\"url(#nwi-dd-f0)\"><circle cx=\"14.58\" cy=\"21.22\" r=\"8.58\" fill=\"url(#nwi-dd-g1)\"/></g><g filter=\"url(#nwi-dd-f1)\"><circle cx=\"35.04\" cy=\"23.2\" r=\"6.6\" fill=\"url(#nwi-dd-g2)\"/></g><path fill=\"url(#nwi-dd-g3)\" d=\"M21.465 31.65c.468 2.418.624 3.978.117 5.226-.068.307-.204.594-.397.841-.194.248-.44.448-.721.588-.282.14-.591.215-.905.22s-.625-.06-.91-.191-.538-.324-.739-.565c-.202-.241-.346-.524-.424-.829s-.087-.622-.026-.93.191-.598.378-.85c.858-1.17 2.184-2.34 3.627-3.51\"/><path fill=\"url(#nwi-dd-g4)\" d=\"M29.842 26.65c.628 3.165.837 5.208.157 6.841-.091.401-.273.778-.533 1.102-.259.323-.589.586-.966.769s-.791.281-1.212.288-.838-.079-1.221-.251c-.382-.171-.721-.424-.991-.739-.27-.316-.464-.686-.568-1.085s-.116-.814-.034-1.217.255-.784.506-1.113c1.151-1.532 2.928-3.063 4.862-4.595\"/><defs><linearGradient id=\"nwi-dd-g0\" x1=\"19.993\" x2=\"29.893\" y1=\"11.98\" y2=\"28.81\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#C6DDFC\"/><stop offset=\"1\" stop-color=\"#89B0F2\"/></linearGradient><linearGradient id=\"nwi-dd-g1\" x1=\"15.24\" x2=\"15.24\" y1=\"13.3\" y2=\"29.8\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#C8DFFF\"/><stop offset=\"1\" stop-color=\"#95B9F3\"/></linearGradient><linearGradient id=\"nwi-dd-g2\" x1=\"35.548\" x2=\"35.548\" y1=\"17.108\" y2=\"29.8\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#BED9FF\"/><stop offset=\"1\" stop-color=\"#8EB3F2\"/></linearGradient><linearGradient id=\"nwi-dd-g3\" x1=\"18.987\" x2=\"21.835\" y1=\"31.65\" y2=\"37.831\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#CFFAFE\"/><stop offset=\".52\" stop-color=\"#38BDF8\"/><stop offset=\"1\" stop-color=\"#0284C7\"/></linearGradient><linearGradient id=\"nwi-dd-g4\" x1=\"26.52\" x2=\"30.192\" y1=\"26.65\" y2=\"34.808\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#CFFAFE\"/><stop offset=\".52\" stop-color=\"#38BDF8\"/><stop offset=\"1\" stop-color=\"#0284C7\"/></linearGradient><filter id=\"nwi-dd-f0\" width=\"17.16\" height=\"22.44\" x=\"6\" y=\"12.64\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feColorMatrix in=\"SourceAlpha\" result=\"hardAlpha\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\"/><feOffset dy=\"5.28\"/><feGaussianBlur stdDeviation=\"2.64\"/><feComposite in2=\"hardAlpha\" k2=\"-1\" k3=\"1\" operator=\"arithmetic\"/><feColorMatrix values=\"0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0\"/><feBlend in2=\"shape\"/></filter><filter id=\"nwi-dd-f1\" width=\"13.2\" height=\"18.48\" x=\"28.44\" y=\"16.6\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feColorMatrix in=\"SourceAlpha\" result=\"hardAlpha\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\"/><feOffset dy=\"5.28\"/><feGaussianBlur stdDeviation=\"2.64\"/><feComposite in2=\"hardAlpha\" k2=\"-1\" k3=\"1\" operator=\"arithmetic\"/><feColorMatrix values=\"0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0\"/><feBlend in2=\"shape\"/></filter></defs></svg>"
  },
  {
    "name": "drizzle-night",
    "label": "Drizzle Night",
    "category": "rain",
    "timeOfDay": "night",
    "wmoCodes": [
      51,
      53,
      55,
      56,
      57
    ],
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"48\" height=\"48\" fill=\"none\" viewBox=\"3.2 0.31 41.25 41.25\"><path fill=\"url(#nwi-dn-g0)\" d=\"M15.241 19.9c0-5.468 4.432-9.9 9.9-9.9 5.467 0 9.9 4.432 9.9 9.9v9.9h-19.8z\"/><g filter=\"url(#nwi-dn-f0)\"><circle cx=\"14.58\" cy=\"21.22\" r=\"8.58\" fill=\"url(#nwi-dn-g1)\"/></g><g filter=\"url(#nwi-dn-f1)\"><circle cx=\"35.04\" cy=\"23.2\" r=\"6.6\" fill=\"url(#nwi-dn-g2)\"/></g><path fill=\"url(#nwi-dn-g3)\" d=\"M21.465 31.65c.468 2.418.624 3.978.117 5.226-.068.307-.204.594-.397.841-.194.248-.44.448-.721.588-.282.14-.591.215-.905.22s-.625-.06-.91-.191-.538-.324-.739-.565c-.202-.241-.346-.524-.424-.829s-.087-.622-.026-.93.191-.598.378-.85c.858-1.17 2.184-2.34 3.627-3.51\"/><path fill=\"url(#nwi-dn-g4)\" d=\"M29.842 26.65c.628 3.165.837 5.208.157 6.841-.091.401-.273.778-.533 1.102-.259.323-.589.586-.966.769s-.791.281-1.212.288-.838-.079-1.221-.251c-.382-.171-.721-.424-.991-.739-.27-.316-.464-.686-.568-1.085s-.116-.814-.034-1.217.255-.784.506-1.113c1.151-1.532 2.928-3.063 4.862-4.595\"/><defs><linearGradient id=\"nwi-dn-g0\" x1=\"19.993\" x2=\"29.893\" y1=\"11.98\" y2=\"28.81\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#A6BBD9\"/><stop offset=\"1\" stop-color=\"#768DB4\"/></linearGradient><linearGradient id=\"nwi-dn-g1\" x1=\"15.24\" x2=\"15.24\" y1=\"13.3\" y2=\"29.8\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#A6BBD9\"/><stop offset=\"1\" stop-color=\"#91A7C9\"/></linearGradient><linearGradient id=\"nwi-dn-g2\" x1=\"35.548\" x2=\"35.548\" y1=\"17.108\" y2=\"29.8\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#A6BBD9\"/><stop offset=\"1\" stop-color=\"#768DB4\"/></linearGradient><linearGradient id=\"nwi-dn-g3\" x1=\"18.987\" x2=\"21.835\" y1=\"31.65\" y2=\"37.831\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#CFFAFE\"/><stop offset=\".52\" stop-color=\"#38BDF8\"/><stop offset=\"1\" stop-color=\"#0284C7\"/></linearGradient><linearGradient id=\"nwi-dn-g4\" x1=\"26.52\" x2=\"30.192\" y1=\"26.65\" y2=\"34.808\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#CFFAFE\"/><stop offset=\".52\" stop-color=\"#38BDF8\"/><stop offset=\"1\" stop-color=\"#0284C7\"/></linearGradient><filter id=\"nwi-dn-f0\" width=\"17.16\" height=\"22.44\" x=\"6\" y=\"12.64\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feColorMatrix in=\"SourceAlpha\" result=\"hardAlpha\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\"/><feOffset dy=\"5.28\"/><feGaussianBlur stdDeviation=\"2.64\"/><feComposite in2=\"hardAlpha\" k2=\"-1\" k3=\"1\" operator=\"arithmetic\"/><feColorMatrix values=\"0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0\"/><feBlend in2=\"shape\"/></filter><filter id=\"nwi-dn-f1\" width=\"13.2\" height=\"18.48\" x=\"28.44\" y=\"16.6\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feColorMatrix in=\"SourceAlpha\" result=\"hardAlpha\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\"/><feOffset dy=\"5.28\"/><feGaussianBlur stdDeviation=\"2.64\"/><feComposite in2=\"hardAlpha\" k2=\"-1\" k3=\"1\" operator=\"arithmetic\"/><feColorMatrix values=\"0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0\"/><feBlend in2=\"shape\"/></filter></defs></svg>"
  },
  {
    "name": "dust",
    "label": "Dust & Sand Haze",
    "category": "atmosphere",
    "timeOfDay": "neutral",
    "wmoCodes": [],
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"48\" height=\"48\" fill=\"none\" viewBox=\"1.13 -5.76 45 45\"><g filter=\"url(#nwi-du-f0)\"><rect width=\"39\" height=\"7\" x=\"4\" y=\"22\" fill=\"url(#nwi-du-g0)\" rx=\"3.5\"/></g><path fill=\"url(#nwi-du-g1)\" d=\"M24 33c6.627 0 12-5.373 12-12S30.627 9 24 9s-12 5.373-12 12 5.373 12 12 12\"/><g filter=\"url(#nwi-du-f1)\"><rect width=\"32\" height=\"6\" x=\"8\" y=\"26\" fill=\"url(#nwi-du-g2)\" rx=\"3\"/></g><g filter=\"url(#nwi-du-f2)\"><rect width=\"24\" height=\"6\" x=\"12\" y=\"30\" fill=\"url(#nwi-du-g3)\" rx=\"3\"/></g><defs><linearGradient id=\"nwi-du-g0\" x1=\"4\" x2=\"43\" y1=\"22\" y2=\"22\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#F59E0B\"/><stop offset=\".495\" stop-color=\"#A87944\"/><stop offset=\"1\" stop-color=\"#F59E0B\"/></linearGradient><linearGradient id=\"nwi-du-g1\" x1=\"16.32\" x2=\"32.16\" y1=\"11.88\" y2=\"30.12\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#FFF7C2\"/><stop offset=\".52\" stop-color=\"#FFD046\"/><stop offset=\"1\" stop-color=\"#FF8F24\"/></linearGradient><linearGradient id=\"nwi-du-g2\" x1=\"8\" x2=\"40\" y1=\"26\" y2=\"26\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#F59E0B\"/><stop offset=\".495\" stop-color=\"#A87944\"/><stop offset=\"1\" stop-color=\"#F59E0B\"/></linearGradient><linearGradient id=\"nwi-du-g3\" x1=\"12\" x2=\"36\" y1=\"30\" y2=\"30\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#F59E0B\"/><stop offset=\".495\" stop-color=\"#A87944\"/><stop offset=\"1\" stop-color=\"#F59E0B\"/></linearGradient><filter id=\"nwi-du-f0\" width=\"39\" height=\"12.28\" x=\"4\" y=\"22\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feColorMatrix in=\"SourceAlpha\" result=\"hardAlpha\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\"/><feOffset dy=\"5.28\"/><feGaussianBlur stdDeviation=\"2.64\"/><feComposite in2=\"hardAlpha\" k2=\"-1\" k3=\"1\" operator=\"arithmetic\"/><feColorMatrix values=\"0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0\"/><feBlend in2=\"shape\"/></filter><filter id=\"nwi-du-f1\" width=\"32\" height=\"11.28\" x=\"8\" y=\"26\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feColorMatrix in=\"SourceAlpha\" result=\"hardAlpha\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\"/><feOffset dy=\"5.28\"/><feGaussianBlur stdDeviation=\"2.64\"/><feComposite in2=\"hardAlpha\" k2=\"-1\" k3=\"1\" operator=\"arithmetic\"/><feColorMatrix values=\"0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0\"/><feBlend in2=\"shape\"/></filter><filter id=\"nwi-du-f2\" width=\"24\" height=\"11.28\" x=\"12\" y=\"30\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feColorMatrix in=\"SourceAlpha\" result=\"hardAlpha\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\"/><feOffset dy=\"5.28\"/><feGaussianBlur stdDeviation=\"2.64\"/><feComposite in2=\"hardAlpha\" k2=\"-1\" k3=\"1\" operator=\"arithmetic\"/><feColorMatrix values=\"0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0\"/><feBlend in2=\"shape\"/></filter></defs></svg>"
  },
  {
    "name": "fog-day",
    "label": "Fog Day",
    "category": "atmosphere",
    "timeOfDay": "day",
    "wmoCodes": [
      45,
      48
    ],
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"48\" height=\"48\" fill=\"none\" viewBox=\"1.13 -5.95 45 45\"><g filter=\"url(#nwi-fd-f0)\"><rect width=\"39\" height=\"7\" x=\"4\" y=\"22\" fill=\"url(#nwi-fd-g0)\" rx=\"3.5\"/></g><path fill=\"url(#nwi-fd-g1)\" d=\"M24 33c6.627 0 12-5.373 12-12S30.627 9 24 9s-12 5.373-12 12 5.373 12 12 12\"/><g filter=\"url(#nwi-fd-f1)\"><rect width=\"32\" height=\"6\" x=\"8\" y=\"26\" fill=\"url(#nwi-fd-g2)\" rx=\"3\"/></g><g filter=\"url(#nwi-fd-f2)\"><rect width=\"24\" height=\"6\" x=\"12\" y=\"30\" fill=\"url(#nwi-fd-g3)\" rx=\"3\"/></g><defs><radialGradient id=\"nwi-fd-g0\" cx=\"0\" cy=\"0\" r=\"1\" gradientTransform=\"matrix(23.6364 0 0 13.6599 23.5 25.5)\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#646464\"/><stop offset=\"1\" stop-color=\"#BFBFBF\"/></radialGradient><radialGradient id=\"nwi-fd-g2\" cx=\"0\" cy=\"0\" r=\"1\" gradientTransform=\"matrix(19.3939 0 0 11.7085 24 29)\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#646464\"/><stop offset=\"1\" stop-color=\"#BFBFBF\"/></radialGradient><radialGradient id=\"nwi-fd-g3\" cx=\"0\" cy=\"0\" r=\"1\" gradientTransform=\"matrix(14.5455 0 0 11.7085 24 33)\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#646464\"/><stop offset=\"1\" stop-color=\"#BFBFBF\"/></radialGradient><filter id=\"nwi-fd-f0\" width=\"39\" height=\"12.28\" x=\"4\" y=\"22\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feColorMatrix in=\"SourceAlpha\" result=\"hardAlpha\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\"/><feOffset dy=\"5.28\"/><feGaussianBlur stdDeviation=\"2.64\"/><feComposite in2=\"hardAlpha\" k2=\"-1\" k3=\"1\" operator=\"arithmetic\"/><feColorMatrix values=\"0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0\"/><feBlend in2=\"shape\"/></filter><filter id=\"nwi-fd-f1\" width=\"32\" height=\"11.28\" x=\"8\" y=\"26\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feColorMatrix in=\"SourceAlpha\" result=\"hardAlpha\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\"/><feOffset dy=\"5.28\"/><feGaussianBlur stdDeviation=\"2.64\"/><feComposite in2=\"hardAlpha\" k2=\"-1\" k3=\"1\" operator=\"arithmetic\"/><feColorMatrix values=\"0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0\"/><feBlend in2=\"shape\"/></filter><filter id=\"nwi-fd-f2\" width=\"24\" height=\"11.28\" x=\"12\" y=\"30\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feColorMatrix in=\"SourceAlpha\" result=\"hardAlpha\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\"/><feOffset dy=\"5.28\"/><feGaussianBlur stdDeviation=\"2.64\"/><feComposite in2=\"hardAlpha\" k2=\"-1\" k3=\"1\" operator=\"arithmetic\"/><feColorMatrix values=\"0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0\"/><feBlend in2=\"shape\"/></filter><linearGradient id=\"nwi-fd-g1\" x1=\"16.32\" x2=\"32.16\" y1=\"11.88\" y2=\"30.12\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#FFF7C2\"/><stop offset=\".52\" stop-color=\"#FFD046\"/><stop offset=\"1\" stop-color=\"#FF8F24\"/></linearGradient></defs></svg>"
  },
  {
    "name": "fog-night",
    "label": "Fog Night",
    "category": "atmosphere",
    "timeOfDay": "night",
    "wmoCodes": [
      45,
      48
    ],
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"48\" height=\"48\" fill=\"none\" viewBox=\"0.95 -5.95 45 45\"><g filter=\"url(#nwi-fn-f0)\"><rect width=\"39\" height=\"7\" x=\"4\" y=\"22\" fill=\"url(#nwi-fn-g0)\" rx=\"3.5\"/></g><path fill=\"#fff\" stroke=\"#fff\" stroke-linejoin=\"round\" stroke-width=\"1.32\" d=\"M24.057 11c-1.933-.004-3.826.549-5.452 1.591-1.625 1.043-2.914 2.53-3.712 4.285-.797 1.754-1.069 3.701-.782 5.605s1.118 3.686 2.397 5.131 2.948 2.491 4.808 3.013c1.861.523 3.834.498 5.681-.069 1.847-.568 3.491-1.655 4.733-3.13s2.031-3.277 2.27-5.188c-.72.765-1.592 1.371-2.561 1.78s-2.013.612-3.065.595c-1.052-.016-2.089-.251-3.044-.69s-1.809-1.072-2.504-1.858-1.219-1.709-1.536-2.708-.421-2.054-.305-3.096c.116-1.041.449-2.048.978-2.954s1.242-1.692 2.094-2.307Z\"/><g filter=\"url(#nwi-fn-f1)\"><rect width=\"32\" height=\"6\" x=\"8\" y=\"26\" fill=\"url(#nwi-fn-g1)\" rx=\"3\"/></g><g filter=\"url(#nwi-fn-f2)\"><rect width=\"24\" height=\"6\" x=\"12\" y=\"30\" fill=\"url(#nwi-fn-g2)\" rx=\"3\"/></g><defs><radialGradient id=\"nwi-fn-g0\" cx=\"0\" cy=\"0\" r=\"1\" gradientTransform=\"matrix(23.6364 0 0 13.6599 23.5 25.5)\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#646464\"/><stop offset=\"1\" stop-color=\"#BFBFBF\"/></radialGradient><radialGradient id=\"nwi-fn-g1\" cx=\"0\" cy=\"0\" r=\"1\" gradientTransform=\"matrix(19.3939 0 0 11.7085 24 29)\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#646464\"/><stop offset=\"1\" stop-color=\"#BFBFBF\"/></radialGradient><radialGradient id=\"nwi-fn-g2\" cx=\"0\" cy=\"0\" r=\"1\" gradientTransform=\"matrix(14.5455 0 0 11.7085 24 33)\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#646464\"/><stop offset=\"1\" stop-color=\"#BFBFBF\"/></radialGradient><filter id=\"nwi-fn-f0\" width=\"39\" height=\"12.28\" x=\"4\" y=\"22\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feColorMatrix in=\"SourceAlpha\" result=\"hardAlpha\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\"/><feOffset dy=\"5.28\"/><feGaussianBlur stdDeviation=\"2.64\"/><feComposite in2=\"hardAlpha\" k2=\"-1\" k3=\"1\" operator=\"arithmetic\"/><feColorMatrix values=\"0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0\"/><feBlend in2=\"shape\"/></filter><filter id=\"nwi-fn-f1\" width=\"32\" height=\"11.28\" x=\"8\" y=\"26\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feColorMatrix in=\"SourceAlpha\" result=\"hardAlpha\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\"/><feOffset dy=\"5.28\"/><feGaussianBlur stdDeviation=\"2.64\"/><feComposite in2=\"hardAlpha\" k2=\"-1\" k3=\"1\" operator=\"arithmetic\"/><feColorMatrix values=\"0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0\"/><feBlend in2=\"shape\"/></filter><filter id=\"nwi-fn-f2\" width=\"24\" height=\"11.28\" x=\"12\" y=\"30\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feColorMatrix in=\"SourceAlpha\" result=\"hardAlpha\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\"/><feOffset dy=\"5.28\"/><feGaussianBlur stdDeviation=\"2.64\"/><feComposite in2=\"hardAlpha\" k2=\"-1\" k3=\"1\" operator=\"arithmetic\"/><feColorMatrix values=\"0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0\"/><feBlend in2=\"shape\"/></filter></defs></svg>"
  },
  {
    "name": "heavy-rain",
    "label": "Heavy Rain / Downpour",
    "category": "rain",
    "timeOfDay": "neutral",
    "wmoCodes": [
      63,
      65,
      66,
      67
    ],
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"48\" height=\"48\" fill=\"none\" viewBox=\"5.39 3.06 41.25 41.25\"><path fill=\"url(#nwi-hr-g0)\" d=\"M17.32 18.75c0-5.468 4.433-9.9 9.9-9.9s9.9 4.432 9.9 9.9v9.9h-19.8z\"/><g filter=\"url(#nwi-hr-f0)\"><circle cx=\"16.66\" cy=\"20.07\" r=\"8.58\" fill=\"url(#nwi-hr-g1)\"/></g><g filter=\"url(#nwi-hr-f1)\"><circle cx=\"37.12\" cy=\"22.05\" r=\"6.6\" fill=\"url(#nwi-hr-g2)\"/></g><path stroke=\"url(#nwi-hr-g3)\" stroke-linecap=\"round\" stroke-width=\"3.2\" d=\"M16.4 27 13 34.5m9.1-4.438-.85 1.969L20.4 34m9.8-7-2.7 6.5m-2.3 4.062-.85 1.969M33.5 35.5l-2.4 5.531M37.5 27l-1.9 4.031\"/><defs><linearGradient id=\"nwi-hr-g0\" x1=\"22.072\" x2=\"31.972\" y1=\"10.83\" y2=\"27.66\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#A6BBD9\"/><stop offset=\"1\" stop-color=\"#768DB4\"/></linearGradient><linearGradient id=\"nwi-hr-g1\" x1=\"17.32\" x2=\"17.32\" y1=\"12.15\" y2=\"28.65\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#A6BBD9\"/><stop offset=\"1\" stop-color=\"#91A7C9\"/></linearGradient><linearGradient id=\"nwi-hr-g2\" x1=\"37.628\" x2=\"37.628\" y1=\"15.958\" y2=\"28.65\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#A6BBD9\"/><stop offset=\"1\" stop-color=\"#768DB4\"/></linearGradient><linearGradient id=\"nwi-hr-g3\" x1=\"17.44\" x2=\"20.866\" y1=\"27\" y2=\"39.674\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#BAE6FD\"/><stop offset=\"1\" stop-color=\"#0284C7\"/></linearGradient><filter id=\"nwi-hr-f0\" width=\"17.16\" height=\"22.44\" x=\"8.08\" y=\"11.49\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feColorMatrix in=\"SourceAlpha\" result=\"hardAlpha\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\"/><feOffset dy=\"5.28\"/><feGaussianBlur stdDeviation=\"2.64\"/><feComposite in2=\"hardAlpha\" k2=\"-1\" k3=\"1\" operator=\"arithmetic\"/><feColorMatrix values=\"0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0\"/><feBlend in2=\"shape\"/></filter><filter id=\"nwi-hr-f1\" width=\"13.2\" height=\"18.48\" x=\"30.52\" y=\"15.45\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feColorMatrix in=\"SourceAlpha\" result=\"hardAlpha\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\"/><feOffset dy=\"5.28\"/><feGaussianBlur stdDeviation=\"2.64\"/><feComposite in2=\"hardAlpha\" k2=\"-1\" k3=\"1\" operator=\"arithmetic\"/><feColorMatrix values=\"0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0\"/><feBlend in2=\"shape\"/></filter></defs></svg>"
  },
  {
    "name": "mostly-clear-day",
    "label": "Mostly Clear Day",
    "category": "clear-clouds",
    "timeOfDay": "day",
    "wmoCodes": [
      1
    ],
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"48\" height=\"48\" fill=\"none\" viewBox=\"3.41 -5.13 41 41\"><path fill=\"url(#nwi-mcd-g0)\" d=\"M18.6 33.2c6.959 0 12.6-5.641 12.6-12.6S25.559 8 18.6 8 6 13.641 6 20.6s5.641 12.6 12.6 12.6\"/><path fill=\"url(#nwi-mcd-g1)\" d=\"M35.839 24.94c0-3.281-2.668-5.94-5.949-5.94-3.27 0-5.931 2.651-5.931 5.921 0 3.291 2.668 5.959 5.959 5.959h5.921z\"/><g filter=\"url(#nwi-mcd-f0)\"><circle cx=\"36.236\" cy=\"25.732\" r=\"5.148\" fill=\"url(#nwi-mcd-g2)\"/></g><defs><linearGradient id=\"nwi-mcd-g0\" x1=\"10.536\" x2=\"27.168\" y1=\"11.024\" y2=\"30.176\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#FFF7C2\"/><stop offset=\".52\" stop-color=\"#FFD046\"/><stop offset=\"1\" stop-color=\"#FF8F24\"/></linearGradient><linearGradient id=\"nwi-mcd-g1\" x1=\"32.988\" x2=\"27.048\" y1=\"20.188\" y2=\"30.286\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#C6DDFC\"/><stop offset=\"1\" stop-color=\"#89B0F2\"/></linearGradient><linearGradient id=\"nwi-mcd-g2\" x1=\"35.84\" x2=\"35.84\" y1=\"20.98\" y2=\"30.88\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#BED9FF\"/><stop offset=\"1\" stop-color=\"#8EB3F2\"/></linearGradient><filter id=\"nwi-mcd-f0\" width=\"10.296\" height=\"13.464\" x=\"31.088\" y=\"20.584\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feColorMatrix in=\"SourceAlpha\" result=\"hardAlpha\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\"/><feOffset dy=\"3.168\"/><feGaussianBlur stdDeviation=\"1.584\"/><feComposite in2=\"hardAlpha\" k2=\"-1\" k3=\"1\" operator=\"arithmetic\"/><feColorMatrix values=\"0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0\"/><feBlend in2=\"shape\"/></filter></defs></svg>"
  },
  {
    "name": "mostly-clear-night",
    "label": "Mostly Clear Night",
    "category": "clear-clouds",
    "timeOfDay": "night",
    "wmoCodes": [
      1
    ],
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"48\" height=\"48\" fill=\"none\" viewBox=\"4.88 -4.59 41 41\"><path fill=\"url(#nwi-mcn-g0)\" d=\"M35.839 24.94c0-3.281-2.659-5.94-5.94-5.94-3.28 0-5.94 2.659-5.94 5.94v2.7c0 1.789 1.451 3.24 3.24 3.24h8.64z\"/><g filter=\"url(#nwi-mcn-f0)\"><circle cx=\"36.236\" cy=\"25.732\" r=\"5.148\" fill=\"url(#nwi-mcn-g1)\"/></g><path fill=\"#fff\" stroke=\"#fff\" stroke-linejoin=\"round\" stroke-width=\"1.32\" d=\"M21.566 10c-2.224-.004-4.401.632-6.27 1.83-1.869 1.199-3.352 2.91-4.269 4.927-.916 2.018-1.229 4.256-.9 6.446s1.287 4.239 2.757 5.901 3.39 2.864 5.53 3.465 4.408.573 6.533-.08 4.014-1.902 5.443-3.599 2.335-3.769 2.61-5.966c-.828.879-1.831 1.576-2.945 2.046-1.114.471-2.315.704-3.525.685s-2.402-.289-3.501-.794c-1.099-.504-2.08-1.232-2.88-2.136s-1.401-1.965-1.766-3.115c-.364-1.149-.484-2.362-.35-3.56.133-1.198.516-2.355 1.124-3.397s1.429-1.945 2.409-2.653Z\"/><defs><linearGradient id=\"nwi-mcn-g0\" x1=\"32.988\" x2=\"27.048\" y1=\"20.188\" y2=\"30.286\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#C6DDFC\"/><stop offset=\"1\" stop-color=\"#89B0F2\"/></linearGradient><linearGradient id=\"nwi-mcn-g1\" x1=\"35.84\" x2=\"35.84\" y1=\"20.98\" y2=\"30.88\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#BED9FF\"/><stop offset=\"1\" stop-color=\"#8EB3F2\"/></linearGradient><filter id=\"nwi-mcn-f0\" width=\"10.296\" height=\"13.464\" x=\"31.088\" y=\"20.584\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feColorMatrix in=\"SourceAlpha\" result=\"hardAlpha\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\"/><feOffset dy=\"3.168\"/><feGaussianBlur stdDeviation=\"1.584\"/><feComposite in2=\"hardAlpha\" k2=\"-1\" k3=\"1\" operator=\"arithmetic\"/><feColorMatrix values=\"0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0\"/><feBlend in2=\"shape\"/></filter></defs></svg>"
  },
  {
    "name": "overcast-day",
    "label": "Overcast Day",
    "category": "clear-clouds",
    "timeOfDay": "day",
    "wmoCodes": [
      3
    ],
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"48\" height=\"48\" fill=\"none\" viewBox=\"1.91 -3.34 44.38 44.38\"><path fill=\"url(#nwi-od-g0)\" d=\"M37.839 16.94c0-3.281-2.659-5.94-5.94-5.94-3.28 0-5.94 2.659-5.94 5.94v5.94h11.88z\"/><g filter=\"url(#nwi-od-f0)\"><circle cx=\"38.236\" cy=\"17.732\" r=\"5.148\" fill=\"url(#nwi-od-g1)\"/></g><path fill=\"url(#nwi-od-g2)\" d=\"M14.241 27.9c0-5.468 4.432-9.9 9.9-9.9 5.467 0 9.9 4.432 9.9 9.9v9.9h-19.8z\"/><g filter=\"url(#nwi-od-f1)\"><circle cx=\"13.58\" cy=\"29.22\" r=\"8.58\" fill=\"url(#nwi-od-g3)\"/></g><g filter=\"url(#nwi-od-f2)\"><circle cx=\"34.04\" cy=\"31.2\" r=\"6.6\" fill=\"url(#nwi-od-g4)\"/></g><defs><linearGradient id=\"nwi-od-g0\" x1=\"34.988\" x2=\"29.048\" y1=\"12.188\" y2=\"22.286\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#C6DDFC\"/><stop offset=\"1\" stop-color=\"#89B0F2\"/></linearGradient><linearGradient id=\"nwi-od-g1\" x1=\"37.84\" x2=\"37.84\" y1=\"12.98\" y2=\"22.88\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#BED9FF\"/><stop offset=\"1\" stop-color=\"#8EB3F2\"/></linearGradient><linearGradient id=\"nwi-od-g2\" x1=\"18.993\" x2=\"28.893\" y1=\"19.98\" y2=\"36.81\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#C6DDFC\"/><stop offset=\"1\" stop-color=\"#89B0F2\"/></linearGradient><linearGradient id=\"nwi-od-g3\" x1=\"14.24\" x2=\"14.24\" y1=\"21.3\" y2=\"37.8\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#C8DFFF\"/><stop offset=\"1\" stop-color=\"#95B9F3\"/></linearGradient><linearGradient id=\"nwi-od-g4\" x1=\"34.548\" x2=\"34.548\" y1=\"25.108\" y2=\"37.8\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#BED9FF\"/><stop offset=\"1\" stop-color=\"#8EB3F2\"/></linearGradient><filter id=\"nwi-od-f0\" width=\"10.296\" height=\"13.464\" x=\"33.088\" y=\"12.584\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feColorMatrix in=\"SourceAlpha\" result=\"hardAlpha\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\"/><feOffset dy=\"3.168\"/><feGaussianBlur stdDeviation=\"1.584\"/><feComposite in2=\"hardAlpha\" k2=\"-1\" k3=\"1\" operator=\"arithmetic\"/><feColorMatrix values=\"0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0\"/><feBlend in2=\"shape\"/></filter><filter id=\"nwi-od-f1\" width=\"17.16\" height=\"22.44\" x=\"5\" y=\"20.64\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feColorMatrix in=\"SourceAlpha\" result=\"hardAlpha\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\"/><feOffset dy=\"5.28\"/><feGaussianBlur stdDeviation=\"2.64\"/><feComposite in2=\"hardAlpha\" k2=\"-1\" k3=\"1\" operator=\"arithmetic\"/><feColorMatrix values=\"0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0\"/><feBlend in2=\"shape\"/></filter><filter id=\"nwi-od-f2\" width=\"13.2\" height=\"18.48\" x=\"27.44\" y=\"24.6\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feColorMatrix in=\"SourceAlpha\" result=\"hardAlpha\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\"/><feOffset dy=\"5.28\"/><feGaussianBlur stdDeviation=\"2.64\"/><feComposite in2=\"hardAlpha\" k2=\"-1\" k3=\"1\" operator=\"arithmetic\"/><feColorMatrix values=\"0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0\"/><feBlend in2=\"shape\"/></filter></defs></svg>"
  },
  {
    "name": "overcast-night",
    "label": "Overcast Night",
    "category": "clear-clouds",
    "timeOfDay": "night",
    "wmoCodes": [
      3
    ],
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"48\" height=\"48\" fill=\"none\" viewBox=\"2.27 -3.34 44.38 44.38\"><path fill=\"url(#nwi-on-g0)\" d=\"M37.839 16.94c0-3.281-2.659-5.94-5.94-5.94-3.28 0-5.94 2.659-5.94 5.94v5.94h11.88z\"/><g filter=\"url(#nwi-on-f0)\"><circle cx=\"38.236\" cy=\"17.732\" r=\"5.148\" fill=\"url(#nwi-on-g1)\"/></g><path fill=\"url(#nwi-on-g2)\" d=\"M14.241 27.9c0-5.468 4.432-9.9 9.9-9.9 5.467 0 9.9 4.432 9.9 9.9v9.9h-19.8z\"/><g filter=\"url(#nwi-on-f1)\"><circle cx=\"13.58\" cy=\"29.22\" r=\"8.58\" fill=\"url(#nwi-on-g3)\"/></g><g filter=\"url(#nwi-on-f2)\"><circle cx=\"34.04\" cy=\"31.2\" r=\"6.6\" fill=\"url(#nwi-on-g4)\"/></g><defs><linearGradient id=\"nwi-on-g0\" x1=\"34.988\" x2=\"29.048\" y1=\"12.188\" y2=\"22.286\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#A6BBD9\"/><stop offset=\"1\" stop-color=\"#768DB4\"/></linearGradient><linearGradient id=\"nwi-on-g1\" x1=\"37.84\" x2=\"37.84\" y1=\"12.98\" y2=\"22.88\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#A6BBD9\"/><stop offset=\"1\" stop-color=\"#91A7C9\"/></linearGradient><linearGradient id=\"nwi-on-g2\" x1=\"18.993\" x2=\"28.893\" y1=\"19.98\" y2=\"36.81\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#A6BBD9\"/><stop offset=\"1\" stop-color=\"#768DB4\"/></linearGradient><linearGradient id=\"nwi-on-g3\" x1=\"14.24\" x2=\"14.24\" y1=\"21.3\" y2=\"37.8\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#A6BBD9\"/><stop offset=\"1\" stop-color=\"#91A7C9\"/></linearGradient><linearGradient id=\"nwi-on-g4\" x1=\"34.548\" x2=\"34.548\" y1=\"25.108\" y2=\"37.8\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#A6BBD9\"/><stop offset=\"1\" stop-color=\"#768DB4\"/></linearGradient><filter id=\"nwi-on-f0\" width=\"10.296\" height=\"13.464\" x=\"33.088\" y=\"12.584\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feColorMatrix in=\"SourceAlpha\" result=\"hardAlpha\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\"/><feOffset dy=\"3.168\"/><feGaussianBlur stdDeviation=\"1.584\"/><feComposite in2=\"hardAlpha\" k2=\"-1\" k3=\"1\" operator=\"arithmetic\"/><feColorMatrix values=\"0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0\"/><feBlend in2=\"shape\"/></filter><filter id=\"nwi-on-f1\" width=\"17.16\" height=\"22.44\" x=\"5\" y=\"20.64\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feColorMatrix in=\"SourceAlpha\" result=\"hardAlpha\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\"/><feOffset dy=\"5.28\"/><feGaussianBlur stdDeviation=\"2.64\"/><feComposite in2=\"hardAlpha\" k2=\"-1\" k3=\"1\" operator=\"arithmetic\"/><feColorMatrix values=\"0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0\"/><feBlend in2=\"shape\"/></filter><filter id=\"nwi-on-f2\" width=\"13.2\" height=\"18.48\" x=\"27.44\" y=\"24.6\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feColorMatrix in=\"SourceAlpha\" result=\"hardAlpha\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\"/><feOffset dy=\"5.28\"/><feGaussianBlur stdDeviation=\"2.64\"/><feComposite in2=\"hardAlpha\" k2=\"-1\" k3=\"1\" operator=\"arithmetic\"/><feColorMatrix values=\"0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0\"/><feBlend in2=\"shape\"/></filter></defs></svg>"
  },
  {
    "name": "partly-cloudy-day",
    "label": "Partly Cloudy Day",
    "category": "clear-clouds",
    "timeOfDay": "day",
    "wmoCodes": [
      2
    ],
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"48\" height=\"48\" fill=\"none\" viewBox=\"3.81 -6.02 43.13 43.13\"><path fill=\"url(#nwi-pcd-g0)\" d=\"M17.32 23.9c0-5.468 4.433-9.9 9.9-9.9s9.9 4.432 9.9 9.9v9.9h-19.8z\"/><g filter=\"url(#nwi-pcd-f0)\"><circle cx=\"36\" cy=\"26\" r=\"8\" fill=\"url(#nwi-pcd-g1)\"/></g><path fill=\"url(#nwi-pcd-g2)\" d=\"M17.205 27.64c5.743 0 10.4-4.656 10.4-10.4s-4.657-10.4-10.4-10.4-10.4 4.656-10.4 10.4 4.656 10.4 10.4 10.4\"/><g filter=\"url(#nwi-pcd-f1)\"><circle cx=\"16.5\" cy=\"27.5\" r=\"6.5\" fill=\"url(#nwi-pcd-g3)\"/></g><defs><linearGradient id=\"nwi-pcd-g0\" x1=\"22.072\" x2=\"31.972\" y1=\"15.98\" y2=\"32.81\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#C6DDFC\"/><stop offset=\"1\" stop-color=\"#89B0F2\"/></linearGradient><linearGradient id=\"nwi-pcd-g1\" x1=\"36.615\" x2=\"36.615\" y1=\"18.615\" y2=\"34\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#BED9FF\"/><stop offset=\"1\" stop-color=\"#8EB3F2\"/></linearGradient><linearGradient id=\"nwi-pcd-g2\" x1=\"10.549\" x2=\"24.277\" y1=\"9.336\" y2=\"25.144\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#FFF7C2\"/><stop offset=\".52\" stop-color=\"#FFD046\"/><stop offset=\"1\" stop-color=\"#FF8F24\"/></linearGradient><linearGradient id=\"nwi-pcd-g3\" x1=\"17\" x2=\"17\" y1=\"21.5\" y2=\"34\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#C8DFFF\"/><stop offset=\"1\" stop-color=\"#95B9F3\"/></linearGradient><filter id=\"nwi-pcd-f0\" width=\"16\" height=\"21.28\" x=\"28\" y=\"18\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feColorMatrix in=\"SourceAlpha\" result=\"hardAlpha\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\"/><feOffset dy=\"5.28\"/><feGaussianBlur stdDeviation=\"2.64\"/><feComposite in2=\"hardAlpha\" k2=\"-1\" k3=\"1\" operator=\"arithmetic\"/><feColorMatrix values=\"0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0\"/><feBlend in2=\"shape\"/></filter><filter id=\"nwi-pcd-f1\" width=\"13\" height=\"18.28\" x=\"10\" y=\"21\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feColorMatrix in=\"SourceAlpha\" result=\"hardAlpha\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\"/><feOffset dy=\"5.28\"/><feGaussianBlur stdDeviation=\"2.64\"/><feComposite in2=\"hardAlpha\" k2=\"-1\" k3=\"1\" operator=\"arithmetic\"/><feColorMatrix values=\"0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0\"/><feBlend in2=\"shape\"/></filter></defs></svg>"
  },
  {
    "name": "partly-cloudy-night",
    "label": "Partly Cloudy Night",
    "category": "clear-clouds",
    "timeOfDay": "night",
    "wmoCodes": [
      2
    ],
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"48\" height=\"48\" fill=\"none\" viewBox=\"4.81 -4.85 41.88 41.88\"><path fill=\"url(#nwi-pcn-g0)\" d=\"M17.32 23.9c0-5.468 4.433-9.9 9.9-9.9s9.9 4.432 9.9 9.9v9.9h-19.8z\"/><g filter=\"url(#nwi-pcn-f0)\"><circle cx=\"36\" cy=\"26\" r=\"8\" fill=\"url(#nwi-pcn-g1)\"/></g><path fill=\"#fff\" stroke=\"#fff\" stroke-linejoin=\"round\" stroke-width=\"1.32\" d=\"M17.257 8c-1.78-.003-3.522.507-5.018 1.47-1.496.964-2.683 2.338-3.417 3.959-.733 1.621-.984 3.42-.72 5.179.263 1.76 1.03 3.407 2.206 4.741 1.177 1.335 2.714 2.302 4.426 2.785 1.713.482 3.529.46 5.229-.064 1.7-.525 3.213-1.529 4.357-2.892 1.143-1.364 1.869-3.028 2.089-4.794-.663.706-1.466 1.266-2.357 1.644s-1.853.566-2.821.551-1.923-.233-2.803-.638c-.879-.406-1.664-.99-2.305-1.717-.64-.727-1.121-1.579-1.413-2.502-.292-.924-.388-1.898-.281-2.861.107-.962.414-1.892.9-2.729S16.473 8.569 17.257 8Z\"/><g filter=\"url(#nwi-pcn-f1)\"><circle cx=\"16.5\" cy=\"27.5\" r=\"6.5\" fill=\"url(#nwi-pcn-g2)\"/></g><defs><linearGradient id=\"nwi-pcn-g0\" x1=\"22.072\" x2=\"31.972\" y1=\"15.98\" y2=\"32.81\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#A6BBD9\"/><stop offset=\"1\" stop-color=\"#768DB4\"/></linearGradient><linearGradient id=\"nwi-pcn-g1\" x1=\"36.615\" x2=\"36.615\" y1=\"18.615\" y2=\"34\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#A6BBD9\"/><stop offset=\"1\" stop-color=\"#768DB4\"/></linearGradient><linearGradient id=\"nwi-pcn-g2\" x1=\"17\" x2=\"17\" y1=\"21.5\" y2=\"34\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#A6BBD9\"/><stop offset=\"1\" stop-color=\"#91A7C9\"/></linearGradient><filter id=\"nwi-pcn-f0\" width=\"16\" height=\"21.28\" x=\"28\" y=\"18\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feColorMatrix in=\"SourceAlpha\" result=\"hardAlpha\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\"/><feOffset dy=\"5.28\"/><feGaussianBlur stdDeviation=\"2.64\"/><feComposite in2=\"hardAlpha\" k2=\"-1\" k3=\"1\" operator=\"arithmetic\"/><feColorMatrix values=\"0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0\"/><feBlend in2=\"shape\"/></filter><filter id=\"nwi-pcn-f1\" width=\"13\" height=\"18.28\" x=\"10\" y=\"21\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feColorMatrix in=\"SourceAlpha\" result=\"hardAlpha\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\"/><feOffset dy=\"5.28\"/><feGaussianBlur stdDeviation=\"2.64\"/><feComposite in2=\"hardAlpha\" k2=\"-1\" k3=\"1\" operator=\"arithmetic\"/><feColorMatrix values=\"0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0\"/><feBlend in2=\"shape\"/></filter></defs></svg>"
  },
  {
    "name": "rain-day",
    "label": "Rain Day",
    "category": "rain",
    "timeOfDay": "day",
    "wmoCodes": [
      61
    ],
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"48\" height=\"48\" fill=\"none\" viewBox=\"5.2 -0.6 41.25 41.25\"><path fill=\"url(#nwi-rd-g0)\" d=\"M17.32 18.75c0-5.468 4.433-9.9 9.9-9.9s9.9 4.432 9.9 9.9v9.9h-19.8z\"/><g filter=\"url(#nwi-rd-f0)\"><circle cx=\"16.66\" cy=\"20.07\" r=\"8.58\" fill=\"url(#nwi-rd-g1)\"/></g><g filter=\"url(#nwi-rd-f1)\"><circle cx=\"37.12\" cy=\"22.05\" r=\"6.6\" fill=\"url(#nwi-rd-g2)\"/></g><path fill=\"url(#nwi-rd-g3)\" d=\"M28.045 31c.468 2.418.624 3.978.117 5.226-.068.306-.204.594-.398.841-.193.248-.44.448-.721.588s-.59.215-.904.22-.625-.061-.91-.191c-.286-.131-.538-.324-.74-.565s-.346-.524-.423-.829-.087-.622-.026-.93.19-.598.378-.85c.858-1.17 2.184-2.34 3.627-3.51\"/><path fill=\"url(#nwi-rd-g4)\" d=\"M22.045 26c.468 2.418.624 3.978.117 5.226-.068.306-.204.594-.398.841-.193.248-.44.448-.721.588s-.59.215-.904.22-.625-.061-.91-.191c-.286-.131-.538-.324-.74-.565s-.346-.524-.423-.829-.087-.622-.026-.93.19-.598.378-.85c.858-1.17 2.184-2.34 3.627-3.51\"/><path fill=\"url(#nwi-rd-g5)\" d=\"M37.422 25c.627 3.165.836 5.207.157 6.841-.092.401-.273.778-.533 1.101-.259.324-.59.587-.967.77s-.791.281-1.212.288-.838-.079-1.22-.251c-.383-.171-.721-.424-.991-.739-.27-.316-.464-.686-.568-1.085s-.116-.814-.034-1.217c.081-.403.254-.784.506-1.113 1.15-1.532 2.928-3.063 4.862-4.595\"/><defs><linearGradient id=\"nwi-rd-g0\" x1=\"22.072\" x2=\"31.972\" y1=\"10.83\" y2=\"27.66\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#C6DDFC\"/><stop offset=\"1\" stop-color=\"#89B0F2\"/></linearGradient><linearGradient id=\"nwi-rd-g1\" x1=\"17.32\" x2=\"17.32\" y1=\"12.15\" y2=\"28.65\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#C8DFFF\"/><stop offset=\"1\" stop-color=\"#95B9F3\"/></linearGradient><linearGradient id=\"nwi-rd-g2\" x1=\"37.628\" x2=\"37.628\" y1=\"15.958\" y2=\"28.65\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#BED9FF\"/><stop offset=\"1\" stop-color=\"#8EB3F2\"/></linearGradient><linearGradient id=\"nwi-rd-g3\" x1=\"25.567\" x2=\"28.415\" y1=\"31\" y2=\"37.181\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#CFFAFE\"/><stop offset=\".52\" stop-color=\"#38BDF8\"/><stop offset=\"1\" stop-color=\"#0284C7\"/></linearGradient><linearGradient id=\"nwi-rd-g4\" x1=\"19.567\" x2=\"22.415\" y1=\"26\" y2=\"32.181\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#CFFAFE\"/><stop offset=\".52\" stop-color=\"#38BDF8\"/><stop offset=\"1\" stop-color=\"#0284C7\"/></linearGradient><linearGradient id=\"nwi-rd-g5\" x1=\"34.1\" x2=\"37.771\" y1=\"25\" y2=\"33.158\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#CFFAFE\"/><stop offset=\".52\" stop-color=\"#38BDF8\"/><stop offset=\"1\" stop-color=\"#0284C7\"/></linearGradient><filter id=\"nwi-rd-f0\" width=\"17.16\" height=\"22.44\" x=\"8.08\" y=\"11.49\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feColorMatrix in=\"SourceAlpha\" result=\"hardAlpha\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\"/><feOffset dy=\"5.28\"/><feGaussianBlur stdDeviation=\"2.64\"/><feComposite in2=\"hardAlpha\" k2=\"-1\" k3=\"1\" operator=\"arithmetic\"/><feColorMatrix values=\"0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0\"/><feBlend in2=\"shape\"/></filter><filter id=\"nwi-rd-f1\" width=\"13.2\" height=\"18.48\" x=\"30.52\" y=\"15.45\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feColorMatrix in=\"SourceAlpha\" result=\"hardAlpha\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\"/><feOffset dy=\"5.28\"/><feGaussianBlur stdDeviation=\"2.64\"/><feComposite in2=\"hardAlpha\" k2=\"-1\" k3=\"1\" operator=\"arithmetic\"/><feColorMatrix values=\"0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0\"/><feBlend in2=\"shape\"/></filter></defs></svg>"
  },
  {
    "name": "rain-night",
    "label": "Rain Night",
    "category": "rain",
    "timeOfDay": "night",
    "wmoCodes": [
      61
    ],
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"48\" height=\"48\" fill=\"none\" viewBox=\"5.58 -0.6 41.25 41.25\"><path fill=\"url(#nwi-rn-g0)\" d=\"M17.32 18.75c0-5.468 4.433-9.9 9.9-9.9s9.9 4.432 9.9 9.9v9.9h-19.8z\"/><g filter=\"url(#nwi-rn-f0)\"><circle cx=\"16.66\" cy=\"20.07\" r=\"8.58\" fill=\"url(#nwi-rn-g1)\"/></g><g filter=\"url(#nwi-rn-f1)\"><circle cx=\"37.12\" cy=\"22.05\" r=\"6.6\" fill=\"url(#nwi-rn-g2)\"/></g><path fill=\"url(#nwi-rn-g3)\" d=\"M28.045 31c.468 2.418.624 3.978.117 5.226-.068.306-.204.594-.398.841-.193.248-.44.448-.721.588s-.59.215-.904.22-.625-.061-.91-.191c-.286-.131-.538-.324-.74-.565s-.346-.524-.423-.829-.087-.622-.026-.93.19-.598.378-.85c.858-1.17 2.184-2.34 3.627-3.51\"/><path fill=\"url(#nwi-rn-g4)\" d=\"M22.045 26c.468 2.418.624 3.978.117 5.226-.068.306-.204.594-.398.841-.193.248-.44.448-.721.588s-.59.215-.904.22-.625-.061-.91-.191c-.286-.131-.538-.324-.74-.565s-.346-.524-.423-.829-.087-.622-.026-.93.19-.598.378-.85c.858-1.17 2.184-2.34 3.627-3.51\"/><path fill=\"url(#nwi-rn-g5)\" d=\"M37.422 25c.627 3.165.836 5.207.157 6.841-.092.401-.273.778-.533 1.101-.259.324-.59.587-.967.77s-.791.281-1.212.288-.838-.079-1.22-.251c-.383-.171-.721-.424-.991-.739-.27-.316-.464-.686-.568-1.085s-.116-.814-.034-1.217c.081-.403.254-.784.506-1.113 1.15-1.532 2.928-3.063 4.862-4.595\"/><defs><linearGradient id=\"nwi-rn-g0\" x1=\"22.072\" x2=\"31.972\" y1=\"10.83\" y2=\"27.66\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#A6BBD9\"/><stop offset=\"1\" stop-color=\"#768DB4\"/></linearGradient><linearGradient id=\"nwi-rn-g1\" x1=\"17.32\" x2=\"17.32\" y1=\"12.15\" y2=\"28.65\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#A6BBD9\"/><stop offset=\"1\" stop-color=\"#91A7C9\"/></linearGradient><linearGradient id=\"nwi-rn-g2\" x1=\"37.628\" x2=\"37.628\" y1=\"15.958\" y2=\"28.65\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#A6BBD9\"/><stop offset=\"1\" stop-color=\"#768DB4\"/></linearGradient><linearGradient id=\"nwi-rn-g3\" x1=\"25.567\" x2=\"28.415\" y1=\"31\" y2=\"37.181\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#CFFAFE\"/><stop offset=\".52\" stop-color=\"#38BDF8\"/><stop offset=\"1\" stop-color=\"#0284C7\"/></linearGradient><linearGradient id=\"nwi-rn-g4\" x1=\"19.567\" x2=\"22.415\" y1=\"26\" y2=\"32.181\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#CFFAFE\"/><stop offset=\".52\" stop-color=\"#38BDF8\"/><stop offset=\"1\" stop-color=\"#0284C7\"/></linearGradient><linearGradient id=\"nwi-rn-g5\" x1=\"34.1\" x2=\"37.771\" y1=\"25\" y2=\"33.158\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#CFFAFE\"/><stop offset=\".52\" stop-color=\"#38BDF8\"/><stop offset=\"1\" stop-color=\"#0284C7\"/></linearGradient><filter id=\"nwi-rn-f0\" width=\"17.16\" height=\"22.44\" x=\"8.08\" y=\"11.49\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feColorMatrix in=\"SourceAlpha\" result=\"hardAlpha\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\"/><feOffset dy=\"5.28\"/><feGaussianBlur stdDeviation=\"2.64\"/><feComposite in2=\"hardAlpha\" k2=\"-1\" k3=\"1\" operator=\"arithmetic\"/><feColorMatrix values=\"0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0\"/><feBlend in2=\"shape\"/></filter><filter id=\"nwi-rn-f1\" width=\"13.2\" height=\"18.48\" x=\"30.52\" y=\"15.45\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feColorMatrix in=\"SourceAlpha\" result=\"hardAlpha\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\"/><feOffset dy=\"5.28\"/><feGaussianBlur stdDeviation=\"2.64\"/><feComposite in2=\"hardAlpha\" k2=\"-1\" k3=\"1\" operator=\"arithmetic\"/><feColorMatrix values=\"0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0\"/><feBlend in2=\"shape\"/></filter></defs></svg>"
  },
  {
    "name": "rain-showers-day",
    "label": "Rain Showers Day",
    "category": "rain",
    "timeOfDay": "day",
    "wmoCodes": [
      80,
      81,
      82
    ],
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"48\" height=\"48\" fill=\"none\" viewBox=\"5.05 -1.79 41.94 41.94\"><path fill=\"url(#nwi-rsd-g0)\" d=\"M16.5 20.9c4.639 0 8.4-3.761 8.4-8.4s-3.761-8.4-8.4-8.4-8.4 3.761-8.4 8.4 3.761 8.4 8.4 8.4\"/><path fill=\"url(#nwi-rsd-g1)\" d=\"M17.32 18.75c0-5.468 4.433-9.9 9.9-9.9s9.9 4.432 9.9 9.9v9.9h-19.8z\"/><g filter=\"url(#nwi-rsd-f0)\"><circle cx=\"16.66\" cy=\"20.07\" r=\"8.58\" fill=\"url(#nwi-rsd-g2)\"/></g><g filter=\"url(#nwi-rsd-f1)\"><circle cx=\"37.12\" cy=\"22.05\" r=\"6.6\" fill=\"url(#nwi-rsd-g3)\"/></g><path fill=\"url(#nwi-rsd-g4)\" d=\"M24.386 30.417c.468 2.418.624 3.978.117 5.226-.069.307-.204.594-.398.841-.193.247-.44.448-.721.588s-.59.215-.904.22-.625-.061-.911-.191c-.285-.131-.538-.324-.739-.565s-.346-.524-.424-.829c-.077-.304-.086-.622-.025-.93s.19-.598.378-.85c.858-1.17 2.184-2.34 3.627-3.51\"/><path fill=\"url(#nwi-rsd-g5)\" d=\"M18.386 25.417c.468 2.418.624 3.978.117 5.226-.069.307-.204.594-.398.841-.193.248-.44.448-.721.588s-.59.215-.904.22-.625-.061-.911-.191c-.285-.131-.538-.324-.739-.565s-.346-.524-.424-.829c-.077-.304-.086-.622-.025-.93s.19-.598.378-.85c.858-1.17 2.184-2.34 3.627-3.51\"/><path fill=\"url(#nwi-rsd-g6)\" d=\"M33.763 24.417c.627 3.165.836 5.208.157 6.841-.092.402-.274.778-.533 1.101-.26.324-.59.587-.967.77s-.791.281-1.212.288-.838-.079-1.22-.251c-.383-.171-.722-.424-.991-.739-.27-.316-.464-.686-.568-1.085s-.116-.814-.034-1.217c.081-.403.254-.784.506-1.113 1.15-1.532 2.927-3.063 4.862-4.595\"/><defs><linearGradient id=\"nwi-rsd-g0\" x1=\"11.124\" x2=\"22.212\" y1=\"6.116\" y2=\"18.884\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#FFF7C2\"/><stop offset=\".52\" stop-color=\"#FFD046\"/><stop offset=\"1\" stop-color=\"#FF8F24\"/></linearGradient><linearGradient id=\"nwi-rsd-g1\" x1=\"22.072\" x2=\"31.972\" y1=\"10.83\" y2=\"27.66\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#C6DDFC\"/><stop offset=\"1\" stop-color=\"#89B0F2\"/></linearGradient><linearGradient id=\"nwi-rsd-g2\" x1=\"17.32\" x2=\"17.32\" y1=\"12.15\" y2=\"28.65\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#C8DFFF\"/><stop offset=\"1\" stop-color=\"#95B9F3\"/></linearGradient><linearGradient id=\"nwi-rsd-g3\" x1=\"37.628\" x2=\"37.628\" y1=\"15.958\" y2=\"28.65\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#BED9FF\"/><stop offset=\"1\" stop-color=\"#8EB3F2\"/></linearGradient><linearGradient id=\"nwi-rsd-g4\" x1=\"21.907\" x2=\"24.756\" y1=\"30.417\" y2=\"36.598\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#CFFAFE\"/><stop offset=\".52\" stop-color=\"#38BDF8\"/><stop offset=\"1\" stop-color=\"#0284C7\"/></linearGradient><linearGradient id=\"nwi-rsd-g5\" x1=\"15.907\" x2=\"18.756\" y1=\"25.417\" y2=\"31.598\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#CFFAFE\"/><stop offset=\".52\" stop-color=\"#38BDF8\"/><stop offset=\"1\" stop-color=\"#0284C7\"/></linearGradient><linearGradient id=\"nwi-rsd-g6\" x1=\"30.441\" x2=\"34.112\" y1=\"24.417\" y2=\"32.575\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#CFFAFE\"/><stop offset=\".52\" stop-color=\"#38BDF8\"/><stop offset=\"1\" stop-color=\"#0284C7\"/></linearGradient><filter id=\"nwi-rsd-f0\" width=\"17.16\" height=\"22.44\" x=\"8.08\" y=\"11.49\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feColorMatrix in=\"SourceAlpha\" result=\"hardAlpha\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\"/><feOffset dy=\"5.28\"/><feGaussianBlur stdDeviation=\"2.64\"/><feComposite in2=\"hardAlpha\" k2=\"-1\" k3=\"1\" operator=\"arithmetic\"/><feColorMatrix values=\"0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0\"/><feBlend in2=\"shape\"/></filter><filter id=\"nwi-rsd-f1\" width=\"13.2\" height=\"18.48\" x=\"30.52\" y=\"15.45\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feColorMatrix in=\"SourceAlpha\" result=\"hardAlpha\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\"/><feOffset dy=\"5.28\"/><feGaussianBlur stdDeviation=\"2.64\"/><feComposite in2=\"hardAlpha\" k2=\"-1\" k3=\"1\" operator=\"arithmetic\"/><feColorMatrix values=\"0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0\"/><feBlend in2=\"shape\"/></filter></defs></svg>"
  },
  {
    "name": "rain-showers-night",
    "label": "Rain Showers Night",
    "category": "rain",
    "timeOfDay": "night",
    "wmoCodes": [
      80,
      81,
      82
    ],
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"48\" height=\"48\" fill=\"none\" viewBox=\"3.21 -3.81 44.69 44.69\"><path fill=\"url(#nwi-rsn-g0)\" d=\"M17.32 18.75c0-5.468 4.433-9.9 9.9-9.9s9.9 4.432 9.9 9.9v9.9h-19.8z\"/><g filter=\"url(#nwi-rsn-f0)\"><circle cx=\"36\" cy=\"20.85\" r=\"8\" fill=\"url(#nwi-rsn-g1)\"/></g><path fill=\"#fff\" stroke=\"#fff\" stroke-linejoin=\"round\" stroke-width=\"1.32\" d=\"M17.257 2.85c-1.78-.003-3.522.507-5.018 1.47-1.496.964-2.683 2.338-3.417 3.959-.733 1.621-.984 3.42-.72 5.18.263 1.759 1.03 3.405 2.206 4.741 1.177 1.334 2.714 2.301 4.426 2.784s3.529.46 5.229-.064c1.7-.525 3.213-1.529 4.357-2.892 1.143-1.364 1.869-3.028 2.089-4.794-.663.706-1.466 1.266-2.357 1.644s-1.853.566-2.821.551-1.923-.233-2.803-.638c-.879-.406-1.664-.99-2.305-1.717-.64-.726-1.121-1.579-1.413-2.502-.292-.924-.388-1.898-.281-2.861.107-.962.414-1.892.9-2.729s1.144-1.563 1.928-2.132Z\"/><g filter=\"url(#nwi-rsn-f1)\"><circle cx=\"16.5\" cy=\"22.35\" r=\"6.5\" fill=\"url(#nwi-rsn-g2)\"/></g><path fill=\"url(#nwi-rsn-g3)\" d=\"M28.045 31c.468 2.418.624 3.978.117 5.226-.068.306-.204.594-.398.841-.193.248-.44.448-.721.588s-.59.215-.904.22-.625-.061-.91-.191c-.286-.131-.538-.324-.74-.565s-.346-.524-.423-.829-.087-.622-.026-.93.19-.598.378-.85c.858-1.17 2.184-2.34 3.627-3.51\"/><path fill=\"url(#nwi-rsn-g4)\" d=\"M22.045 26c.468 2.418.624 3.978.117 5.226-.068.306-.204.594-.398.841-.193.248-.44.448-.721.588s-.59.215-.904.22-.625-.061-.91-.191c-.286-.131-.538-.324-.74-.565s-.346-.524-.423-.829-.087-.622-.026-.93.19-.598.378-.85c.858-1.17 2.184-2.34 3.627-3.51\"/><path fill=\"url(#nwi-rsn-g5)\" d=\"M37.422 25c.627 3.165.836 5.207.157 6.841-.092.401-.273.778-.533 1.101-.259.324-.59.587-.967.77s-.791.281-1.212.288-.838-.079-1.22-.251c-.383-.171-.721-.424-.991-.739-.27-.316-.464-.686-.568-1.085s-.116-.814-.034-1.217c.081-.403.254-.784.506-1.113 1.15-1.532 2.928-3.063 4.862-4.595\"/><defs><linearGradient id=\"nwi-rsn-g0\" x1=\"22.072\" x2=\"31.972\" y1=\"10.83\" y2=\"27.66\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#A6BBD9\"/><stop offset=\"1\" stop-color=\"#768DB4\"/></linearGradient><linearGradient id=\"nwi-rsn-g1\" x1=\"36.615\" x2=\"36.615\" y1=\"13.465\" y2=\"28.85\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#A6BBD9\"/><stop offset=\"1\" stop-color=\"#768DB4\"/></linearGradient><linearGradient id=\"nwi-rsn-g2\" x1=\"17\" x2=\"17\" y1=\"16.35\" y2=\"28.85\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#A6BBD9\"/><stop offset=\"1\" stop-color=\"#91A7C9\"/></linearGradient><linearGradient id=\"nwi-rsn-g3\" x1=\"25.567\" x2=\"28.415\" y1=\"31\" y2=\"37.181\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#CFFAFE\"/><stop offset=\".52\" stop-color=\"#38BDF8\"/><stop offset=\"1\" stop-color=\"#0284C7\"/></linearGradient><linearGradient id=\"nwi-rsn-g4\" x1=\"19.567\" x2=\"22.415\" y1=\"26\" y2=\"32.181\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#CFFAFE\"/><stop offset=\".52\" stop-color=\"#38BDF8\"/><stop offset=\"1\" stop-color=\"#0284C7\"/></linearGradient><linearGradient id=\"nwi-rsn-g5\" x1=\"34.1\" x2=\"37.771\" y1=\"25\" y2=\"33.158\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#CFFAFE\"/><stop offset=\".52\" stop-color=\"#38BDF8\"/><stop offset=\"1\" stop-color=\"#0284C7\"/></linearGradient><filter id=\"nwi-rsn-f0\" width=\"16\" height=\"21.28\" x=\"28\" y=\"12.85\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feColorMatrix in=\"SourceAlpha\" result=\"hardAlpha\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\"/><feOffset dy=\"5.28\"/><feGaussianBlur stdDeviation=\"2.64\"/><feComposite in2=\"hardAlpha\" k2=\"-1\" k3=\"1\" operator=\"arithmetic\"/><feColorMatrix values=\"0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0\"/><feBlend in2=\"shape\"/></filter><filter id=\"nwi-rsn-f1\" width=\"13\" height=\"18.28\" x=\"10\" y=\"15.85\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feColorMatrix in=\"SourceAlpha\" result=\"hardAlpha\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\"/><feOffset dy=\"5.28\"/><feGaussianBlur stdDeviation=\"2.64\"/><feComposite in2=\"hardAlpha\" k2=\"-1\" k3=\"1\" operator=\"arithmetic\"/><feColorMatrix values=\"0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0\"/><feBlend in2=\"shape\"/></filter></defs></svg>"
  },
  {
    "name": "rainbow-day",
    "label": "Rainbow Day",
    "category": "phenomena",
    "timeOfDay": "day",
    "wmoCodes": [],
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"48\" height=\"48\" fill=\"none\" viewBox=\"-0.73 -9.33 50 50\"><path stroke=\"url(#nwi-rd2-g0)\" stroke-linecap=\"round\" stroke-width=\"6.4\" d=\"M5 30c0-4.774 1.844-9.352 5.126-12.728S17.859 12 22.5 12s9.093 1.896 12.374 5.272S40 25.226 40 30\"/><path fill=\"url(#nwi-rd2-g1)\" d=\"M21.241 26.9c0-5.468 4.432-9.9 9.9-9.9 5.467 0 9.9 4.432 9.9 9.9v9.9h-19.8z\"/><g filter=\"url(#nwi-rd2-f0)\"><circle cx=\"20\" cy=\"29\" r=\"8\" fill=\"url(#nwi-rd2-g2)\"/></g><g filter=\"url(#nwi-rd2-f1)\"><circle cx=\"41.04\" cy=\"30.2\" r=\"6.6\" fill=\"url(#nwi-rd2-g3)\"/></g><defs><linearGradient id=\"nwi-rd2-g1\" x1=\"25.993\" x2=\"35.893\" y1=\"18.98\" y2=\"35.81\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#C6DDFC\"/><stop offset=\"1\" stop-color=\"#89B0F2\"/></linearGradient><linearGradient id=\"nwi-rd2-g2\" x1=\"20.615\" x2=\"20.615\" y1=\"21.615\" y2=\"37\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#C8DFFF\"/><stop offset=\"1\" stop-color=\"#95B9F3\"/></linearGradient><linearGradient id=\"nwi-rd2-g3\" x1=\"41.548\" x2=\"41.548\" y1=\"24.108\" y2=\"36.8\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#BED9FF\"/><stop offset=\"1\" stop-color=\"#8EB3F2\"/></linearGradient><filter id=\"nwi-rd2-f0\" width=\"16\" height=\"21.28\" x=\"12\" y=\"21\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feColorMatrix in=\"SourceAlpha\" result=\"hardAlpha\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\"/><feOffset dy=\"5.28\"/><feGaussianBlur stdDeviation=\"2.64\"/><feComposite in2=\"hardAlpha\" k2=\"-1\" k3=\"1\" operator=\"arithmetic\"/><feColorMatrix values=\"0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0\"/><feBlend in2=\"shape\"/></filter><filter id=\"nwi-rd2-f1\" width=\"13.2\" height=\"18.48\" x=\"34.44\" y=\"23.6\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feColorMatrix in=\"SourceAlpha\" result=\"hardAlpha\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\"/><feOffset dy=\"5.28\"/><feGaussianBlur stdDeviation=\"2.64\"/><feComposite in2=\"hardAlpha\" k2=\"-1\" k3=\"1\" operator=\"arithmetic\"/><feColorMatrix values=\"0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0\"/><feBlend in2=\"shape\"/></filter><radialGradient id=\"nwi-rd2-g0\" cx=\"0\" cy=\"0\" r=\"1\" gradientTransform=\"matrix(36.76025 -13.28802 12.43841 34.4099 5 31.5)\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#FE7767\" stop-opacity=\"0\"/><stop offset=\".364\" stop-color=\"#FDD739\"/><stop offset=\".673\" stop-color=\"#2ED3B6\"/><stop offset=\"1\" stop-color=\"#689DF8\"/></radialGradient></defs></svg>"
  },
  {
    "name": "rainbow-night",
    "label": "Rainbow Night",
    "category": "phenomena",
    "timeOfDay": "night",
    "wmoCodes": [],
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"48\" height=\"48\" fill=\"none\" viewBox=\"-0.63 -9.88 50 50\"><path stroke=\"url(#nwi-rn2-g0)\" stroke-linecap=\"round\" stroke-width=\"6.4\" d=\"M5 30c0-4.774 1.844-9.352 5.126-12.728S17.859 12 22.5 12s9.093 1.896 12.374 5.272S40 25.226 40 30\"/><path fill=\"url(#nwi-rn2-g1)\" d=\"M21.241 26.9c0-5.468 4.432-9.9 9.9-9.9 5.467 0 9.9 4.432 9.9 9.9v9.9h-19.8z\"/><g filter=\"url(#nwi-rn2-f0)\"><circle cx=\"21\" cy=\"29\" r=\"8\" fill=\"url(#nwi-rn2-g2)\"/></g><g filter=\"url(#nwi-rn2-f1)\"><circle cx=\"41.04\" cy=\"30.2\" r=\"6.6\" fill=\"url(#nwi-rn2-g3)\"/></g><defs><linearGradient id=\"nwi-rn2-g1\" x1=\"25.993\" x2=\"35.893\" y1=\"18.98\" y2=\"35.81\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#A6BBD9\"/><stop offset=\"1\" stop-color=\"#768DB4\"/></linearGradient><linearGradient id=\"nwi-rn2-g2\" x1=\"21.615\" x2=\"21.615\" y1=\"21.615\" y2=\"37\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#A6BBD9\"/><stop offset=\"1\" stop-color=\"#91A7C9\"/></linearGradient><linearGradient id=\"nwi-rn2-g3\" x1=\"41.548\" x2=\"41.548\" y1=\"24.108\" y2=\"36.8\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#A6BBD9\"/><stop offset=\"1\" stop-color=\"#768DB4\"/></linearGradient><filter id=\"nwi-rn2-f0\" width=\"16\" height=\"21.28\" x=\"13\" y=\"21\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feColorMatrix in=\"SourceAlpha\" result=\"hardAlpha\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\"/><feOffset dy=\"5.28\"/><feGaussianBlur stdDeviation=\"2.64\"/><feComposite in2=\"hardAlpha\" k2=\"-1\" k3=\"1\" operator=\"arithmetic\"/><feColorMatrix values=\"0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0\"/><feBlend in2=\"shape\"/></filter><filter id=\"nwi-rn2-f1\" width=\"13.2\" height=\"18.48\" x=\"34.44\" y=\"23.6\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feColorMatrix in=\"SourceAlpha\" result=\"hardAlpha\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\"/><feOffset dy=\"5.28\"/><feGaussianBlur stdDeviation=\"2.64\"/><feComposite in2=\"hardAlpha\" k2=\"-1\" k3=\"1\" operator=\"arithmetic\"/><feColorMatrix values=\"0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0\"/><feBlend in2=\"shape\"/></filter><radialGradient id=\"nwi-rn2-g0\" cx=\"0\" cy=\"0\" r=\"1\" gradientTransform=\"matrix(36.76025 -13.28802 12.43841 34.4099 5 31.5)\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#FE7767\" stop-opacity=\"0\"/><stop offset=\".364\" stop-color=\"#FDD739\"/><stop offset=\".673\" stop-color=\"#2ED3B6\"/><stop offset=\"1\" stop-color=\"#689DF8\"/></radialGradient></defs></svg>"
  },
  {
    "name": "snow-day",
    "label": "Snow Day",
    "category": "snow",
    "timeOfDay": "day",
    "wmoCodes": [
      71,
      73,
      77,
      85
    ],
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"48\" height=\"48\" fill=\"none\" viewBox=\"3.55 -3.94 41.25 41.25\"><path fill=\"url(#nwi-sd-g0)\" d=\"M15.82 17.25c0-5.468 4.433-9.9 9.9-9.9s9.9 4.432 9.9 9.9v9.9h-19.8z\"/><g filter=\"url(#nwi-sd-f0)\"><circle cx=\"15.16\" cy=\"18.57\" r=\"8.58\" fill=\"url(#nwi-sd-g1)\"/></g><g filter=\"url(#nwi-sd-f1)\"><circle cx=\"35.62\" cy=\"20.55\" r=\"6.6\" fill=\"url(#nwi-sd-g2)\"/></g><path stroke=\"#fff\" stroke-linecap=\"round\" stroke-width=\"2.558\" d=\"m19.442 19.569-4.628 8.017m.001-8.016 4.626 8.015M12.5 23.578l9.255-.001\"/><path stroke=\"#fff\" stroke-linecap=\"round\" stroke-width=\"1.27\" d=\"m26.021 29.995-2.298 3.98m0-3.98 2.297 3.98m-3.446-1.99h4.595\"/><path stroke=\"#fff\" stroke-linecap=\"round\" stroke-width=\"2.1\" d=\"M32.29 22v7.6M29 23.9l6.58 3.8m-6.58 0 6.58-3.8\"/><defs><linearGradient id=\"nwi-sd-g0\" x1=\"20.572\" x2=\"30.472\" y1=\"9.33\" y2=\"26.16\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#C6DDFC\"/><stop offset=\"1\" stop-color=\"#89B0F2\"/></linearGradient><linearGradient id=\"nwi-sd-g1\" x1=\"15.82\" x2=\"15.82\" y1=\"10.65\" y2=\"27.15\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#C8DFFF\"/><stop offset=\"1\" stop-color=\"#95B9F3\"/></linearGradient><linearGradient id=\"nwi-sd-g2\" x1=\"36.128\" x2=\"36.128\" y1=\"14.458\" y2=\"27.15\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#BED9FF\"/><stop offset=\"1\" stop-color=\"#8EB3F2\"/></linearGradient><filter id=\"nwi-sd-f0\" width=\"17.16\" height=\"22.44\" x=\"6.58\" y=\"9.99\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feColorMatrix in=\"SourceAlpha\" result=\"hardAlpha\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\"/><feOffset dy=\"5.28\"/><feGaussianBlur stdDeviation=\"2.64\"/><feComposite in2=\"hardAlpha\" k2=\"-1\" k3=\"1\" operator=\"arithmetic\"/><feColorMatrix values=\"0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0\"/><feBlend in2=\"shape\"/></filter><filter id=\"nwi-sd-f1\" width=\"13.2\" height=\"18.48\" x=\"29.02\" y=\"13.95\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feColorMatrix in=\"SourceAlpha\" result=\"hardAlpha\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\"/><feOffset dy=\"5.28\"/><feGaussianBlur stdDeviation=\"2.64\"/><feComposite in2=\"hardAlpha\" k2=\"-1\" k3=\"1\" operator=\"arithmetic\"/><feColorMatrix values=\"0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0\"/><feBlend in2=\"shape\"/></filter></defs></svg>"
  },
  {
    "name": "snow-night",
    "label": "Snow Night",
    "category": "snow",
    "timeOfDay": "night",
    "wmoCodes": [
      71,
      73,
      77,
      85
    ],
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"48\" height=\"48\" fill=\"none\" viewBox=\"3.93 -3.94 41.25 41.25\"><path fill=\"url(#nwi-sn-g0)\" d=\"M15.82 17.25c0-5.468 4.433-9.9 9.9-9.9s9.9 4.432 9.9 9.9v9.9h-19.8z\"/><g filter=\"url(#nwi-sn-f0)\"><circle cx=\"15.16\" cy=\"18.57\" r=\"8.58\" fill=\"url(#nwi-sn-g1)\"/></g><g filter=\"url(#nwi-sn-f1)\"><circle cx=\"35.62\" cy=\"20.55\" r=\"6.6\" fill=\"url(#nwi-sn-g2)\"/></g><path stroke=\"#BAE6FD\" stroke-linecap=\"round\" stroke-width=\"2.558\" d=\"m19.442 19.569-4.628 8.017m.001-8.016 4.626 8.015M12.5 23.578l9.255-.001\"/><path stroke=\"#BAE6FD\" stroke-linecap=\"round\" stroke-width=\"1.27\" d=\"m26.021 29.995-2.298 3.98m0-3.98 2.297 3.98m-3.446-1.99h4.595\"/><path stroke=\"#BAE6FD\" stroke-linecap=\"round\" stroke-width=\"2.1\" d=\"M32.29 22v7.6M29 23.9l6.58 3.8m-6.58 0 6.58-3.8\"/><defs><linearGradient id=\"nwi-sn-g0\" x1=\"20.572\" x2=\"30.472\" y1=\"9.33\" y2=\"26.16\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#A6BBD9\"/><stop offset=\"1\" stop-color=\"#768DB4\"/></linearGradient><linearGradient id=\"nwi-sn-g1\" x1=\"15.82\" x2=\"15.82\" y1=\"10.65\" y2=\"27.15\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#A6BBD9\"/><stop offset=\"1\" stop-color=\"#91A7C9\"/></linearGradient><linearGradient id=\"nwi-sn-g2\" x1=\"36.128\" x2=\"36.128\" y1=\"14.458\" y2=\"27.15\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#A6BBD9\"/><stop offset=\"1\" stop-color=\"#768DB4\"/></linearGradient><filter id=\"nwi-sn-f0\" width=\"17.16\" height=\"22.44\" x=\"6.58\" y=\"9.99\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feColorMatrix in=\"SourceAlpha\" result=\"hardAlpha\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\"/><feOffset dy=\"5.28\"/><feGaussianBlur stdDeviation=\"2.64\"/><feComposite in2=\"hardAlpha\" k2=\"-1\" k3=\"1\" operator=\"arithmetic\"/><feColorMatrix values=\"0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0\"/><feBlend in2=\"shape\"/></filter><filter id=\"nwi-sn-f1\" width=\"13.2\" height=\"18.48\" x=\"29.02\" y=\"13.95\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feColorMatrix in=\"SourceAlpha\" result=\"hardAlpha\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\"/><feOffset dy=\"5.28\"/><feGaussianBlur stdDeviation=\"2.64\"/><feComposite in2=\"hardAlpha\" k2=\"-1\" k3=\"1\" operator=\"arithmetic\"/><feColorMatrix values=\"0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0\"/><feBlend in2=\"shape\"/></filter></defs></svg>"
  },
  {
    "name": "thunderstorm",
    "label": "Thunderstorm",
    "category": "storm",
    "timeOfDay": "neutral",
    "wmoCodes": [
      95,
      96,
      99
    ],
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"48\" height=\"48\" fill=\"none\" viewBox=\"3.75 1.56 41.25 41.25\"><path fill=\"url(#nwi-th-g0)\" d=\"M15.82 17.25c0-5.468 4.433-9.9 9.9-9.9s9.9 4.432 9.9 9.9v9.9h-19.8z\"/><g filter=\"url(#nwi-th-f0)\"><circle cx=\"15.16\" cy=\"18.57\" r=\"8.58\" fill=\"url(#nwi-th-g1)\"/></g><g filter=\"url(#nwi-th-f1)\"><circle cx=\"35.62\" cy=\"20.55\" r=\"6.6\" fill=\"url(#nwi-th-g2)\"/></g><path fill=\"url(#nwi-th-g3)\" d=\"M28.045 34c.468 2.418.624 3.978.117 5.226-.068.306-.204.594-.398.841-.193.248-.44.448-.721.588s-.59.215-.904.22-.625-.061-.91-.191c-.286-.131-.538-.324-.74-.565s-.346-.524-.423-.829-.087-.622-.026-.93.19-.598.378-.85c.858-1.17 2.184-2.34 3.627-3.51\"/><path fill=\"url(#nwi-th-g4)\" d=\"M15.045 26c.468 2.418.624 3.978.117 5.226-.068.306-.204.594-.398.841-.193.248-.44.448-.721.588s-.59.215-.904.22-.625-.061-.91-.191c-.286-.131-.538-.324-.74-.565s-.346-.524-.423-.829-.087-.622-.026-.93.19-.598.378-.85c.858-1.17 2.184-2.34 3.627-3.51\"/><path fill=\"url(#nwi-th-g5)\" d=\"M37.422 25c.627 3.165.836 5.207.157 6.841-.092.401-.273.778-.533 1.101-.259.324-.59.587-.967.77s-.791.281-1.212.288-.838-.079-1.22-.251c-.383-.171-.721-.424-.991-.739-.27-.316-.464-.686-.568-1.085s-.116-.814-.034-1.217c.081-.403.254-.784.506-1.113 1.15-1.532 2.928-3.063 4.862-4.595\"/><path fill=\"url(#nwi-th-g6)\" stroke=\"url(#nwi-th-g6)\" stroke-linejoin=\"round\" stroke-width=\"1.1\" d=\"M26 21h-5l-3 8h3.731l-1.716 8L28 26.689h-4.328z\"/><defs><linearGradient id=\"nwi-th-g0\" x1=\"20.572\" x2=\"30.472\" y1=\"9.33\" y2=\"26.16\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#A6BBD9\"/><stop offset=\"1\" stop-color=\"#768DB4\"/></linearGradient><linearGradient id=\"nwi-th-g1\" x1=\"15.82\" x2=\"15.82\" y1=\"10.65\" y2=\"27.15\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#A6BBD9\"/><stop offset=\"1\" stop-color=\"#91A7C9\"/></linearGradient><linearGradient id=\"nwi-th-g2\" x1=\"36.128\" x2=\"36.128\" y1=\"14.458\" y2=\"27.15\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#A6BBD9\"/><stop offset=\"1\" stop-color=\"#768DB4\"/></linearGradient><linearGradient id=\"nwi-th-g3\" x1=\"25.567\" x2=\"28.415\" y1=\"34\" y2=\"40.181\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#CFFAFE\"/><stop offset=\".52\" stop-color=\"#38BDF8\"/><stop offset=\"1\" stop-color=\"#0284C7\"/></linearGradient><linearGradient id=\"nwi-th-g4\" x1=\"12.567\" x2=\"15.415\" y1=\"26\" y2=\"32.181\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#CFFAFE\"/><stop offset=\".52\" stop-color=\"#38BDF8\"/><stop offset=\"1\" stop-color=\"#0284C7\"/></linearGradient><linearGradient id=\"nwi-th-g5\" x1=\"34.1\" x2=\"37.771\" y1=\"25\" y2=\"33.158\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#CFFAFE\"/><stop offset=\".52\" stop-color=\"#38BDF8\"/><stop offset=\"1\" stop-color=\"#0284C7\"/></linearGradient><linearGradient id=\"nwi-th-g6\" x1=\"21\" x2=\"29.427\" y1=\"21\" y2=\"34.167\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#FFF7AE\"/><stop offset=\".52\" stop-color=\"#FACC15\"/><stop offset=\"1\" stop-color=\"#F97316\"/></linearGradient><filter id=\"nwi-th-f0\" width=\"17.16\" height=\"22.44\" x=\"6.58\" y=\"9.99\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feColorMatrix in=\"SourceAlpha\" result=\"hardAlpha\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\"/><feOffset dy=\"5.28\"/><feGaussianBlur stdDeviation=\"2.64\"/><feComposite in2=\"hardAlpha\" k2=\"-1\" k3=\"1\" operator=\"arithmetic\"/><feColorMatrix values=\"0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0\"/><feBlend in2=\"shape\"/></filter><filter id=\"nwi-th-f1\" width=\"13.2\" height=\"18.48\" x=\"29.02\" y=\"13.95\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feColorMatrix in=\"SourceAlpha\" result=\"hardAlpha\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\"/><feOffset dy=\"5.28\"/><feGaussianBlur stdDeviation=\"2.64\"/><feComposite in2=\"hardAlpha\" k2=\"-1\" k3=\"1\" operator=\"arithmetic\"/><feColorMatrix values=\"0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0\"/><feBlend in2=\"shape\"/></filter></defs></svg>"
  }
];
const HERO_SVG = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"48\" height=\"48\" fill=\"none\" viewBox=\"5.4 0.42 40 40\"><path fill=\"url(#nwi-pcd-g0)\" d=\"M17.32 23.9c0-5.468 4.433-9.9 9.9-9.9s9.9 4.432 9.9 9.9v9.9h-19.8z\"/><g filter=\"url(#nwi-pcd-f0)\"><circle cx=\"36\" cy=\"26\" r=\"8\" fill=\"url(#nwi-pcd-g1)\"/></g><path fill=\"url(#nwi-pcd-g2)\" d=\"M17.205 27.64c5.743 0 10.4-4.656 10.4-10.4s-4.657-10.4-10.4-10.4-10.4 4.656-10.4 10.4 4.656 10.4 10.4 10.4\"/><g filter=\"url(#nwi-pcd-f1)\"><circle cx=\"16.5\" cy=\"27.5\" r=\"6.5\" fill=\"url(#nwi-pcd-g3)\"/></g><defs><linearGradient id=\"nwi-pcd-g0\" x1=\"22.072\" x2=\"31.972\" y1=\"15.98\" y2=\"32.81\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#C6DDFC\"/><stop offset=\"1\" stop-color=\"#89B0F2\"/></linearGradient><linearGradient id=\"nwi-pcd-g1\" x1=\"36.615\" x2=\"36.615\" y1=\"18.615\" y2=\"34\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#BED9FF\"/><stop offset=\"1\" stop-color=\"#8EB3F2\"/></linearGradient><linearGradient id=\"nwi-pcd-g2\" x1=\"10.549\" x2=\"24.277\" y1=\"9.336\" y2=\"25.144\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#FFF7C2\"/><stop offset=\".52\" stop-color=\"#FFD046\"/><stop offset=\"1\" stop-color=\"#FF8F24\"/></linearGradient><linearGradient id=\"nwi-pcd-g3\" x1=\"17\" x2=\"17\" y1=\"21.5\" y2=\"34\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#E3ECFA\"/><stop offset=\".56\" stop-color=\"#C8DFFF\"/><stop offset=\"1\" stop-color=\"#95B9F3\"/></linearGradient><filter id=\"nwi-pcd-f0\" width=\"16\" height=\"21.28\" x=\"28\" y=\"18\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feColorMatrix in=\"SourceAlpha\" result=\"hardAlpha\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\"/><feOffset dy=\"5.28\"/><feGaussianBlur stdDeviation=\"2.64\"/><feComposite in2=\"hardAlpha\" k2=\"-1\" k3=\"1\" operator=\"arithmetic\"/><feColorMatrix values=\"0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0\"/><feBlend in2=\"shape\"/></filter><filter id=\"nwi-pcd-f1\" width=\"13\" height=\"18.28\" x=\"10\" y=\"21\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feColorMatrix in=\"SourceAlpha\" result=\"hardAlpha\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\"/><feOffset dy=\"5.28\"/><feGaussianBlur stdDeviation=\"2.64\"/><feComposite in2=\"hardAlpha\" k2=\"-1\" k3=\"1\" operator=\"arithmetic\"/><feColorMatrix values=\"0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0\"/><feBlend in2=\"shape\"/></filter></defs></svg>";

await figma.loadFontAsync({ family: 'Inter', style: 'Regular' });
await figma.loadFontAsync({ family: 'Inter', style: 'Medium' });
await figma.loadFontAsync({ family: 'Inter', style: 'Semi Bold' });
await figma.loadFontAsync({ family: 'Inter', style: 'Bold' });

// 1. Variable Tokens (Dark Sky & Daylight modes)
const existingColls = await figma.variables.getLocalVariableCollectionsAsync();
let colorColl = existingColls.find(c => c.name === 'Neo Weather Tokens');
if (!colorColl) {
  colorColl = figma.variables.createVariableCollection('Neo Weather Tokens');
  colorColl.renameMode(colorColl.modes[0].modeId, 'Dark Sky');
  const lightModeId = colorColl.addMode('Daylight');

  const mkColor = (name, darkRgb, lightRgb, scopes, cssVar) => {
    const v = figma.variables.createVariable(name, colorColl, 'COLOR');
    v.setValueForMode(colorColl.modes[0].modeId, darkRgb);
    v.setValueForMode(lightModeId, lightRgb);
    v.scopes = scopes;
    v.setVariableCodeSyntax('WEB', `var(${cssVar})`);
    return v;
  };

  mkColor('color/bg/canvas', { r: 0.043, g: 0.098, b: 0.212 }, { r: 0.945, g: 0.969, b: 1.0 }, ['FRAME_FILL'], '--neo-bg-canvas');
  mkColor('color/bg/card', { r: 0.086, g: 0.169, b: 0.341 }, { r: 1.0, g: 1.0, b: 1.0 }, ['FRAME_FILL', 'SHAPE_FILL'], '--neo-bg-card');
  mkColor('color/text/primary', { r: 0.96, g: 0.98, b: 1.0 }, { r: 0.067, g: 0.129, b: 0.255 }, ['TEXT_FILL'], '--neo-text-primary');
  mkColor('color/text/secondary', { r: 0.72, g: 0.82, b: 0.96 }, { r: 0.32, g: 0.43, b: 0.60 }, ['TEXT_FILL'], '--neo-text-secondary');
  mkColor('color/border/subtle', { r: 0.20, g: 0.33, b: 0.56 }, { r: 0.82, g: 0.89, b: 0.98 }, ['STROKE_COLOR'], '--neo-border-subtle');
}

// 2. Pages Setup
const coverPage = figma.root.children[0];
coverPage.name = '🖼️ Cover';

let iconsPage = figma.root.children.find(p => p.name === '🌤️ Weather Icons (27)');
if (!iconsPage) {
  iconsPage = figma.createPage();
  iconsPage.name = '🌤️ Weather Icons (27)';
}

let docsPage = figma.root.children.find(p => p.name === '📖 Overview & API');
if (!docsPage) {
  docsPage = figma.createPage();
  docsPage.name = '📖 Overview & API';
}

// 3. Build Cover Page (1920x960)
await figma.setCurrentPageAsync(coverPage);
for (const n of [...coverPage.children]) n.remove();

const coverFrame = figma.createFrame();
coverFrame.name = 'Thumbnail / 1920x960';
coverFrame.resize(1920, 960);
coverFrame.x = 100;
coverFrame.y = 100;
coverFrame.clipsContent = true;
coverFrame.fills = [
  {
    type: 'GRADIENT_LINEAR',
    gradientTransform: [
      [0.32, 0.94, 0.0],
      [-0.94, 0.32, 0.82]
    ],
    gradientStops: [
      { position: 0, color: { r: 0.078, g: 0.271, b: 0.608, a: 1 } },
      { position: 0.35, color: { r: 0.137, g: 0.408, b: 0.800, a: 1 } },
      { position: 0.70, color: { r: 0.271, g: 0.576, b: 0.937, a: 1 } },
      { position: 1, color: { r: 0.518, g: 0.784, b: 1.000, a: 1 } }
    ]
  }
];

const glowOrb = figma.createEllipse();
glowOrb.name = 'Solar Bloom';
glowOrb.resize(760, 760);
glowOrb.x = (1920 - 760) / 2 - 40;
glowOrb.y = (960 - 760) / 2 - 30;
glowOrb.fills = [
  {
    type: 'GRADIENT_RADIAL',
    gradientTransform: [[0.5, 0, 0.25], [0, 0.5, 0.25]],
    gradientStops: [
      { position: 0, color: { r: 1, g: 0.90, b: 0.62, a: 0.32 } },
      { position: 0.55, color: { r: 0.62, g: 0.84, b: 1, a: 0.12 } },
      { position: 1, color: { r: 0.4, g: 0.75, b: 1, a: 0 } }
    ]
  }
];
coverFrame.appendChild(glowOrb);

const heroNode = figma.createNodeFromSvg(HERO_SVG);
heroNode.name = 'Weather Icon / Partly Cloudy Day';
heroNode.resize(440, 440);
heroNode.x = (1920 - 440) / 2;
heroNode.y = (960 - 440) / 2;
heroNode.effects = [
  {
    type: 'DROP_SHADOW',
    color: { r: 0.04, g: 0.12, b: 0.31, a: 0.32 },
    offset: { x: 0, y: 28 },
    radius: 56,
    spread: 0,
    visible: true,
    blendMode: 'NORMAL'
  }
];
coverFrame.appendChild(heroNode);

// 4. Build Weather Icons (27) Component Library Page
await figma.setCurrentPageAsync(iconsPage);
for (const n of [...iconsPage.children]) n.remove();

const showcase = figma.createFrame();
showcase.name = 'Neo Weather Icons — 27 Vector Components';
showcase.layoutMode = 'VERTICAL';
showcase.primaryAxisSizingMode = 'AUTO';
showcase.counterAxisSizingMode = 'AUTO';
showcase.paddingTop = 64;
showcase.paddingBottom = 64;
showcase.paddingLeft = 64;
showcase.paddingRight = 64;
showcase.itemSpacing = 40;
showcase.cornerRadius = 32;
showcase.x = 100;
showcase.y = 100;
showcase.fills = [{ type: 'SOLID', color: { r: 0.055, g: 0.118, b: 0.247 } }];

const header = figma.createFrame();
header.name = 'Header';
header.layoutMode = 'VERTICAL';
header.primaryAxisSizingMode = 'AUTO';
header.counterAxisSizingMode = 'AUTO';
header.itemSpacing = 8;
header.fills = [];

const hTitle = figma.createText();
hTitle.fontName = { family: 'Inter', style: 'Bold' };
hTitle.fontSize = 36;
hTitle.characters = 'Neo Weather Icons';
hTitle.fills = [{ type: 'SOLID', color: { r: 0.96, g: 0.98, b: 1 } }];
header.appendChild(hTitle);

const hSub = figma.createText();
hSub.fontName = { family: 'Inter', style: 'Regular' };
hSub.fontSize = 16;
hSub.characters = '27 optimized 48×48 atmospheric vector components · WMO 0–99 mapped · npm & Edge API ready';
hSub.fills = [{ type: 'SOLID', color: { r: 0.70, g: 0.81, b: 0.96 } }];
header.appendChild(hSub);
showcase.appendChild(header);

// Create 27 Main Components outside showcase + place Instances in 9x3 Bento Grid
const grid = figma.createFrame();
grid.name = 'Icon Bento Grid';
grid.layoutMode = 'VERTICAL';
grid.primaryAxisSizingMode = 'AUTO';
grid.counterAxisSizingMode = 'AUTO';
grid.itemSpacing = 16;
grid.fills = [];
showcase.appendChild(grid);

const compIds = [];
let currentRow = null;

for (let i = 0; i < ICONS.length; i++) {
  if (i % 9 === 0) {
    currentRow = figma.createFrame();
    currentRow.name = `Row ${Math.floor(i / 9) + 1}`;
    currentRow.layoutMode = 'HORIZONTAL';
    currentRow.primaryAxisSizingMode = 'AUTO';
    currentRow.counterAxisSizingMode = 'AUTO';
    currentRow.itemSpacing = 16;
    currentRow.fills = [];
    grid.appendChild(currentRow);
  }

  const item = ICONS[i];
  const comp = figma.createComponent();
  comp.name = `Weather Icon / ${item.name}`;
  comp.description = `${item.label} (${item.timeOfDay}) — WMO codes: ${item.wmoCodes.join(', ') || 'preset'}`;
  comp.resize(48, 48);
  comp.fills = [];
  comp.clipsContent = false;
  comp.x = 100 + (i % 9) * 80;
  comp.y = 900 + Math.floor(i / 9) * 80;

  const parsedSvg = figma.createNodeFromSvg(item.svg);
  parsedSvg.resize(48, 48);
  for (const child of [...parsedSvg.children]) {
    comp.appendChild(child);
  }
  parsedSvg.remove();
  compIds.push(comp.id);

  // Showcase card holding an Instance of the component
  const card = figma.createFrame();
  card.name = `Card / ${item.name}`;
  card.layoutMode = 'VERTICAL';
  card.primaryAxisSizingMode = 'FIXED';
  card.counterAxisSizingMode = 'FIXED';
  card.resize(140, 132);
  card.primaryAxisAlignItems = 'CENTER';
  card.counterAxisAlignItems = 'CENTER';
  card.paddingTop = 20;
  card.paddingBottom = 16;
  card.paddingLeft = 12;
  card.paddingRight = 12;
  card.itemSpacing = 14;
  card.cornerRadius = 20;
  card.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 }, opacity: 0.06 }];
  card.strokes = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 }, opacity: 0.12 }];
  card.strokeWeight = 1;

  const inst = comp.createInstance();
  card.appendChild(inst);

  const lbl = figma.createText();
  lbl.fontName = { family: 'Inter', style: 'Medium' };
  lbl.fontSize = 11;
  lbl.characters = item.name;
  lbl.textAlignHorizontal = 'CENTER';
  lbl.fills = [{ type: 'SOLID', color: { r: 0.86, g: 0.92, b: 1 } }];
  card.appendChild(lbl);

  currentRow.appendChild(card);
}

// 5. Build Overview & API Page
await figma.setCurrentPageAsync(docsPage);
for (const n of [...docsPage.children]) n.remove();

const docCard = figma.createFrame();
docCard.name = 'Overview & Developer Quickstart';
docCard.layoutMode = 'VERTICAL';
docCard.primaryAxisSizingMode = 'AUTO';
docCard.counterAxisSizingMode = 'FIXED';
docCard.resize(960, 100);
docCard.paddingTop = 56;
docCard.paddingBottom = 56;
docCard.paddingLeft = 56;
docCard.paddingRight = 56;
docCard.itemSpacing = 24;
docCard.cornerRadius = 28;
docCard.x = 100;
docCard.y = 100;
docCard.fills = [{ type: 'SOLID', color: { r: 0.055, g: 0.118, b: 0.247 } }];

const addDocText = (text, size, style, rgb) => {
  const t = figma.createText();
  t.fontName = { family: 'Inter', style };
  t.fontSize = size;
  t.characters = text;
  t.fills = [{ type: 'SOLID', color: rgb }];
  docCard.appendChild(t);
  t.resize(848, t.height);
  t.textAutoResize = 'HEIGHT';
  return t;
};

addDocText('Neo Weather Icons — Design & API Guide', 32, 'Bold', { r: 0.96, g: 0.98, b: 1 });
addDocText('27 atmospheric vector weather icons crafted for modern weather apps, widgets, and spatial interfaces. Every icon is SVGO-optimized, collision-safe (globally unique gradient & inner-shadow IDs), mapped to WMO 0–99 weather codes, and verified with SHA-384 Subresource Integrity.', 15, 'Regular', { r: 0.76, g: 0.85, b: 0.98 });
addDocText('1. Install via npm / Bun\nnpm install neo-weather-icons\nimport { getWeatherIconByWmo } from "neo-weather-icons";', 14, 'Medium', { r: 0.52, g: 0.80, b: 1 });
addDocText('2. Secure Edge API Endpoints\n• GET /v1/icons — Full JSON manifest with SHA-384 SRI hashes\n• GET /v1/icon/{name}.svg?size=48&prefix=wx — Validated SVG with CSP & immutable ETag\n• GET /v1/wmo/{code}.svg?isDay=1 — Direct Open-Meteo / WMO weather-code resolver\n• GET /v1/sprite.svg — 7.5 KB gzipped combined SVG symbol sprite', 14, 'Regular', { r: 0.86, g: 0.92, b: 1 });
addDocText('GitHub: https://github.com/nabhi-shah/neo-weather-icons · MIT License', 13, 'Medium', { r: 0.62, g: 0.74, b: 0.92 });

await figma.setCurrentPageAsync(coverPage);
return { success: true, componentCount: compIds.length };
