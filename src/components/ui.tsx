import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ChevronRight, Info } from "lucide-react";

type Variant = "primary" | "outline" | "whatsapp" | "light";

const variants: Record<Variant, string> = {
  primary: "bg-ink text-paper hover:bg-rose-deep",
  outline: "border border-ink text-ink hover:bg-ink hover:text-paper",
  whatsapp: "bg-whatsapp text-paper hover:brightness-110",
  light: "bg-paper text-ink hover:bg-linen",
};

const buttonBase =
  "inline-flex min-h-12 items-center whitespace-nowrap justify-center gap-2 rounded-full px-6 font-label text-sm font-medium tracking-[0.12em] uppercase transition-colors";

export function ButtonLink({
  href,
  variant = "primary",
  external = false,
  className = "",
  children,
  ...rest
}: { href: string; variant?: Variant; external?: boolean } & Omit<ComponentProps<"a">, "href">) {
  const classes = `${buttonBase} ${variants[variant]} ${className}`;
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...rest}>
      {children}
    </Link>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  children,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  children?: ReactNode;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="mt-3 text-4xl md:text-5xl">{title}</h2>
      {children && <div className="mt-4 text-lg leading-relaxed text-stone">{children}</div>}
    </div>
  );
}

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-6xl px-5 ${className}`}>{children}</div>;
}

export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  return (
    <nav aria-label="Você está em" className="text-sm text-stone">
      <ol className="flex flex-wrap items-center gap-1">
        {items.map((item, index) => (
          <li key={item.path} className="flex items-center gap-1">
            {index > 0 && <ChevronRight className="size-3.5" aria-hidden="true" />}
            {index === items.length - 1 ? (
              <span aria-current="page" className="text-ink">
                {item.name}
              </span>
            ) : (
              <Link href={item.path} className="hover:text-ink hover:underline">
                {item.name}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Aviso visível de conteúdo provisório, que depende de confirmação da proprietária. */
export function DraftNotice({ children }: { children: ReactNode }) {
  return (
    <div role="note" className="flex gap-3 rounded-xl border border-[#F1D39B] bg-[#FFF7E6] p-4 text-sm leading-relaxed text-ink">
      <Info className="mt-0.5 size-5 shrink-0 text-[#8A5A00]" aria-hidden="true" />
      <div>{children}</div>
    </div>
  );
}
