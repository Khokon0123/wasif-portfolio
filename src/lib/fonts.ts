import { Playfair_Display, DM_Sans, JetBrains_Mono } from "next/font/google";

// Playfair Display — display/serif, headlines only
// Not a variable font: explicit weights required
export const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

// DM Sans — body/UI, all running text
// Variable font: full 100–900 range from one file, no weight array needed
export const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

// JetBrains Mono — code blocks, labels, eyebrow text
// Not a variable font: explicit weights required
export const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
  weight: ["400", "500"],
});
