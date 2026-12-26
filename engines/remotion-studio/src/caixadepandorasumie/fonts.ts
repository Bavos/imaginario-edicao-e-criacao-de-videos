import { loadFont as loadShipporiMincho } from "@remotion/google-fonts/ShipporiMincho";
import { loadFont as loadNotoSerif } from "@remotion/google-fonts/NotoSerif";

loadShipporiMincho("normal", { weights: ["700", "800"], subsets: ["latin"] });
loadNotoSerif("normal", { weights: ["500", "700"], subsets: ["latin", "latin-ext"] });
