"use client"

import { Gamepad2, ShieldCheck, Zap, MessageCircle } from "lucide-react"
import Link from "next/link"

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(0_80%_45%/0.15),transparent_60%)]" />
      <div className="relative mx-auto max-w-7xl px-4 py-20 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5">
            <Gamepad2 className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">Codigos Xbox al mejor precio</span>
          </div>

          <h2 className="mb-6 text-4xl font-bold tracking-tight text-balance text-foreground sm:text-5xl lg:text-6xl">
            Tus juegos favoritos de{" "}
            <span className="text-primary">Xbox</span>{" "}
            a precios increibles
          </h2>

          <p className="mx-auto mb-10 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Codigos digitales con entrega inmediata. Precios accesibles, servicio confiable y atencion personalizada.
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="#productos"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-8 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:brightness-110"
            >
              Ver Catalogo
            </Link>
            <Link
              href="https://www.facebook.com/profile.php?id=100089270963995"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-secondary px-8 py-3 text-sm font-semibold text-foreground transition-all hover:bg-secondary/80"
            >
              <MessageCircle className="h-4 w-4" />
              Contactar por Facebook
            </Link>
          </div>
        </div>

        <div className="mx-auto mt-16 grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-3">
          <div className="flex flex-col items-center gap-3 rounded-xl border border-border bg-card p-6 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <Zap className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground">Entrega Inmediata</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Recibe tu codigo al instante despues del pago
            </p>
          </div>
          <div className="flex flex-col items-center gap-3 rounded-xl border border-border bg-card p-6 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <ShieldCheck className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground">100% Seguro</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Codigos originales y garantizados
            </p>
          </div>
          <div className="flex flex-col items-center gap-3 rounded-xl border border-border bg-card p-6 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <MessageCircle className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground">Atencion Personal</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Soporte directo por Facebook Messenger
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
