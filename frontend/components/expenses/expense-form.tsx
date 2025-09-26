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
import type { Expensa, Casa } from "@/lib/types"
import { useAuth } from "@/hooks/use-auth"
import { Loader2 } from "lucide-react"

interface ExpenseFormProps {
  expense?: Expensa | null
  properties: Casa[]
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit: (data: Omit<Expensa, "id">) => Promise<{ success: boolean; error?: string }>
}

const months = [
  "enero",
  "febrero",
  "marzo",
  "abril",
  "mayo",
  "junio",
  "julio",
  "agosto",
  "septiembre",
  "octubre",
  "noviembre",
  "diciembre",
]

export function ExpenseForm({ expense, properties, open, onOpenChange, onSubmit }: ExpenseFormProps) {
  const { user } = useAuth()
  const [formData, setFormData] = useState({
    id_cop: user?.id || 0,
    casa: 0,
    monto: "",
    mes: "",
    estado: "pendiente" as Expensa["estado"],
    descuento: "0.00",
    ano: new Date().getFullYear(),
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    if (expense) {
      setFormData({
        id_cop: expense.id_cop,
        casa: expense.casa,
        monto: expense.monto,
        mes: expense.mes,
        estado: expense.estado,
        descuento: expense.descuento,
        ano: expense.ano,
      })
    } else {
      setFormData({
        id_cop: user?.id || 0,
        casa: 0,
        monto: "",
        mes: "",
        estado: "pendiente",
        descuento: "0.00",
        ano: new Date().getFullYear(),
      })
    }
    setError("")
  }, [expense, user, open])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    const result = await onSubmit(formData)

    if (result.success) {
      onOpenChange(false)
    } else {
      setError(result.error || "Error al guardar la expensa")
    }

    setLoading(false)
  }

  const currentYear = new Date().getFullYear()
  const years = Array.from({ length: 5 }, (_, i) => currentYear - 2 + i)

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{expense ? "Editar Expensa" : "Nueva Expensa"}</DialogTitle>
          <DialogDescription>
            {expense ? "Modifica los datos de la expensa" : "Ingresa los datos de la nueva expensa"}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <div className="text-sm text-destructive bg-destructive/10 p-3 rounded-md">{error}</div>}

          <div className="space-y-2">
            <Label htmlFor="casa">Propiedad</Label>
            <Select
              value={formData.casa.toString()}
              onValueChange={(value) => setFormData((prev) => ({ ...prev, casa: Number.parseInt(value) }))}
              disabled={loading}
            >
              <SelectTrigger>
                <SelectValue placeholder="Selecciona una propiedad" />
              </SelectTrigger>
              <SelectContent>
                {properties.map((property) => (
                  <SelectItem key={property.id} value={property.id.toString()}>
                    {property.codigo} - {property.familia}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="mes">Mes</Label>
              <Select
                value={formData.mes}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, mes: value }))}
                disabled={loading}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecciona el mes" />
                </SelectTrigger>
                <SelectContent>
                  {months.map((month) => (
                    <SelectItem key={month} value={month}>
                      {month.charAt(0).toUpperCase() + month.slice(1)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="ano">Año</Label>
              <Select
                value={formData.ano.toString()}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, ano: Number.parseInt(value) }))}
                disabled={loading}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecciona el año" />
                </SelectTrigger>
                <SelectContent>
                  {years.map((year) => (
                    <SelectItem key={year} value={year.toString()}>
                      {year}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="monto">Monto</Label>
            <Input
              id="monto"
              type="number"
              step="0.01"
              value={formData.monto}
              onChange={(e) => setFormData((prev) => ({ ...prev, monto: e.target.value }))}
              placeholder="Ej: 250000.00"
              required
              disabled={loading}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="descuento">Descuento</Label>
            <Input
              id="descuento"
              type="number"
              step="0.01"
              value={formData.descuento}
              onChange={(e) => setFormData((prev) => ({ ...prev, descuento: e.target.value }))}
              placeholder="Ej: 0.00"
              disabled={loading}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="estado">Estado</Label>
            <Select
              value={formData.estado}
              onValueChange={(value: Expensa["estado"]) => setFormData((prev) => ({ ...prev, estado: value }))}
              disabled={loading}
            >
              <SelectTrigger>
                <SelectValue placeholder="Selecciona el estado" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pendiente">Pendiente</SelectItem>
                <SelectItem value="pagada">Pagada</SelectItem>
                <SelectItem value="vencida">Vencida</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={loading}>
              Cancelar
            </Button>
            <Button type="submit" disabled={loading || formData.casa === 0}>
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Guardando...
                </>
              ) : expense ? (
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
