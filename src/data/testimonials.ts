export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  role: string;
  avatar: string;
};

export const testimonials: Testimonial[] = [
  {
    id: "carlos",
    quote:
      "Necesitábamos vehículos que resistieran condiciones extremas y no nos fallaran. Grenadier ha superado todas nuestras expectativas.",
    name: "Carlos M.",
    role: "Director de Operaciones, Empresa Minera",
    avatar: "/images/avatar-carlos.jpg",
  },
  {
    id: "alejandro",
    quote:
      "En la ciudad o en campo, Grenadier ofrece el mismo nivel de desempeño y presencia. Es un vehículo que habla el idioma de los que lideramos.",
    name: "Alejandro G.",
    role: "CEO, Grupo Inmobiliario",
    avatar: "/images/avatar-alejandro.jpg",
  },
  {
    id: "mauricio",
    quote:
      "La robustez, la capacidad de carga y el respaldo de la marca nos dan la tranquilidad de seguir creciendo sin límites.",
    name: "Mauricio R.",
    role: "Director General, Empresa de Construcción",
    avatar: "/images/avatar-mauricio.jpg",
  },
];
