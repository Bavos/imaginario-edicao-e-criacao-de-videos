import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";

loadMontserrat("normal", {
  weights: ["700", "800", "900"],
  subsets: ["latin", "latin-ext"],
});
loadInter("normal", {
  weights: ["500", "600", "700", "800"],
  subsets: ["latin", "latin-ext"],
});
