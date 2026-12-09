import {
  Inter,
  Poppins,
  Montserrat,
  Open_Sans,
  Lato,
  DM_Sans,
  Manrope,
  Nunito,
  Plus_Jakarta_Sans,
  Raleway,
  Playfair_Display,
  Merriweather,
  Lora,
  Cormorant_Garamond,
  Fraunces,
  Libre_Baskerville,
  EB_Garamond,
  JetBrains_Mono,
  Fira_Code,
} from "next/font/google";
import type { GoogleFontFamilies } from "@/lib/theme";

/*
 * The Google fonts the admin theme editor offers (THEME_FONTS in lib/theme.ts).
 * next/font downloads them at build time and serves them from this site, so
 * the browser never contacts Google and the CSP stays 'self'.
 *
 * Importing this module adds every font's @font-face rule to the stylesheet,
 * but a browser only downloads a font file once text on the page uses it — so
 * the fonts nobody picked cost a few hundred bytes of CSS each, not a request.
 * preload is off for the same reason: which font a page needs is only known
 * from the saved theme, at runtime.
 *
 * next/font requires each call, options included, to be written out as a
 * literal at module scope.
 */
const inter = Inter({ subsets: ["latin"], display: "swap", preload: false });
const poppins = Poppins({ subsets: ["latin"], display: "swap", preload: false, weight: ["400", "500", "600", "700"] });
const montserrat = Montserrat({ subsets: ["latin"], display: "swap", preload: false });
const openSans = Open_Sans({ subsets: ["latin"], display: "swap", preload: false });
const lato = Lato({ subsets: ["latin"], display: "swap", preload: false, weight: ["400", "700"] });
const dmSans = DM_Sans({ subsets: ["latin"], display: "swap", preload: false });
const manrope = Manrope({ subsets: ["latin"], display: "swap", preload: false });
const nunito = Nunito({ subsets: ["latin"], display: "swap", preload: false });
const plusJakartaSans = Plus_Jakarta_Sans({ subsets: ["latin"], display: "swap", preload: false });
const raleway = Raleway({ subsets: ["latin"], display: "swap", preload: false });
// The serif fonts carry the hero's italic highlight, so they ship a true italic.
const playfairDisplay = Playfair_Display({ subsets: ["latin"], display: "swap", preload: false, style: ["normal", "italic"] });
const merriweather = Merriweather({ subsets: ["latin"], display: "swap", preload: false, style: ["normal", "italic"] });
const lora = Lora({ subsets: ["latin"], display: "swap", preload: false, style: ["normal", "italic"] });
const cormorantGaramond = Cormorant_Garamond({ subsets: ["latin"], display: "swap", preload: false, style: ["normal", "italic"] });
const fraunces = Fraunces({ subsets: ["latin"], display: "swap", preload: false, style: ["normal", "italic"] });
const libreBaskerville = Libre_Baskerville({ subsets: ["latin"], display: "swap", preload: false, style: ["normal", "italic"] });
const ebGaramond = EB_Garamond({ subsets: ["latin"], display: "swap", preload: false, style: ["normal", "italic"] });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], display: "swap", preload: false });
const firaCode = Fira_Code({ subsets: ["latin"], display: "swap", preload: false });

/** next/font's generated font-family name for each Google font in the theme editor. */
export const googleFontFamilies: GoogleFontFamilies = {
  inter: inter.style.fontFamily,
  poppins: poppins.style.fontFamily,
  montserrat: montserrat.style.fontFamily,
  "open-sans": openSans.style.fontFamily,
  lato: lato.style.fontFamily,
  "dm-sans": dmSans.style.fontFamily,
  manrope: manrope.style.fontFamily,
  nunito: nunito.style.fontFamily,
  "plus-jakarta-sans": plusJakartaSans.style.fontFamily,
  raleway: raleway.style.fontFamily,
  "playfair-display": playfairDisplay.style.fontFamily,
  merriweather: merriweather.style.fontFamily,
  lora: lora.style.fontFamily,
  "cormorant-garamond": cormorantGaramond.style.fontFamily,
  fraunces: fraunces.style.fontFamily,
  "libre-baskerville": libreBaskerville.style.fontFamily,
  "eb-garamond": ebGaramond.style.fontFamily,
  "jetbrains-mono": jetbrainsMono.style.fontFamily,
  "fira-code": firaCode.style.fontFamily,
};
