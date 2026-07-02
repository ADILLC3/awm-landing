export default function Footer() {
  return (
    <footer className="hairline px-6 py-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="font-display text-lg font-semibold">
            Amazon Wholesale Mentorship
            <span className="text-gold"> · Daniel</span>
          </p>
          <p className="mt-2 max-w-sm text-sm text-slate-soft">
            Asesoría práctica de Amazon FBA Wholesale, basada en operación
            real, no en promesas.
          </p>
        </div>
        <div className="flex gap-8 text-sm">
          <div>
            <p className="mb-3 font-medium text-paper">Contacto</p>
            <a
              href="mailto:hola@amazonwholesalementorship.com"
              className="block text-slate-soft hover:text-gold"
            >
              hola@amazonwholesalementorship.com
            </a>
          </div>
          <div>
            <p className="mb-3 font-medium text-paper">Redes</p>
            <div className="flex flex-col gap-2 text-slate-soft">
              <a href="#" className="hover:text-gold">Instagram</a>
              <a href="#" className="hover:text-gold">YouTube</a>
              <a href="#" className="hover:text-gold">LinkedIn</a>
            </div>
          </div>
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-6xl text-xs text-slate-soft/60">
        © {new Date().getFullYear()} Amazon Wholesale Mentorship by Daniel.
        Todos los derechos reservados. Amazon y FBA son marcas de Amazon.com,
        Inc.; este sitio no está afiliado a Amazon.
      </p>
    </footer>
  );
}
