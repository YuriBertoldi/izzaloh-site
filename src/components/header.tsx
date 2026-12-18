"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navigation } from "@/data/site";
import { asset } from "@/lib/asset";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">
        <div className="h-1 bg-brand-gradient" aria-hidden="true" />
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:h-20">
          <Link href="/" className="shrink-0" aria-label="IZZALOH, página inicial" onClick={() => setOpen(false)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset("/brand/izzaloh-horizontal-preto.svg")} alt="IZZALOH" className="h-9 w-auto md:h-11" width={240} height={56} />
          </Link>

          <nav aria-label="Principal" className="hidden md:block">
            <ul className="flex items-center gap-8 font-label text-sm tracking-[0.18em] uppercase">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className="border-b border-transparent py-1 text-stone transition-colors hover:text-ink aria-[current=page]:border-rose-deep aria-[current=page]:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <button
            type="button"
            className="-mr-2 inline-flex size-11 items-center justify-center rounded-md md:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </header>

      {/* Fora do <header>: o backdrop-blur criaria um novo contexto para elementos fixed. */}
      {open && (
        <nav id="menu-mobile" aria-label="Principal" className="fixed inset-x-0 top-[69px] bottom-0 z-30 overflow-y-auto bg-paper md:hidden">
          <ul className="flex flex-col px-5 py-6">
            {navigation.map((item) => (
              <li key={item.href} className="border-b border-line">
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="block py-4 font-display text-2xl aria-[current=page]:text-rose-deep"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </>
  );
}
