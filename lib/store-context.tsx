"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

export type Product = {
  id: string
  name: string
  description: string
  priceMXN: number
  originalPriceMXN?: number
  imageUrl: string
  category: string
  platform: string
  inStock: boolean
}

export type Currency = "MXN" | "USD" | "EUR"

const EXCHANGE_RATES: Record<Currency, number> = {
  MXN: 1,
  USD: 0.058,
  EUR: 0.053,
}

const CURRENCY_SYMBOLS: Record<Currency, string> = {
  MXN: "$",
  USD: "$",
  EUR: "\u20AC",
}

const CURRENCY_LABELS: Record<Currency, string> = {
  MXN: "MXN",
  USD: "USD",
  EUR: "EUR",
}

const DEFAULT_PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Forza Horizon 5",
    description: "Codigo digital Xbox / PC. Edicion estandar. Entrega inmediata.",
    priceMXN: 499,
    originalPriceMXN: 1199,
    imageUrl: "/images/forza.jpg",
    category: "Carreras",
    platform: "Xbox / PC",
    inStock: true,
  },
  {
    id: "2",
    name: "Halo Infinite",
    description: "Codigo digital Xbox / PC. Campana completa. Entrega inmediata.",
    priceMXN: 399,
    originalPriceMXN: 999,
    imageUrl: "/images/halo.jpg",
    category: "Shooter",
    platform: "Xbox / PC",
    inStock: true,
  },
  {
    id: "3",
    name: "Xbox Game Pass Ultimate 1 Mes",
    description: "Suscripcion Game Pass Ultimate. Accede a cientos de juegos.",
    priceMXN: 199,
    originalPriceMXN: 299,
    imageUrl: "/images/gamepass.jpg",
    category: "Suscripcion",
    platform: "Xbox / PC / Cloud",
    inStock: true,
  },
  {
    id: "4",
    name: "Starfield",
    description: "Codigo digital Xbox / PC. Edicion estandar. Entrega inmediata.",
    priceMXN: 599,
    originalPriceMXN: 1499,
    imageUrl: "/images/starfield.jpg",
    category: "RPG",
    platform: "Xbox / PC",
    inStock: true,
  },
  {
    id: "5",
    name: "FIFA 25",
    description: "Codigo digital Xbox. Edicion estandar. Entrega inmediata.",
    priceMXN: 449,
    originalPriceMXN: 1099,
    imageUrl: "/images/fifa.jpg",
    category: "Deportes",
    platform: "Xbox",
    inStock: true,
  },
  {
    id: "6",
    name: "Xbox Live Gold 3 Meses",
    description: "Codigo de suscripcion Xbox Live Gold por 3 meses.",
    priceMXN: 299,
    originalPriceMXN: 449,
    imageUrl: "/images/xboxlive.jpg",
    category: "Suscripcion",
    platform: "Xbox",
    inStock: true,
  },
]

type StoreContextType = {
  products: Product[]
  setProducts: (products: Product[]) => void
  addProduct: (product: Omit<Product, "id">) => void
  removeProduct: (id: string) => void
  updateProduct: (id: string, product: Partial<Product>) => void
  currency: Currency
  setCurrency: (currency: Currency) => void
  convertPrice: (priceMXN: number) => number
  formatPrice: (priceMXN: number) => string
  currencySymbol: string
  currencyLabel: string
}

const StoreContext = createContext<StoreContextType | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [products, setProductsState] = useState<Product[]>(DEFAULT_PRODUCTS)
  const [currency, setCurrency] = useState<Currency>("MXN")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const savedProducts = localStorage.getItem("kunra-products")
    const savedCurrency = localStorage.getItem("kunra-currency")
    if (savedProducts) {
      try {
        setProductsState(JSON.parse(savedProducts))
      } catch {
        setProductsState(DEFAULT_PRODUCTS)
      }
    }
    if (savedCurrency && (savedCurrency === "MXN" || savedCurrency === "USD" || savedCurrency === "EUR")) {
      setCurrency(savedCurrency as Currency)
    }
    setMounted(true)
  }, [])

  useEffect(() => {
    if (mounted) {
      localStorage.setItem("kunra-products", JSON.stringify(products))
    }
  }, [products, mounted])

  useEffect(() => {
    if (mounted) {
      localStorage.setItem("kunra-currency", currency)
    }
  }, [currency, mounted])

  const setProducts = (newProducts: Product[]) => {
    setProductsState(newProducts)
  }

  const addProduct = (product: Omit<Product, "id">) => {
    const newProduct: Product = {
      ...product,
      id: Date.now().toString(),
    }
    setProductsState((prev) => [...prev, newProduct])
  }

  const removeProduct = (id: string) => {
    setProductsState((prev) => prev.filter((p) => p.id !== id))
  }

  const updateProduct = (id: string, updates: Partial<Product>) => {
    setProductsState((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)))
  }

  const convertPrice = (priceMXN: number) => {
    return Math.round(priceMXN * EXCHANGE_RATES[currency] * 100) / 100
  }

  const formatPrice = (priceMXN: number) => {
    const converted = convertPrice(priceMXN)
    return `${CURRENCY_SYMBOLS[currency]}${converted.toLocaleString("es-MX", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
  }

  return (
    <StoreContext.Provider
      value={{
        products,
        setProducts,
        addProduct,
        removeProduct,
        updateProduct,
        currency,
        setCurrency,
        convertPrice,
        formatPrice,
        currencySymbol: CURRENCY_SYMBOLS[currency],
        currencyLabel: CURRENCY_LABELS[currency],
      }}
    >
      {children}
    </StoreContext.Provider>
  )
}

export function useStore() {
  const context = useContext(StoreContext)
  if (!context) {
    throw new Error("useStore must be used within a StoreProvider")
  }
  return context
}
