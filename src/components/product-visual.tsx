/* eslint-disable @next/next/no-img-element */
import type { Product } from "@/data/catalog";
import { asset } from "@/lib/asset";

/** Foto principal do produto. Sem foto cadastrada, mostra o monograma da marca. */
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

  const is3d = product.line === "3d";
  return (
    <div
      role="img"
      aria-label={`${product.name}: sem foto`}
      className={`relative flex aspect-square w-full flex-col items-center justify-center gap-4 overflow-hidden ${is3d ? "bg-sand" : "bg-linen"} ${className}`}
      style={{
        backgroundImage: `url(${asset(is3d ? "/brand/padrao-grade-3d.svg" : "/brand/padrao-coracoes.svg")})`,
        backgroundSize: "120px",
      }}
    >
      <img src={asset("/brand/izzaloh-monograma-compacto-preto.svg")} alt="" className="h-16 w-auto opacity-80" width={64} height={64} />
    </div>
  );
}
