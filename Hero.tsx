export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-6 pt-16 pb-24 sm:pt-20">
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <p className="eyebrow mb-5">Amazon FBA Wholesale · Asesoría privada</p>
          <h1 className="text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.4rem]">
            Vende en Amazon con números reales,
            <span className="italic text-gold"> no con promesas.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-soft">
            Soy Daniel. Ayudo a vendedores a entender el modelo Wholesale con
            proveedores reales, landed cost real y márgenes calculados antes
            de comprar una sola unidad. Nada de humo. Nada de dinero rápido.
            Solo el proceso que uso yo mismo, explicado paso a paso.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a href="#agendar" className="btn-primary">
              Agendar asesoría
            </a>
            <a href="#servicios" className="btn-secondary">
              Ver programas
            </a>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-2 text-xs text-slate-soft">
            <span>Keepa</span>
            <span>SellerAmp</span>
            <span>InventoryLab</span>
            <span>Seller Snap</span>
            <span>Sellerboard</span>
          </div>
        </div>

        {/* Signature element: a real landed-cost ledger, like a receipt */}
        <div className="ledger px-6 py-6 sm:px-8 sm:py-8">
          <div className="mb-4 flex items-baseline justify-between border-b border-ink/10 pb-3">
            <span className="text-[11px] uppercase tracking-[0.18em] text-ink/50">
              Landed Cost — Unidad
            </span>
            <span className="text-[11px] text-ink/40">SKU real</span>
          </div>
          <div className="ledger-row">
            <span className="text-ink/60">Costo mayorista</span>
            <span>$14.20</span>
          </div>
          <div className="ledger-row">
            <span className="text-ink/60">Inbound shipping</span>
            <span>$1.35</span>
          </div>
          <div className="ledger-row">
            <span className="text-ink/60">Prep + etiquetado</span>
            <span>$0.55</span>
          </div>
          <div className="ledger-row">
            <span className="text-ink/60">FBA fulfillment fee</span>
            <span>$5.10</span>
          </div>
          <div className="ledger-row">
            <span className="text-ink/60">Referral fee (15%)</span>
            <span>$4.49</span>
          </div>
          <div className="ledger-row">
            <span className="text-ink/60">Precio de venta</span>
            <span>$29.94</span>
          </div>
          <div className="mt-2 flex items-baseline justify-between pt-3">
            <span className="text-sm font-semibold text-ink">Margen neto</span>
            <span className="text-sm font-semibold text-gold">$4.25 · 14.2%</span>
          </div>
          <p className="mt-5 border-t border-ink/10 pt-4 text-[11px] leading-relaxed text-ink/45">
            Así se analiza un producto antes de comprar inventario. Esto es lo
            que aprenderás a hacer tú mismo.
          </p>
        </div>
      </div>
    </section>
  );
}
