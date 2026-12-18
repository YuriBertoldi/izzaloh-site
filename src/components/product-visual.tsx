/* eslint-disable @next/next/no-img-element */
import type { Product } from "@/data/catalog";
import { asset } from "@/lib/asset";

/**
 * Foto do produto ou, enquanto não houver foto autorizada, um marcador neutro na identidade da linha.
 * O marcador deixa claro que a foto está em produção (não finge ser o produto).
 */
export function ProductVisual({ product, priority = false, className = "" }: { product: Product; priority?: boolean; className?: string }) {
  const image = product.images[0];
  if (image) {
    return (
      <img
        src={asset(image.src)}
        alt={image.alt}
        width={1200}
        height={1200}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className={`aspect-square w-full object-cover ${className}`}
      />
    );
  }

  const isHome = product.line === "home";
  return (
    <div
      role="img"
      aria-label={`${product.name}: foto em produção`}
      className={`relative flex aspect-square w-full flex-col items-center justify-center gap-4 overflow-hidden ${isHome ? "bg-sand" : "bg-linen"} ${className}`}
      style={{
        backgroundImage: `url(${asset(isHome ? "/brand/padrao-grade-home.svg" : "/brand/padrao-coracoes.svg")})`,
        backgroundSize: "120px",
      }}
    >
      <img src={asset("/brand/izzaloh-monograma-compacto-preto.svg")} alt="" className="h-16 w-auto opacity-80" width={64} height={64} />
      <span className="rounded-full bg-paper/90 px-3 py-1 font-label text-[11px] tracking-[0.2em] text-stone uppercase">Foto em produção</span>
    </div>
  );
}
