const tools = [
  { name: "Keepa", use: "Historial de precios y ranking para validar demanda real." },
  { name: "SellerAmp", use: "Análisis rápido de rentabilidad y restricciones antes de comprar." },
  { name: "InventoryLab", use: "Gestión de inventario, prep y contabilidad de envíos." },
  { name: "Seller Snap", use: "Repricing automatizado para proteger margen en la Buy Box." },
  { name: "Sellerboard", use: "P&L real por SKU: fees, devoluciones y ganancia neta." },
];

export default function Authority() {
  return (
    <section className="hairline px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="eyebrow mb-4">Quién te enseña esto</p>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              No enseño teoría. Enseño lo que opero.
            </h2>
            <p className="mt-5 leading-relaxed text-slate-soft">
              Llevo años comprando inventario mayorista, negociando con
              distribuidores y enviando pallets a los centros de Amazon FBA.
              Cada número que uso en mis análisis —landed cost, placement
              fee, freight, devoluciones, margen neto— sale de cuentas reales
              de mi propio negocio, no de una hoja de cálculo hipotética.
            </p>
            <p className="mt-4 leading-relaxed text-slate-soft">
              Mi trabajo en esta mentoría es simple: mostrarte el mismo
              proceso de decisión que uso yo antes de comprar una unidad, para
              que tú puedas replicarlo con tu propio capital y tu propio
              criterio.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {tools.map((t) => (
              <div
                key={t.name}
                className="rounded-md border border-white/10 bg-ink-800/40 p-5"
              >
                <p className="font-mono text-sm font-semibold text-gold">
                  {t.name}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-soft">
                  {t.use}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
