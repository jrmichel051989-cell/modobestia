"use client"

import { MessageCircle, CreditCard, KeyRound, CheckCircle } from "lucide-react"

const steps = [
  {
    icon: MessageCircle,
    title: "1. Elige tu juego",
    description: "Navega el catalogo y selecciona el juego o suscripcion que quieres.",
  },
  {
    icon: CreditCard,
    title: "2. Contactame",
    description: "Haz clic en 'Comprar' para enviarme un mensaje por Facebook Messenger.",
  },
  {
    icon: KeyRound,
    title: "3. Realiza el pago",
    description: "Acepto transferencia bancaria, Mercado Pago y otros metodos.",
  },
  {
    icon: CheckCircle,
    title: "4. Recibe tu codigo",
    description: "Te envio el codigo al instante. Canjealo en tu Xbox o PC y a jugar!",
  },
]

export function HowToBuy() {
  return (
    <section id="como-comprar" className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground">Como Comprar</h2>
          <p className="mt-3 text-muted-foreground">
            Comprar es facil y rapido. Sigue estos pasos:
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div key={step.title} className="flex flex-col items-center gap-4 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 ring-1 ring-primary/20">
                <step.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">{step.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
