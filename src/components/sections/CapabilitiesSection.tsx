import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Icon } from "@/components/ui/Icon";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { capabilities } from "@/data/capabilities";
import { images } from "@/data/images";

export function CapabilitiesSection() {
  return (
    <section
      id="capacidades"
      className="relative flex min-h-[600px] items-center justify-center bg-black py-24 md:py-[7.5rem]"
    >
      <div className="absolute inset-0 z-0">
        <Image
          src={images.offroad}
          alt="Grenadier Offroad"
          fill
          sizes="100vw"
          className="object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black" />
      </div>

      <Container className="relative z-10">
        <SectionHeader
          title={"NACIDO PARA CUALQUIER TERRENO.\nHECHO PARA TU MUNDO."}
          inverted
          titleClassName="whitespace-pre-line"
          className="mb-16"
        />

        <div className="grid grid-cols-2 gap-8 md:grid-cols-5">
          {capabilities.map((item) => (
            <div
              key={item.title}
              className={`flex flex-col items-center text-center ${
                "wideOnMobile" in item && item.wideOnMobile
                  ? "col-span-2 md:col-span-1"
                  : ""
              }`}
            >
              <Icon name={item.icon} className="mb-4 text-4xl text-white" />
              <h3 className="mb-2 text-sm font-bold uppercase text-white">
                {item.title}
              </h3>
              <p className="text-xs text-on-surface-variant">{item.subtitle}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
