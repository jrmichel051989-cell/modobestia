"use client"

import { StoreProvider } from "@/lib/store-context"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { AdminPanel } from "@/components/admin-panel"

export default function AdminPage() {
  return (
    <StoreProvider>
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">
          <AdminPanel />
        </main>
        <Footer />
      </div>
    </StoreProvider>
  )
}
