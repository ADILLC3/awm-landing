import ScheduleCalendly from "@/components/ScheduleCalendly";

export default function BookingContact() {
  return (
    <section id="agendar" className="hairline px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow mb-4">Agendar</p>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              ¿Ya sabes qué necesitas?
            </h2>
            <p className="mt-4 text-slate-soft">
              Si prefieres pagar primero y agendar después, elige tu paquete
              en la sección de precios. Si solo quieres reservar un horario
              para hablar antes de decidir, usa el calendario aquí:
            </p>
            <div className="mt-8">
              <ScheduleCalendly />
            </div>
          </div>

          <div>
            <p className="eyebrow mb-4">Contacto</p>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              ¿Prefieres escribir primero?
            </h2>
            <form className="mt-8 flex flex-col gap-4" action="#" method="POST">
              <div>
                <label htmlFor="name" className="text-sm text-slate-soft">
                  Nombre
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  className="mt-1 w-full rounded-sm border border-white/15 bg-transparent px-4 py-3 text-sm outline-none focus:border-gold"
                />
              </div>
              <div>
                <label htmlFor="email" className="text-sm text-slate-soft">
                  Correo
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="mt-1 w-full rounded-sm border border-white/15 bg-transparent px-4 py-3 text-sm outline-none focus:border-gold"
                />
              </div>
              <div>
                <label htmlFor="message" className="text-sm text-slate-soft">
                  ¿En qué te puedo ayudar?
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  className="mt-1 w-full rounded-sm border border-white/15 bg-transparent px-4 py-3 text-sm outline-none focus:border-gold"
                />
              </div>
              <button type="submit" className="btn-primary mt-2 w-full sm:w-auto">
                Enviar mensaje
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
