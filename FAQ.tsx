const faqs = [
  {
    q: "¿Necesito experiencia previa en Amazon para empezar?",
    a: "No. Trabajamos desde el nivel en el que estés. Si ya vendes, ajustamos la asesoría a mejorar tu operación actual; si empiezas de cero, construimos el proceso completo contigo.",
  },
  {
    q: "¿Garantizas resultados o ganancias específicas?",
    a: "No. Nadie serio puede garantizar ganancias en un negocio real. Lo que sí te doy es el mismo proceso de análisis y decisión que uso en mi propia operación, para que reduzcas el riesgo al comprar inventario.",
  },
  {
    q: "¿Cuánto capital necesito para empezar en Wholesale?",
    a: "Depende del producto y del proveedor. En la consulta inicial revisamos tu situación y te doy un rango realista según tu mercado y objetivos.",
  },
  {
    q: "¿Cómo se agenda la asesoría?",
    a: "Eliges un paquete, agendas tu llamada en el calendario y completas el pago. Recibes confirmación y los detalles de acceso por correo.",
  },
  {
    q: "¿El curso 'Amazon Wholesale desde Cero' ya está disponible?",
    a: "Está en preparación. Puedes dejar tu correo para que te avisemos apenas abra el acceso, con condiciones especiales para los primeros estudiantes.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="hairline px-6 py-20">
      <div className="mx-auto max-w-3xl">
        <p className="eyebrow mb-4">Preguntas frecuentes</p>
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Antes de que preguntes.
        </h2>
        <div className="mt-10 divide-y divide-white/10">
          {faqs.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between text-left font-medium">
                {f.q}
                <span className="ml-4 shrink-0 text-gold transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-slate-soft">
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
