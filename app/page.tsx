"use client"

import { StoreProvider } from "@/lib/store-context"
import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { ProductGrid } from "@/components/product-grid"
import { HowToBuy } from "@/components/how-to-buy"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <StoreProvider>
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">
          <Hero />
          <ProductGrid />
          <HowToBuy />
        </main>
        <Footer />
      </div>
    </StoreProvider>
  )
}
