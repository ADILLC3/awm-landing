# Amazon Wholesale Mentorship by Daniel

Landing page en Next.js 14 (App Router) + Tailwind CSS. Enfocada en conversión:
autoridad real, precios claros, y una llamada a la acción directa a Calendly.

## 1. Nombre de marca

Se mantuvo **"Amazon Wholesale Mentorship by Daniel"** por ser el más directo y
fácil de recordar (coincide con lo que la gente buscará: "mentoría amazon
wholesale"). Alternativas evaluadas, de más a menos formal:

1. **Wholesale Ledger** — enfatiza el enfoque en números reales.
2. **Landed Cost Mentorship** — muy técnico, apela a vendedores ya activos.
3. **Real Margin Wholesale** — directo sobre la promesa (rentabilidad real).
4. **Daniel Wholesale Advisory** — tono más "firma de consultoría".
5. **The Wholesale Desk** — cercano, como una mesa de trabajo real.

Si más adelante quieres cambiar, el nombre solo vive en `components/Nav.tsx`,
`components/Footer.tsx` y `app/layout.tsx` (metadata).

## 2. Mapa del sitio (fase 1 — landing, ya construida)

```
/                     Landing page (una sola ruta, secciones ancladas)
  #top                Hero
  #servicios          Servicios 1:1
  #aprenderas         Qué aprenderás
  #curso              Teaser del curso "Amazon Wholesale desde Cero"
  #precios            Paquetes y precios
  (testimonios)       Placeholders
  #faq                Preguntas frecuentes
  #agendar            Calendly + formulario de contacto
```

## 3. Mapa del sitio (fase 2 — sistema de cursos, próximo paso)

No incluida en esta entrega para priorizar velocidad, pero así queda planeado:

```
/login                Acceso de estudiante
/dashboard            Progreso general, próxima lección
/curso/[modulo]       10 módulos de "Amazon Wholesale desde Cero"
/curso/[modulo]/[lec] Lección en video + descarga de plantilla
/checkout             Página de pago (Stripe Checkout o Payment Element)
/gracias              Confirmación post-pago + acceso al curso
```

Requiere: autenticación (NextAuth o Clerk), base de datos (Postgres/Supabase)
para progreso del estudiante, y Stripe para pagos y webhooks de acceso.

## 4. Estructura de carpetas (entregada)

```
awm-landing/
├── app/
│   ├── layout.tsx        # fuentes, metadata, <html lang="es">
│   ├── page.tsx           # ensambla todas las secciones
│   └── globals.css        # tokens, componentes base (.ledger, .btn-primary…)
├── components/
│   ├── Nav.tsx
│   ├── Hero.tsx            # incluye el "ledger" de landed cost (elemento distintivo)
│   ├── Authority.tsx
│   ├── Services.tsx
│   ├── Learn.tsx
│   ├── CourseTeaser.tsx
│   ├── Pricing.tsx
│   ├── Testimonials.tsx    # placeholders
│   ├── FAQ.tsx
│   ├── BookingContact.tsx  # Calendly embed + formulario
│   └── Footer.tsx
├── package.json
├── tailwind.config.ts       # paleta e identidad tipográfica
├── postcss.config.js
├── next.config.js
└── tsconfig.json
```

## 5. Identidad visual

- **Fondo:** `#0B1220` (navy-black) · **Texto:** `#F5F6F3` (blanco cálido)
- **Acento:** `#C99A4B` (oro/ledger) — se usa solo en CTAs y cifras clave
- **Sección curso:** `#123028` (verde oscuro), para diferenciarla del resto
- **Tipografía:** Fraunces (títulos) + Inter (cuerpo) + IBM Plex Mono (precios
  y datos) — los números de costos y precios siempre van en monoespaciada,
  como un ledger real, para reforzar "esto no es marketing, son cuentas".

## 6. Cómo correrlo

```bash
npm install
npm run dev
# abre http://localhost:3000
```

Antes de publicar, reemplaza:
- `data-url` del widget de Calendly en `components/ScheduleCalendly.tsx` con
  tu enlace real (se usa tanto en la sección de agendar como en la página de
  gracias).
- El `action` del formulario de contacto (o conéctalo a un endpoint/Formspree).
- El correo de contacto en `Footer.tsx`.

## 8. Checkout con Stripe (ya integrado)

Los botones "Reservar y pagar" de `Pricing.tsx` crean una Stripe Checkout
Session real y redirigen al pago hospedado por Stripe. Después del pago, el
cliente llega a `/gracias`, donde se verifica el pago del lado del servidor
y se le muestra el calendario de Calendly para agendar su llamada — es decir,
paga primero, agenda después.

**Configuración:**

1. Copia `.env.local.example` como `.env.local`.
2. Pega tu clave secreta de prueba de Stripe (`sk_test_...`) en
   `STRIPE_SECRET_KEY`. La consigues en el Dashboard de Stripe → Developers → API keys.
3. `npm install` (agrega el paquete `stripe`).
4. `npm run dev` y prueba con una tarjeta de prueba de Stripe: `4242 4242 4242 4242`, cualquier fecha futura y CVC.
5. Antes de cobrar dinero real, cambia la clave por tu clave secreta **live**
   (`sk_live_...`) y define `NEXT_PUBLIC_SITE_URL` con tu dominio real.

**Dónde vive cada pieza:**
- `content/packages.ts` — precios y datos de los 5 paquetes (una sola fuente
  de verdad, la usan tanto la UI como el checkout).
- `lib/stripe.ts` — cliente de Stripe del lado del servidor.
- `app/api/checkout/route.ts` — crea la Checkout Session.
- `app/gracias/page.tsx` — confirma el pago y muestra el calendario.

**Pendiente opcional para más adelante:** un webhook de Stripe
(`checkout.session.completed`) para registrar automáticamente cada venta en
una base de datos o enviarte una notificación — útil cuando quieras dejar de
revisar el Dashboard de Stripe manualmente.

## 7. Copy en inglés (para la versión EN)

Se deja aquí el copy traducido de cada sección. La siguiente iteración natural
es crear una ruta `/en` (o `next-intl`) que reutilice los mismos componentes
con estos textos como props, para no duplicar el diseño.

**Hero**
- Eyebrow: Amazon FBA Wholesale · Private advisory
- H1: Sell on Amazon with real numbers, not promises.
- Subtítulo: I'm Daniel. I help sellers understand the Wholesale model with
  real suppliers, real landed cost, and margins calculated before you buy a
  single unit. No hype. No fast-money promises. Just the process I use
  myself, explained step by step.
- Botones: Book a call / See programs

**Authority**
- Eyebrow: Who's teaching this
- H2: I don't teach theory. I teach what I operate.
- Párrafo 1: I've spent years buying wholesale inventory, negotiating with
  distributors, and shipping pallets to Amazon FBA. Every number I use —
  landed cost, placement fees, freight, returns, net margin — comes from
  real accounts in my own business, not a hypothetical spreadsheet.
- Párrafo 2: My job in this mentorship is simple: show you the same
  decision-making process I use before buying a single unit, so you can
  replicate it with your own capital and judgment.

**Services**
- Eyebrow: Services
- H2: Direct advisory for every stage of your operation.
- 1:1 Advisory · 60 minutes — A direct call to solve one concrete problem: a
  product, a supplier, a buying decision.
- Product/Listing audit — I review a specific product or listing and tell
  you if the margin and risk make sense before you buy.
- Account audit — Full review of your Amazon account: health, metrics,
  catalog, and where you're quietly losing margin.
- 4-week mentorship — Weekly guidance to build your analysis, buying, and
  shipping process from scratch.
- Full Amazon Wholesale program — The most complete support: from your
  first supplier search to a running operation with healthy cash flow.

**Pricing**
- Eyebrow: Investment
- H2: Clear pricing. No fine print.
- Initial consultation — $149 (60-min session)
- Product audit — $249 (per product or listing)
- Account audit — $499 (full audit)
- 4-week mentorship — $1,500 (monthly guidance) — *Most chosen*
- Premium support — $3,000 (8 weeks)

**Learn**
- Eyebrow: What you'll learn
- H2: The same decision process, start to finish.
1. How to analyze products with Keepa before risking your capital.
2. How to calculate your real landed cost: fees, freight, prep, and returns.
3. How to know how many units to buy without choking your cash flow.
4. How to spot and avoid products with restriction or low-turnover risk.
5. How to contact distributors and negotiate real terms.
6. How to understand Buy Box, FBA fees, and margins well enough to decide
   with data.
7. How to prepare and ship pallets to Amazon FBA centers.

**Course teaser**
- Eyebrow: Coming soon
- H2: Amazon Wholesale From Zero
- Párrafo: The recorded course that summarizes my full process, module by
  module, so you can move at your own pace between advisory calls. Includes
  access to real analysis templates and progress tracking.
- Módulos: Intro to the Wholesale model · Tools you need · How to analyze
  products · How to calculate real costs · How to contact suppliers · How to
  buy inventory without wrecking your cash flow · How to ship to Amazon FBA ·
  How to handle repricing and the Buy Box · Common mistakes · 30-day action
  plan.

**FAQ**
- Do I need prior Amazon experience to start? — No. We work from wherever
  you are. If you already sell, we focus on improving your current
  operation; if you're starting from zero, we build the full process with you.
- Do you guarantee results or specific earnings? — No. No serious advisor
  can guarantee profit in a real business. What I give you is the same
  analysis and decision process I use in my own operation, to reduce your
  risk when buying inventory.
- How much capital do I need to start in Wholesale? — It depends on the
  product and supplier. In the initial consultation we review your
  situation and give you a realistic range for your market and goals.
- How do I book the advisory call? — Choose a package, book your call on
  the calendar, and complete payment. You'll get confirmation and access
  details by email.
- Is "Amazon Wholesale From Zero" available yet? — It's in preparation.
  Leave your email to be notified as soon as it opens, with special terms
  for the first students.

**Footer**
- Practical Amazon FBA Wholesale advisory, based on real operation — not
  promises.
