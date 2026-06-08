import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { FeatureItem } from "@/components/ui/FeatureItem";
import { Icon } from "@/components/ui/Icon";
import { QuoteForm } from "@/components/ui/QuoteForm";
import { Container } from "@/components/layout/Container";
import { heroHighlights } from "@/data/capabilities";
import { quoteModelOptions } from "@/data/models";
import { images } from "@/data/images";

export function HeroSection() {
  return (
    <header className="relative flex min-h-[min(921px,100svh)] w-full items-center bg-black">
      <div className="absolute inset-0 z-0">
        <Image
          src={images.hero}
          alt="Hero Background"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/80" />
      </div>

      <Container className="relative z-10 grid grid-cols-1 items-center gap-6 py-20 md:grid-cols-12 md:gap-6 md:py-0">
        <div className="flex flex-col items-start md:col-span-7">
          <h1 className="mb-6 text-[2rem] font-extrabold uppercase leading-[1.1] text-white md:text-[5rem]">
            Legado en Movimiento
          </h1>
          <p className="mb-10 max-w-xl text-lg leading-relaxed text-on-surface-variant">
            Diseñado sin concesiones. Construido para durar generaciones. Para
            quienes lideran hoy y dejan huella mañana.
          </p>
          <Button href="#cotizar" showArrow className="w-full sm:w-auto">
            COTIZAR AHORA
          </Button>

          <div className="mt-16 grid w-full grid-cols-2 gap-6 md:grid-cols-3">
            {heroHighlights.map((item) => (
              <FeatureItem
                key={item.title}
                icon={item.icon}
                title={item.title}
                subtitle={item.subtitle}
                inverted
              />
            ))}
          </div>
        </div>

        <div id="cotizar" className="scroll-mt-24 md:col-span-4 md:col-start-9">
          <QuoteForm
            title="Cotiza tu Ineos Grenadier"
            endpoint="/api/quote"
            submitLabel="COTIZAR AHORA"
            fields={[
              {
                name: "fullName",
                label: "Nombre completo",
                placeholder: "Tu nombre",
              },
              {
                name: "company",
                label: "Empresa",
                placeholder: "Opcional",
              },
              {
                name: "email",
                label: "Correo electrónico",
                placeholder: "tu@email.com",
                type: "email",
              },
              {
                name: "phone",
                label: "Teléfono / WhatsApp",
                placeholder: "+52 123 456 7890",
                type: "tel",
              },
            ]}
            selects={[
              {
                name: "model",
                label: "Modelo de interés",
                placeholder: "Selecciona un modelo",
                options: quoteModelOptions,
              },
            ]}
          />
        </div>
      </Container>

      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center md:flex">
        <span className="mb-2 text-[10px] font-bold uppercase tracking-widest text-white">
          Desliza para descubrir
        </span>
        <Icon name="expand_more" className="animate-bounce text-white" />
      </div>
    </header>
  );
}
