import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "BornUp — від ідеї до живого сайту",
    short_name: "BornUp",
    lang: "uk",
    start_url: "/",
    display: "standalone",
    background_color: "#f3efe9",
    theme_color: "#141a14",
    icons: [
      { src: "/icon.svg", type: "image/svg+xml", sizes: "any" },
      { src: "/apple-icon.png", type: "image/png", sizes: "180x180" },
      { src: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
  };
}
