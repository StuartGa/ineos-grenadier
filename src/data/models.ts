export type VehicleModel = {
  id: string;
  slug: string;
  name: string;
  title: string;
  description: string;
  image: string;
  highlights: string[];
};

export const vehicleModels: VehicleModel[] = [
  {
    id: "wagon",
    slug: "grenadier-estacion-wagon",
    name: "GRENADIER ESTACIÓN WAGON",
    title: "GRENADIER\nESTACIÓN WAGON",
    description:
      "El equilibrio perfecto entre trabajo duro y confort premium.",
    image: "/images/wagon.jpg",
    highlights: [
      "5 plazas con espacio versátil",
      "Tracción 4x4 permanente",
      "Ideal para uso diario y aventura",
    ],
  },
  {
    id: "quartermaster",
    slug: "grenadier-quartermaster",
    name: "GRENADIER QUARTERMASTER",
    title: "GRENADIER\nQUARTERMASTER",
    description: "Capacidad de carga extrema. Hecho para el trabajo real.",
    image: "/images/quartermaster.jpg",
    highlights: [
      "Configuración pickup utilitaria",
      "Alta capacidad de carga",
      "Diseñado para operaciones exigentes",
    ],
  },
  {
    id: "trialmaster",
    slug: "grenadier-trialmaster",
    name: "GRENADIER TRIALMASTER",
    title: "GRENADIER\nTRIALMASTER",
    description:
      "La base perfecta para configuraciones especializadas y flotas.",
    image: "/images/trialmaster.jpg",
    highlights: [
      "Plataforma modular para flotas",
      "Robustez probada en campo",
      "Personalización para operaciones especiales",
    ],
  },
  {
    id: "fieldmaster",
    slug: "grenadier-fieldmaster",
    name: "GRENADIER FIELDMASTER",
    title: "GRENADIER\nFIELDMASTER",
    description: "Versatilidad y espacio para cada misión.",
    image: "/images/fieldmaster.jpg",
    highlights: [
      "Máximo espacio interior",
      "Enfoque en versatilidad operativa",
      "Preparado para equipamiento especializado",
    ],
  },
];

const modelLabels: Record<string, string> = {
  wagon: "Grenadier Estación Wagon",
  quartermaster: "Grenadier Quartermaster",
  trialmaster: "Grenadier Trialmaster",
  fieldmaster: "Grenadier Fieldmaster",
};

export const quoteModelOptions = vehicleModels.map((model) => ({
  value: model.id,
  label: modelLabels[model.id] ?? model.name,
}));

export function getModelBySlug(slug: string) {
  return vehicleModels.find((model) => model.slug === slug);
}
