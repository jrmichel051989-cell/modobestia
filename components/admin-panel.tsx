"use client"

import React from "react"

import { useStore, type Product } from "@/lib/store-context"
import { useState } from "react"
import { Plus, Trash2, Pencil, X, Check, Package, ArrowLeft } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

const EMPTY_PRODUCT = {
  name: "",
  description: "",
  priceMXN: 0,
  originalPriceMXN: 0,
  imageUrl: "",
  category: "",
  platform: "Xbox",
  inStock: true,
}

export function AdminPanel() {
  const { products, addProduct, removeProduct, updateProduct, formatPrice } = useStore()
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState<Omit<Product, "id">>(EMPTY_PRODUCT)
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.priceMXN) return

    if (editingId) {
      updateProduct(editingId, form)
      setEditingId(null)
    } else {
      addProduct(form)
    }
    setForm(EMPTY_PRODUCT)
    setShowForm(false)
  }

  const handleEdit = (product: Product) => {
    setEditingId(product.id)
    setForm({
      name: product.name,
      description: product.description,
      priceMXN: product.priceMXN,
      originalPriceMXN: product.originalPriceMXN || 0,
      imageUrl: product.imageUrl,
      category: product.category,
      platform: product.platform,
      inStock: product.inStock,
    })
    setShowForm(true)
  }

  const handleCancel = () => {
    setForm(EMPTY_PRODUCT)
    setEditingId(null)
    setShowForm(false)
  }

  const handleDelete = (id: string) => {
    removeProduct(id)
    setDeleteConfirmId(null)
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="flex items-center gap-2 rounded-lg border border-border bg-secondary px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Tienda
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Panel de Administracion</h1>
            <p className="text-sm text-muted-foreground">{products.length} productos en catalogo</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            setForm(EMPTY_PRODUCT)
            setEditingId(null)
            setShowForm(!showForm)
          }}
          className="flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:brightness-110"
        >
          <Plus className="h-4 w-4" />
          Agregar Producto
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="mb-8 rounded-xl border border-border bg-card p-6"
        >
          <h2 className="mb-6 text-lg font-bold text-foreground">
            {editingId ? "Editar Producto" : "Nuevo Producto"}
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-sm font-medium text-foreground">
                Nombre del juego *
              </label>
              <input
                id="name"
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Ej: Halo Infinite"
                className="rounded-lg border border-border bg-secondary px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="category" className="text-sm font-medium text-foreground">
                Categoria *
              </label>
              <input
                id="category"
                type="text"
                required
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                placeholder="Ej: Shooter, RPG, Carreras"
                className="rounded-lg border border-border bg-secondary px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="price" className="text-sm font-medium text-foreground">
                Precio MXN *
              </label>
              <input
                id="price"
                type="number"
                required
                min="0"
                step="1"
                value={form.priceMXN || ""}
                onChange={(e) => setForm({ ...form, priceMXN: Number(e.target.value) })}
                placeholder="499"
                className="rounded-lg border border-border bg-secondary px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="originalPrice" className="text-sm font-medium text-foreground">
                Precio original MXN (opcional)
              </label>
              <input
                id="originalPrice"
                type="number"
                min="0"
                step="1"
                value={form.originalPriceMXN || ""}
                onChange={(e) => setForm({ ...form, originalPriceMXN: Number(e.target.value) })}
                placeholder="1199"
                className="rounded-lg border border-border bg-secondary px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="platform" className="text-sm font-medium text-foreground">
                Plataforma
              </label>
              <select
                id="platform"
                value={form.platform}
                onChange={(e) => setForm({ ...form, platform: e.target.value })}
                className="rounded-lg border border-border bg-secondary px-4 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <option value="Xbox">Xbox</option>
                <option value="Xbox / PC">Xbox / PC</option>
                <option value="Xbox / PC / Cloud">Xbox / PC / Cloud</option>
                <option value="PC">PC</option>
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="imageUrl" className="text-sm font-medium text-foreground">
                URL de imagen
              </label>
              <input
                id="imageUrl"
                type="text"
                value={form.imageUrl}
                onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
                placeholder="https://ejemplo.com/imagen.jpg o /images/nombre.jpg"
                className="rounded-lg border border-border bg-secondary px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            <div className="flex flex-col gap-2 sm:col-span-2">
              <label htmlFor="description" className="text-sm font-medium text-foreground">
                Descripcion
              </label>
              <textarea
                id="description"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                rows={3}
                placeholder="Ej: Codigo digital Xbox / PC. Edicion estandar. Entrega inmediata."
                className="rounded-lg border border-border bg-secondary px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            <div className="flex items-center gap-3 sm:col-span-2">
              <input
                id="inStock"
                type="checkbox"
                checked={form.inStock}
                onChange={(e) => setForm({ ...form, inStock: e.target.checked })}
                className="h-4 w-4 rounded border-border accent-primary"
              />
              <label htmlFor="inStock" className="text-sm font-medium text-foreground">
                Disponible
              </label>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-3">
            <button
              type="submit"
              className="flex items-center gap-2 rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:brightness-110"
            >
              <Check className="h-4 w-4" />
              {editingId ? "Guardar Cambios" : "Agregar"}
            </button>
            <button
              type="button"
              onClick={handleCancel}
              className="flex items-center gap-2 rounded-lg border border-border bg-secondary px-6 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <X className="h-4 w-4" />
              Cancelar
            </button>
          </div>
        </form>
      )}

      {products.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border py-20 text-center">
          <Package className="mb-4 h-12 w-12 text-muted-foreground" />
          <p className="text-lg font-medium text-foreground">No hay productos</p>
          <p className="mt-1 text-sm text-muted-foreground">Agrega tu primer producto para comenzar</p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-secondary">
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Producto
                </th>
                <th className="hidden px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground sm:table-cell">
                  Categoria
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Precio
                </th>
                <th className="hidden px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground md:table-cell">
                  Estado
                </th>
                <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {products.map((product) => (
                <tr key={product.id} className="transition-colors hover:bg-secondary/50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="relative h-10 w-10 flex-shrink-0 overflow-hidden rounded-lg bg-secondary">
                        {product.imageUrl ? (
                          <Image
                            src={product.imageUrl || "/placeholder.svg"}
                            alt={product.name}
                            fill
                            className="object-cover"
                            sizes="40px"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center">
                            <Package className="h-5 w-5 text-muted-foreground" />
                          </div>
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{product.name}</p>
                        <p className="text-xs text-muted-foreground">{product.platform}</p>
                      </div>
                    </div>
                  </td>
                  <td className="hidden px-4 py-3 sm:table-cell">
                    <span className="rounded-md bg-secondary px-2 py-1 text-xs font-medium text-muted-foreground">
                      {product.category}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div>
                      <span className="font-semibold text-primary">{formatPrice(product.priceMXN)}</span>
                      {product.originalPriceMXN && (
                        <span className="ml-2 text-xs text-muted-foreground line-through">
                          {formatPrice(product.originalPriceMXN)}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="hidden px-4 py-3 md:table-cell">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                        product.inStock
                          ? "bg-primary/10 text-primary"
                          : "bg-destructive/10 text-destructive"
                      }`}
                    >
                      {product.inStock ? "Disponible" : "Agotado"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => handleEdit(product)}
                        className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                        aria-label={`Editar ${product.name}`}
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      {deleteConfirmId === product.id ? (
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleDelete(product.id)}
                            className="rounded-lg bg-destructive p-2 text-destructive-foreground transition-colors hover:brightness-110"
                            aria-label={`Confirmar eliminar ${product.name}`}
                          >
                            <Check className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteConfirmId(null)}
                            className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                            aria-label="Cancelar eliminacion"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setDeleteConfirmId(product.id)}
                          className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                          aria-label={`Eliminar ${product.name}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
