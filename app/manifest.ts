import type { MetadataRoute } from "next";
import { SITE_NAME } from "./_lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Yash3 Events & Exhibitions",
    short_name: SITE_NAME,
    description: "Event management and exhibitions in Visakhapatnam.",
    start_url: "/",
    display: "browser",
    background_color: "#ffffff",
    theme_color: "#8e3a78",
    icons: [
      { src: "/icon.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
