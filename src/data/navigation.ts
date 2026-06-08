export const mainNavLinks = [
  { label: "MODELOS", href: "#modelos" },
  { label: "CAPACIDADES", href: "#capacidades" },
  { label: "DISEÑO", href: "#" },
  { label: "ACCESORIOS", href: "#" },
  { label: "PROPIETARIOS", href: "#" },
  { label: "EMPRESA", href: "#" },
] as const;

export const footerLinks = {
  modelos: [
    { label: "Grenadier Estación Wagon", href: "#" },
    { label: "Grenadier Quartermaster", href: "#" },
    { label: "Grenadier Trialmaster", href: "#" },
    { label: "Grenadier Fieldmaster", href: "#" },
    { label: "Ver toda la gama", href: "#modelos", underline: true },
  ],
  capacidades: [
    { label: "Desempeño 4x4", href: "#capacidades" },
    { label: "Capacidad de carga", href: "#" },
    { label: "Remolque", href: "#" },
    { label: "Explora sin límites", href: "#" },
  ],
  servicios: [
    { label: "Accesorios", href: "#" },
    { label: "Mantenimiento", href: "#" },
    { label: "Garantía", href: "#" },
    { label: "Manual del propietario", href: "#" },
  ],
  compania: [
    { label: "Sobre INEOS", href: "#" },
    { label: "Noticias", href: "#" },
    { label: "Sostenibilidad", href: "#" },
    { label: "Únete al legado", href: "#" },
  ],
} as const;
