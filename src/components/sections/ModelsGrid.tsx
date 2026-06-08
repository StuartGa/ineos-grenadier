import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { LinkButton } from "@/components/ui/LinkButton";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { vehicleModels } from "@/data/models";

export function ModelsGrid() {
  return (
    <section id="modelos" className="bg-white py-24 text-black md:py-[7.5rem]">
      <Container>
        <SectionHeader
          eyebrow="CONOCE LA FAMILIA"
          title="ELIGE TU PRÓXIMA AVENTURA"
          className="mb-16"
        />

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-4">
          {vehicleModels.map((model) => (
            <article
              key={model.id}
              className="flex h-full flex-col items-center text-center"
            >
              <Image
                src={model.image}
                alt={model.name}
                width={320}
                height={240}
                className="mb-6 h-auto w-full object-cover"
              />
              <h3 className="mb-3 whitespace-pre-line text-xl font-bold uppercase">
                {model.title}
              </h3>
              <p className="mb-6 flex-1 text-sm text-neutral-600">
                {model.description}
              </p>
              <LinkButton
                href={`/modelos/${model.slug}`}
                showArrow
              >
                VER DETALLES
              </LinkButton>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <LinkButton href="#modelos" variant="outline-red" showArrow>
            VER TODA LA GAMA
          </LinkButton>
        </div>
      </Container>
    </section>
  );
}
