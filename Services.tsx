const services = [
  {
    title: "Asesoría 1:1 · 60 minutos",
    desc: "Llamada directa para resolver un problema concreto: un producto, un proveedor, una decisión de compra.",
  },
  {
    title: "Auditoría de producto o listado",
    desc: "Reviso un producto o listado específico y te digo si el margen y el riesgo tienen sentido antes de comprar.",
  },
  {
    title: "Auditoría de cuenta Amazon",
    desc: "Análisis completo de tu cuenta: salud, métricas, catálogo y dónde estás perdiendo margen sin darte cuenta.",
  },
  {
    title: "Mentoría de 4 semanas",
    desc: "Acompañamiento semanal para construir tu proceso de análisis, compra y envío desde cero.",
  },
  {
    title: "Programa completo Amazon Wholesale",
    desc: "El acompañamiento más completo: de la primera búsqueda de proveedor a tu operación funcionando con flujo de caja sano.",
  },
];

export default function Services() {
  return (
    <section id="servicios" className="hairline px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <p className="eyebrow mb-4">Servicios</p>
        <h2 className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
          Asesoría directa para cada etapa de tu operación.
        </h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div
              key={s.title}
              className="flex flex-col justify-between rounded-md border border-white/10 p-6"
            >
              <div>
                <h3 className="text-lg font-medium">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-soft">
                  {s.desc}
                </p>
              </div>
              <a
                href="#precios"
                className="mt-6 text-sm font-semibold text-gold hover:text-gold-light"
              >
                Ver precio →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
