const quotes = [
  {
    quote:
      "Placeholder — testimonio pendiente. Reemplazar con la experiencia real de un cliente sobre la auditoría de cuenta.",
    name: "Nombre del cliente",
    role: "Vendedor Amazon FBA",
  },
  {
    quote:
      "Placeholder — testimonio pendiente. Reemplazar con la experiencia real de un cliente sobre la mentoría de 4 semanas.",
    name: "Nombre del cliente",
    role: "Vendedor Amazon FBA",
  },
  {
    quote:
      "Placeholder — testimonio pendiente. Reemplazar con la experiencia real de un cliente sobre la asesoría 1:1.",
    name: "Nombre del cliente",
    role: "Vendedor Amazon FBA",
  },
];

export default function Testimonials() {
  return (
    <section className="hairline px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <p className="eyebrow mb-4">Testimonios</p>
        <h2 className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
          Espacio reservado para clientes reales.
        </h2>
        <p className="mt-3 text-sm text-slate-soft">
          Estas tarjetas son marcadores de posición — se reemplazan por
          testimonios reales a medida que entren los primeros clientes.
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {quotes.map((q, i) => (
            <figure
              key={i}
              className="rounded-md border border-dashed border-white/15 p-6"
            >
              <blockquote className="text-sm leading-relaxed text-slate-soft">
                "{q.quote}"
              </blockquote>
              <figcaption className="mt-5 text-sm">
                <span className="font-medium">{q.name}</span>
                <span className="text-slate-soft"> · {q.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
