import Link from "next/link";
import { productPath, type Product } from "@/data/catalog";
import { formatPrice } from "@/lib/seo";
import { ProductVisual } from "@/components/product-visual";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-paper transition-shadow hover:shadow-lg hover:shadow-ink/5">
      <ProductVisual product={product} className="transition-transform duration-500 group-hover:scale-[1.02]" />
      <div className="flex flex-1 flex-col gap-2 p-5">
        <p className="font-label text-[11px] tracking-[0.2em] text-stone uppercase">{product.code}</p>
        <h3 className="text-2xl">
          <Link href={productPath(product)} className="after:absolute after:inset-0">
            {product.name}
          </Link>
        </h3>
        <p className="text-sm leading-relaxed text-stone">{product.summary}</p>
        <p className="mt-auto pt-3 font-label text-sm font-medium tracking-wide">{formatPrice(product.price)}</p>
      </div>
    </article>
  );
}
