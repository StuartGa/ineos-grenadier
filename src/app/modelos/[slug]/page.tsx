import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Container } from "@/components/layout/Container";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { QuoteForm } from "@/components/ui/QuoteForm";
import { getModelBySlug, quoteModelOptions, vehicleModels } from "@/data/models";

type ModelPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return vehicleModels.map((model) => ({ slug: model.slug }));
}

export async function generateMetadata({ params }: ModelPageProps) {
  const { slug } = await params;
  const model = getModelBySlug(slug);

  if (!model) {
    return { title: "Modelo no encontrado" };
  }

  return {
    title: `${model.name} | INEOS Grenadier`,
    description: model.description,
  };
}

export default async function ModelPage({ params }: ModelPageProps) {
  const { slug } = await params;
  const model = getModelBySlug(slug);

  if (!model) {
    notFound();
  }

  return (
    <>
      <Navbar />
      <main className="bg-black text-white">
        <section className="border-b border-white/10 py-16 md:py-24">
          <Container className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
            <div>
              <Link
                href="/#modelos"
                className="mb-6 inline-flex items-center gap-2 text-xs font-bold uppercase text-on-surface-variant hover:text-white"
              >
                <Icon name="arrow_back" className="text-sm" />
                Volver a modelos
              </Link>
              <h1 className="mb-4 whitespace-pre-line text-4xl font-extrabold uppercase md:text-6xl">
                {model.title}
              </h1>
              <p className="mb-8 max-w-xl text-lg text-on-surface-variant">
                {model.description}
              </p>
              <ul className="mb-8 space-y-3">
                {model.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-center gap-3 text-sm"
                  >
                    <Icon
                      name="check_circle"
                      className="text-sm text-primary-container"
                    />
                    {highlight}
                  </li>
                ))}
              </ul>
              <Button href="#cotizar" showArrow>
                COTIZAR ESTE MODELO
              </Button>
            </div>

            <div className="relative aspect-[4/3] overflow-hidden rounded border border-white/10">
              <Image
                src={model.image}
                alt={model.name}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority
              />
            </div>
          </Container>
        </section>

        <section id="cotizar" className="scroll-mt-24 py-16 md:py-24">
          <Container className="max-w-xl">
            <QuoteForm
              title={`Cotiza tu ${model.name}`}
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
                  defaultValue: model.id,
                },
              ]}
            />
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
