"use client";

import Script from "next/script";

export default function ScheduleCalendly() {
  return (
    <>
      {/*
        Reemplaza data-url con tu enlace real de Calendly, ej:
        https://calendly.com/daniel-awm/asesoria-60min
      */}
      <div
        className="calendly-inline-widget h-[600px] w-full rounded-md border border-white/10"
        data-url="https://calendly.com/tu-usuario/asesoria-60min?background_color=0B1220&text_color=F5F6F3&primary_color=C99A4B"
      />
      <Script
        src="https://assets.calendly.com/assets/external/widget.js"
        strategy="lazyOnload"
      />
    </>
  );
}
