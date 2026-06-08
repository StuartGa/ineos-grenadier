import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { LinkButton } from "@/components/ui/LinkButton";
import { MapPin } from "@/components/ui/MapPin";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { dealerships, mapPins } from "@/data/locations";
import { images } from "@/data/images";

export function LocationsSection() {
  return (
    <section className="bg-neutral-100 py-24 text-black md:py-[7.5rem]">
      <Container className="text-center">
        <SectionHeader
          title="ENCUÉNTRANOS EN MÉXICO"
          className="mb-16"
        />

        <div className="relative mx-auto mb-20 aspect-[16/9] w-full max-w-4xl overflow-hidden rounded-xl border border-white/5 bg-[#0a0a0a]">
          <Image
            src={images.mexicoMap}
            alt="Mexico Topographic Map Dark"
            fill
            sizes="(max-width: 896px) 100vw, 896px"
            className="object-cover opacity-60 grayscale select-none"
          />
          <div className="pointer-events-none absolute inset-0 bg-black/40" />
          {mapPins.map((pin) => (
            <MapPin
              key={pin.id}
              label={pin.label}
              top={pin.top}
              left={pin.left}
            />
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 text-left md:grid-cols-2 xl:grid-cols-4">
          {dealerships.map((location) => (
            <Card key={location.id} className="overflow-hidden">
              <Image
                src={location.image}
                alt={location.name}
                width={400}
                height={128}
                className="h-32 w-full object-cover"
              />
              <div className="p-6">
                <p className="mb-1 text-sm font-bold uppercase">
                  {location.city}
                </p>
                <h3 className="mb-3 text-lg font-bold">{location.name}</h3>
                <p className="mb-2 text-xs text-neutral-600">
                  {location.address.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </p>
                <p className="mb-4 flex items-center gap-1 text-xs font-bold text-neutral-800">
                  <Icon name="call" className="text-sm" />
                  {location.phone}
                </p>
                <LinkButton
                  href="#"
                  variant="outline-dark"
                  showArrow
                  className="border-0 px-0 py-0 text-xs hover:bg-transparent hover:text-primary-container"
                >
                  CÓMO LLEGAR
                </LinkButton>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
