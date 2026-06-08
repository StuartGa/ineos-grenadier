"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Container } from "@/components/layout/Container";
import { mainNavLinks } from "@/data/navigation";
import { images } from "@/data/images";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-surface/90 backdrop-blur-md">
      <Container className="flex h-20 items-center justify-between">
        <Link href="/" className="shrink-0">
          <Image
            src={images.logo}
            alt="INEOS GRENADIER Logo"
            width={160}
            height={48}
            className="h-12 w-auto object-contain brightness-0 invert"
            priority
          />
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {mainNavLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-xs font-bold uppercase tracking-wide text-on-surface transition-colors hover:text-primary-fixed-dim"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden lg:block">
          <Button href="#cotizar" variant="secondary" size="sm">
            COTIZAR AHORA
          </Button>
        </div>

        <button
          type="button"
          className="text-on-surface lg:hidden"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((value) => !value)}
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
      </Container>

      {open ? (
        <div className="border-t border-white/10 bg-surface px-5 py-6 lg:hidden">
          <div className="mx-auto flex max-w-[90rem] flex-col gap-4">
            {mainNavLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm font-bold uppercase text-on-surface"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Button
              href="#cotizar"
              variant="secondary"
              size="sm"
              className="w-full"
              onClick={() => setOpen(false)}
            >
              COTIZAR AHORA
            </Button>
          </div>
        </div>
      ) : null}
    </nav>
  );
}
