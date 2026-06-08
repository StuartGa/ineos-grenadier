import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Icon } from "@/components/ui/Icon";
import { QuoteForm } from "@/components/ui/QuoteForm";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { leasingBenefits } from "@/data/capabilities";
import { images } from "@/data/images";

const companySizeOptions = [
  { value: "1-10", label: "1-10 empleados" },
  { value: "11-50", label: "11-50 empleados" },
  { value: "50+", label: "50+ empleados" },
];

export function LeasingSection() {
  return (
    <section className="relative bg-black py-24 md:py-[7.5rem]">
      <div className="absolute inset-0 z-0 h-full w-full md:w-2/3">
        <Image
          src={images.hero}
          alt="Leasing Grenadier"
          fill
          sizes="66vw"
          className="object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/30 md:to-transparent" />
      </div>

      <Container className="relative z-10 grid grid-cols-1 items-center gap-12 md:grid-cols-2">
        <div className="text-white">
          <SectionHeader
            eyebrow="LEASING EMPRESARIAL"
            title={"IMPULSA TU NEGOCIO\nCON INTELIGENCIA"}
            align="left"
            inverted
            titleClassName="whitespace-pre-line"
            className="mb-8"
          />
          <p className="mb-8 max-w-md text-base text-neutral-300">
            Soluciones de leasing flexibles diseñadas para empresarios y
            directivos que buscan rendimiento, beneficios fiscales y liquidez.
          </p>
          <ul className="mb-8 flex flex-col gap-3">
            {leasingBenefits.map((benefit) => (
              <li key={benefit} className="flex items-center gap-3 text-sm">
                <Icon
                  name="check_circle"
                  className="text-sm text-primary-container"
                />
                {benefit}
              </li>
            ))}
          </ul>
        </div>

        <QuoteForm
          title={"SOLICITA INFORMACIÓN\nSOBRE LEASING"}
          titleClassName="text-center"
          endpoint="/api/leasing"
          submitLabel="ENVIAR"
          className="rounded-sm bg-[#1a1a1a]"
          fields={[
            { name: "fullName", placeholder: "Nombre completo" },
            { name: "company", placeholder: "Empresa" },
            {
              name: "email",
              placeholder: "Correo electrónico",
              type: "email",
            },
            {
              name: "phone",
              placeholder: "Teléfono / WhatsApp",
              type: "tel",
            },
          ]}
          selects={[
            {
              name: "companySize",
              placeholder: "Tamaño de tu empresa",
              options: companySizeOptions,
            },
          ]}
        />
      </Container>
    </section>
  );
}
