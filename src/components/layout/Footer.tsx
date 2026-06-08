import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Icon } from "@/components/ui/Icon";
import { footerLinks } from "@/data/navigation";
import { images } from "@/data/images";

const columns = [
  { title: "MODELOS", links: footerLinks.modelos },
  { title: "CAPACIDADES", links: footerLinks.capacidades },
  { title: "SERVICIOS", links: footerLinks.servicios },
  { title: "COMPAÑÍA", links: footerLinks.compania },
] as const;

export function Footer() {
  return (
    <>
      <div className="border-y border-white/10 bg-black py-6">
        <Container className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="flex items-center gap-3 text-white">
            <Icon name="support_agent" className="text-2xl" />
            <div>
              <h4 className="text-sm font-bold uppercase">¿TIENES DUDAS?</h4>
              <p className="text-xs text-neutral-400">HABLEMOS.</p>
            </div>
          </div>
          <p className="text-center text-xs text-neutral-400 md:text-left">
            Nuestro equipo está listo para asesorarte personalmente.
          </p>
          <button
            type="button"
            className="inline-flex items-center gap-2 border border-white/30 px-6 py-2 text-xs font-bold uppercase text-white transition-colors hover:bg-white hover:text-black"
          >
            CONTACTAR A UN ASESOR
            <Icon name="arrow_forward" className="text-sm" />
          </button>
        </Container>
      </div>

      <footer className="bg-black py-24 text-on-surface md:py-[7.5rem]">
        <Container className="grid grid-cols-1 gap-8 md:grid-cols-6">
          <div className="md:col-span-2">
            <Image
              src={images.logo}
              alt="INEOS GRENADIER Logo"
              width={140}
              height={40}
              className="mb-4 h-10 w-auto object-contain brightness-0 invert"
            />
            <p className="max-w-xs text-xs text-on-surface-variant">
              Construido sin concesiones.
              <br />
              Diseñado para durar.
              <br />
              Legado en movimiento.
            </p>
          </div>

          {columns.map((column) => (
            <div key={column.title} className="flex flex-col gap-3">
              <h4 className="mb-2 text-[10px] font-bold uppercase text-white">
                {column.title}
              </h4>
              {column.links.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`text-xs text-on-surface-variant transition-colors hover:text-white ${
                    "underline" in link && link.underline ? "underline" : ""
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          ))}
        </Container>
      </footer>
    </>
  );
}
