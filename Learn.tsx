const items = [
  "Cómo analizar productos con Keepa antes de arriesgar tu capital.",
  "Cómo calcular tu landed cost real: fees, freight, prep y devoluciones.",
  "Cómo saber cuántas unidades comprar sin ahogar tu flujo de caja.",
  "Cómo detectar y evitar productos con riesgo de restricción o baja rotación.",
  "Cómo contactar distribuidores y negociar condiciones reales.",
  "Cómo entender Buy Box, FBA fees y márgenes de forma que puedas decidir con datos.",
  "Cómo preparar y enviar pallets a los centros de Amazon FBA.",
];

export default function Learn() {
  return (
    <section id="aprenderas" className="hairline px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="eyebrow mb-4">Qué aprenderás</p>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              El mismo proceso de decisión, de principio a fin.
            </h2>
          </div>
          <ol className="flex flex-col gap-0">
            {items.map((item, i) => (
              <li
                key={item}
                className="flex gap-5 border-b border-white/10 py-5 last:border-b-0"
              >
                <span className="font-mono text-sm text-gold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-slate-soft">{item}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
