import type { MetadataRoute } from "next";
import { asset } from "@/lib/asset";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "IZZALOH",
    short_name: "IZZALOH",
    description: "Lingerie de algodão e peças funcionais em impressão 3D.",
    start_url: asset("/"),
    display: "standalone",
    background_color: "#F7F3EE",
    theme_color: "#F7F3EE",
    icons: [{ src: asset("/brand/logo-quadrado.png"), sizes: "1024x1024", type: "image/png" }],
  };
}
