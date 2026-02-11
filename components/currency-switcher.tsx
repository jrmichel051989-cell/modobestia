"use client"

import { useStore, type Currency } from "@/lib/store-context"

const currencies: { value: Currency; label: string; flag: string }[] = [
  { value: "MXN", label: "MXN", flag: "MX" },
  { value: "USD", label: "USD", flag: "US" },
  { value: "EUR", label: "EUR", flag: "EU" },
]

export function CurrencySwitcher() {
  const { currency, setCurrency } = useStore()

  return (
    <div className="flex items-center rounded-lg border border-border bg-secondary p-1">
      {currencies.map((c) => (
        <button
          key={c.value}
          type="button"
          onClick={() => setCurrency(c.value)}
          className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-all ${
            currency === c.value
              ? "bg-primary text-primary-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {c.label}
        </button>
      ))}
    </div>
  )
}
