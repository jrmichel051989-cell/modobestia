"use client"

import Image from "next/image"
import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 py-10 sm:flex-row lg:px-8">
        <div className="flex items-center gap-3">
          <Image
            src="/images/logo.jpg"
            alt="KUNRA Beast Mode Logo"
            width={32}
            height={32}
            className="rounded-lg"
          />
          <span className="font-bold text-foreground">KUNRA</span>
        </div>

        <div className="flex items-center gap-6">
          <Link
            href="https://www.facebook.com/profile.php?id=100089270963995"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Facebook
          </Link>
          <Link href="#como-comprar" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Como Comprar
          </Link>
          <Link href="/admin" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Admin
          </Link>
        </div>

        <p className="text-xs text-muted-foreground">
          KUNRA {new Date().getFullYear()}. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  )
}
