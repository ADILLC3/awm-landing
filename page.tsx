import { stripe } from "@/lib/stripe";
import ScheduleCalendly from "@/components/ScheduleCalendly";
import Link from "next/link";

export const dynamic = "force-dynamic";

async function getSession(sessionId: string | undefined) {
  if (!sessionId) return null;
  try {
    return await stripe.checkout.sessions.retrieve(sessionId);
  } catch {
    return null;
  }
}

export default async function GraciasPage({
  searchParams,
}: {
  searchParams: { session_id?: string };
}) {
  const session = await getSession(searchParams.session_id);
  const paid = session?.payment_status === "paid";
  const packageName =
    (session?.metadata?.package_name as string | undefined) ?? null;

  return (
    <main className="mx-auto max-w-3xl px-6 py-24">
      {paid ? (
        <>
          <p className="eyebrow mb-4">Pago confirmado</p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Gracias{packageName ? `, tu ${packageName.toLowerCase()} está reservada` : ""}.
          </h1>
          <p className="mt-4 text-slate-soft">
            Recibirás la confirmación y el recibo por correo. Ahora elige el
            horario de tu llamada:
          </p>
          <div className="mt-10">
            <ScheduleCalendly />
          </div>
        </>
      ) : (
        <>
          <p className="eyebrow mb-4">No pudimos confirmar el pago</p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Algo no salió como esperábamos.
          </h1>
          <p className="mt-4 text-slate-soft">
            Si ya pagaste y ves este mensaje, escríbenos y lo resolvemos de
            inmediato. Si no llegaste a completar el pago, puedes volver a
            intentarlo.
          </p>
          <Link
            href="/#precios"
            className="btn-primary mt-8 inline-flex"
          >
            Volver a los paquetes
          </Link>
        </>
      )}
    </main>
  );
}
