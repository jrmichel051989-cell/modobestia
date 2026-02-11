"use client"

import { useStore, type Product } from "@/lib/store-context"
import { MessageCircle, Tag } from "lucide-react"
import Image from "next/image"

export function ProductCard({ product }: { product: Product }) {
  const { formatPrice } = useStore()

  const discount = product.originalPriceMXN
    ? Math.round(((product.originalPriceMXN - product.priceMXN) / product.originalPriceMXN) * 100)
    : 0

  return (
    <div className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-all hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5">
      <div className="relative aspect-[16/10] overflow-hidden bg-secondary">
        <Image
          src={product.imageUrl || "/placeholder.svg"}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {discount > 0 && (
          <div className="absolute left-3 top-3 flex items-center gap-1 rounded-md bg-primary px-2 py-1">
            <Tag className="h-3 w-3 text-primary-foreground" />
            <span className="text-xs font-bold text-primary-foreground">-{discount}%</span>
          </div>
        )}
        {!product.inStock && (
          <div className="absolute inset-0 flex items-center justify-center bg-background/70">
            <span className="rounded-lg bg-destructive px-4 py-2 text-sm font-bold text-destructive-foreground">
              Agotado
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-center gap-2">
          <span className="rounded-md bg-secondary px-2 py-0.5 text-xs font-medium text-muted-foreground">
            {product.category}
          </span>
          <span className="rounded-md bg-secondary px-2 py-0.5 text-xs font-medium text-muted-foreground">
            {product.platform}
          </span>
        </div>

        <h3 className="mb-1 text-lg font-bold text-foreground">{product.name}</h3>
        <p className="mb-4 flex-1 text-sm leading-relaxed text-muted-foreground">{product.description}</p>

        <div className="flex items-end justify-between">
          <div>
            {product.originalPriceMXN && (
              <span className="block text-sm text-muted-foreground line-through">
                {formatPrice(product.originalPriceMXN)}
              </span>
            )}
            <span className="text-2xl font-bold text-primary">{formatPrice(product.priceMXN)}</span>
          </div>
          {product.inStock && (
            <a
              href={`https://m.me/100089270963995?text=Hola! Me interesa comprar: ${product.name} (${formatPrice(product.priceMXN)})`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:brightness-110"
            >
              <MessageCircle className="h-4 w-4" />
              Comprar
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
