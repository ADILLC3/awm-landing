"use client";

import { useState } from "react";
import { packages, formatUSD, type PackageId } from "@/content/packages";

export default function Pricing() {
  const [loadingId, setLoadingId] = useState<PackageId | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleReservar(packageId: PackageId) {
    setError(null);
    setLoadingId(packageId);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ packageId }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) {
        throw new Error(data.error ?? "No se pudo iniciar el pago.");
      }
      window.location.href = data.url;
    } catch (e) {
      setError(
        e instanceof Error ? e.message : "No se pudo iniciar el pago."
      );
      setLoadingId(null);
    }
  }

  return (
    <section id="precios" className="hairline px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <p className="eyebrow mb-4">Inversión</p>
        <h2 className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
          Precios claros. Sin letra pequeña.
        </h2>
        <p className="mt-4 max-w-2xl text-slate-soft">
          Cada paquete resuelve un problema distinto. Si no sabes cuál elegir,
          empieza con la consulta inicial y lo definimos juntos. El pago
          reserva tu lugar; después coordinamos el horario de la llamada.
        </p>

        {error && (
          <p className="mt-6 rounded-sm border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-300">
            {error}
          </p>
        )}

        <div className="mt-12 grid gap-5 lg:grid-cols-5">
          {packages.map((p) => (
            <div
              key={p.id}
              className={`flex flex-col rounded-md border p-6 ${
                p.featured ? "border-gold bg-gold/[0.06]" : "border-white/10"
              }`}
            >
              {p.featured && (
                <span className="mb-3 inline-block font-mono text-[10px] uppercase tracking-[0.18em] text-gold">
                  Más elegido
                </span>
              )}
              <h3 className="text-base font-medium">{p.name}</h3>
              <p className="mt-3 font-mono text-3xl font-semibold">
                ${formatUSD(p.priceCents)}
              </p>
              <p className="text-xs text-slate-soft">{p.unit}</p>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-soft">
                {p.desc}
              </p>
              <button
                onClick={() => handleReservar(p.id)}
                disabled={loadingId === p.id}
                className={`mt-6 rounded-sm px-4 py-2.5 text-center text-sm font-semibold transition-colors disabled:opacity-60 ${
                  p.featured
                    ? "bg-gold text-ink hover:bg-gold-light"
                    : "border border-white/25 text-paper hover:border-gold hover:text-gold"
                }`}
              >
                {loadingId === p.id ? "Redirigiendo…" : "Reservar y pagar"}
              </button>
            </div>
          ))}
        </div>

        <p className="mt-6 text-xs text-slate-soft/70">
          Pago seguro procesado por Stripe. Aceptamos tarjetas de crédito y
          débito.
        </p>
      </div>
    </section>
  );
}
