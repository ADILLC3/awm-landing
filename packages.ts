export type PackageId =
  | "consulta-inicial"
  | "auditoria-producto"
  | "auditoria-cuenta"
  | "mentoria-4-semanas"
  | "acompanamiento-premium";

export interface Package {
  id: PackageId;
  name: string;
  priceCents: number; // USD, in cents — source of truth for Stripe
  unit: string;
  desc: string;
  featured: boolean;
}

export const packages: Package[] = [
  {
    id: "consulta-inicial",
    name: "Consulta inicial",
    priceCents: 14900,
    unit: "sesión de 60 min",
    desc: "Para resolver una duda puntual o evaluar si el modelo Wholesale es para ti.",
    featured: false,
  },
  {
    id: "auditoria-producto",
    name: "Auditoría de producto",
    priceCents: 24900,
    unit: "por producto o listado",
    desc: "Análisis de margen, riesgo y viabilidad de un producto antes de comprar inventario.",
    featured: false,
  },
  {
    id: "auditoria-cuenta",
    name: "Auditoría de cuenta",
    priceCents: 49900,
    unit: "auditoría completa",
    desc: "Revisión integral de tu cuenta de Amazon: salud, catálogo y oportunidades de margen.",
    featured: false,
  },
  {
    id: "mentoria-4-semanas",
    name: "Mentoría 4 semanas",
    priceCents: 150000,
    unit: "acompañamiento mensual",
    desc: "Sesiones semanales para construir tu proceso completo de análisis y compra.",
    featured: true,
  },
  {
    id: "acompanamiento-premium",
    name: "Acompañamiento premium",
    priceCents: 300000,
    unit: "8 semanas",
    desc: "El nivel más alto de acompañamiento: contacto directo conmigo durante toda tu primera operación.",
    featured: false,
  },
];

export function getPackage(id: string): Package | undefined {
  return packages.find((p) => p.id === id);
}

export function formatUSD(cents: number): string {
  return (cents / 100).toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
}
