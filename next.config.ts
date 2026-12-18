import type { NextConfig } from "next";

// Site 100% estático (GitHub Pages). Sem servidor: sem checkout, sem API.
// NEXT_PUBLIC_BASE_PATH só é usado enquanto o site estiver em usuario.github.io/izzaloh-site;
// com domínio próprio fica vazio.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
