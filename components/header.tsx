"use client"

import Link from "next/link"
import Image from "next/image"
import { Settings, Menu, X } from "lucide-react"
import { useState } from "react"
import { CurrencySwitcher } from "./currency-switcher"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/images/logo.jpg"
            alt="KUNRA Beast Mode Logo"
            width={44}
            height={44}
            className="rounded-lg"
          />
          <div>
            <h1 className="text-xl font-bold tracking-tight text-foreground">KUNRA</h1>
            <p className="text-xs text-muted-foreground">Xbox Game Codes</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <Link href="/" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
            Tienda
          </Link>
          <Link href="#como-comprar" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
            Como Comprar
          </Link>
          <Link
            href="https://www.facebook.com/profile.php?id=100089270963995"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Facebook
          </Link>
          <CurrencySwitcher />
          <Link
            href="/admin"
            className="flex items-center gap-2 rounded-md border border-border px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            <Settings className="h-4 w-4" />
            Admin
          </Link>
        </nav>

        <button
          type="button"
          className="flex items-center md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? "Cerrar menu" : "Abrir menu"}
        >
          {mobileMenuOpen ? (
            <X className="h-6 w-6 text-foreground" />
          ) : (
            <Menu className="h-6 w-6 text-foreground" />
          )}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-border bg-background px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-4">
            <Link
              href="/"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              onClick={() => setMobileMenuOpen(false)}
            >
              Tienda
            </Link>
            <Link
              href="#como-comprar"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              onClick={() => setMobileMenuOpen(false)}
            >
              Como Comprar
            </Link>
            <Link
              href="https://www.facebook.com/profile.php?id=100089270963995"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              onClick={() => setMobileMenuOpen(false)}
            >
              Facebook
            </Link>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Moneda:</span>
              <CurrencySwitcher />
            </div>
            <Link
              href="/admin"
              className="flex items-center gap-2 rounded-md border border-border px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              onClick={() => setMobileMenuOpen(false)}
            >
              <Settings className="h-4 w-4" />
              Admin
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
