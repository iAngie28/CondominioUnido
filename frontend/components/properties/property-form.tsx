"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import type { Casa } from "@/lib/types"
import { Loader2 } from "lucide-react"

interface PropertyFormProps {
  property?: Casa | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit: (data: Omit<Casa, "id">) => Promise<{ success: boolean; error?: string }>
}

export function PropertyForm({ property, open, onOpenChange, onSubmit }: PropertyFormProps) {
  const [formData, setFormData] = useState({
    codigo: "",
    familia: "",
    estado: "desocupada" as Casa["estado"],
    area_m2: "",
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    if (property) {
      setFormData({
        codigo: property.codigo,
        familia: property.familia,
        estado: property.estado,
        area_m2: property.area_m2,
      })
    } else {
      setFormData({
        codigo: "",
        familia: "",
        estado: "desocupada",
        area_m2: "",
      })
    }
    setError("")
  }, [property, open])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    const result = await onSubmit(formData)

    if (result.success) {
      onOpenChange(false)
    } else {
      setError(result.error || "Error al guardar la propiedad")
    }

    setLoading(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{property ? "Editar Propiedad" : "Nueva Propiedad"}</DialogTitle>
          <DialogDescription>
            {property ? "Modifica los datos de la propiedad" : "Ingresa los datos de la nueva propiedad"}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <div className="text-sm text-destructive bg-destructive/10 p-3 rounded-md">{error}</div>}

          <div className="space-y-2">
            <Label htmlFor="codigo">Código</Label>
            <Input
              id="codigo"
              value={formData.codigo}
              onChange={(e) => setFormData((prev) => ({ ...prev, codigo: e.target.value }))}
              placeholder="Ej: A101"
              required
              disabled={loading}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="familia">Familia</Label>
            <Input
              id="familia"
              value={formData.familia}
              onChange={(e) => setFormData((prev) => ({ ...prev, familia: e.target.value }))}
              placeholder="Ej: Familia González"
              disabled={loading}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="estado">Estado</Label>
            <Select
              value={formData.estado}
              onValueChange={(value: Casa["estado"]) => setFormData((prev) => ({ ...prev, estado: value }))}
              disabled={loading}
            >
              <SelectTrigger>
                <SelectValue placeholder="Selecciona el estado" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ocupada">Ocupada</SelectItem>
                <SelectItem value="desocupada">Desocupada</SelectItem>
                <SelectItem value="mantenimiento">Mantenimiento</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="area_m2">Área (m²)</Label>
            <Input
              id="area_m2"
              type="number"
              step="0.01"
              value={formData.area_m2}
              onChange={(e) => setFormData((prev) => ({ ...prev, area_m2: e.target.value }))}
              placeholder="Ej: 120.50"
              required
              disabled={loading}
            />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={loading}>
              Cancelar
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Guardando...
                </>
              ) : property ? (
                "Actualizar"
              ) : (
                "Crear"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
