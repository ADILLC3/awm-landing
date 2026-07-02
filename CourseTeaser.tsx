const modules = [
  "Introducción al modelo Wholesale",
  "Herramientas necesarias",
  "Cómo analizar productos",
  "Cómo calcular costos reales",
  "Cómo contactar proveedores",
  "Cómo comprar inventario sin destruir tu flujo de caja",
  "Cómo enviar a Amazon FBA",
  "Cómo manejar repricing y Buy Box",
  "Errores comunes",
  "Plan de acción de 30 días",
];

export default function CourseTeaser() {
  return (
    <section id="curso" className="bg-forest px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <p className="eyebrow mb-4">Próximamente</p>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Amazon Wholesale desde Cero
            </h2>
            <p className="mt-5 leading-relaxed text-paper/70">
              El curso grabado que resume mi proceso completo, módulo por
              módulo, para que puedas avanzar a tu ritmo entre asesorías. Con
              acceso a plantillas reales de análisis y seguimiento de
              progreso.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#agendar" className="btn-primary">
                Avisarme cuando abra
              </a>
              <a href="#faq" className="btn-secondary">
                Preguntas frecuentes
              </a>
            </div>
          </div>
          <div className="rounded-md border border-white/10 bg-ink/40 p-6 sm:p-8">
            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-gold">
              10 módulos
            </p>
            <ol className="grid gap-3 sm:grid-cols-2">
              {modules.map((m, i) => (
                <li key={m} className="flex gap-3 text-sm text-paper/80">
                  <span className="font-mono text-gold/80">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {m}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
