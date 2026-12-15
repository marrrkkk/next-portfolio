import type { MetadataRoute } from "next";
import { person } from "@/lib/data/person";
import { themeColors } from "@/lib/theme/colors";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: person.name,
    short_name: "mark alvarez",
    description: person.description,
    start_url: "/",
    display: "standalone",
    background_color: themeColors.dark,
    theme_color: themeColors.dark,
    icons: [
      { src: "/favicon.ico", sizes: "any", type: "image/x-icon" },
      { src: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
