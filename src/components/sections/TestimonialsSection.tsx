import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { testimonials } from "@/data/testimonials";

export function TestimonialsSection() {
  return (
    <section className="bg-neutral-100 py-24 md:py-[7.5rem]">
      <Container>
        <SectionHeader
          title="LÍDERES QUE CONFÍAN EN NOSOTROS"
          titleClassName="text-2xl md:text-3xl"
          className="mb-12"
        />

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {testimonials.map((item) => (
            <Card key={item.id} className="flex h-full flex-col p-8">
              <Icon
                name="format_quote"
                className="mb-4 text-4xl text-primary-container"
              />
              <p className="mb-6 flex-1 text-base italic text-neutral-700">
                &ldquo;{item.quote}&rdquo;
              </p>
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 overflow-hidden rounded-full bg-neutral-300">
                  <Image
                    src={item.avatar}
                    alt={item.name}
                    width={48}
                    height={48}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm font-bold">{item.name}</p>
                  <p className="text-xs text-neutral-500">{item.role}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          <div className="flex text-primary-container">
            {Array.from({ length: 4 }).map((_, index) => (
              <Icon key={index} name="star" className="text-lg" />
            ))}
            <Icon name="star_half" className="text-lg" />
          </div>
          <span className="text-sm font-bold">4.9/5</span>
          <span className="text-xs text-neutral-500">
            basado en más de 200 clientes satisfechos
          </span>
        </div>
      </Container>
    </section>
  );
}
