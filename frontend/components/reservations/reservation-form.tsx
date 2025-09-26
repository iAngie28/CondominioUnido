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
import type { Reserva, AreaComun } from "@/lib/types"
import { useAuth } from "@/hooks/use-auth"
import { Loader2 } from "lucide-react"
import { format } from "date-fns"

interface ReservationFormProps {
  reservation?: Reserva | null
  commonAreas: AreaComun[]
  selectedDate?: Date
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit: (data: Omit<Reserva, "id">) => Promise<{ success: boolean; error?: string }>
}

export function ReservationForm({
  reservation,
  commonAreas,
  selectedDate,
  open,
  onOpenChange,
  onSubmit,
}: ReservationFormProps) {
  const { user } = useAuth()
  const [formData, setFormData] = useState({
    fecha: "",
    hora_inicio: "",
    hora_salida: "",
    area_comun: 0,
    id_cop: user?.id || 0,
    id_adm: null as number | null,
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    if (reservation) {
      setFormData({
        fecha: reservation.fecha,
        hora_inicio: reservation.hora_inicio,
        hora_salida: reservation.hora_salida,
        area_comun: reservation.area_comun,
        id_cop: reservation.id_cop,
        id_adm: reservation.id_adm,
      })
    } else {
      setFormData({
        fecha: selectedDate ? format(selectedDate, "yyyy-MM-dd") : "",
        hora_inicio: "",
        hora_salida: "",
        area_comun: 0,
        id_cop: user?.id || 0,
        id_adm: null,
      })
    }
    setError("")
  }, [reservation, selectedDate, user, open])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    // Validate time range
    if (formData.hora_inicio >= formData.hora_salida) {
      setError("La hora de inicio debe ser anterior a la hora de salida")
      setLoading(false)
      return
    }

    const result = await onSubmit(formData)

    if (result.success) {
      onOpenChange(false)
    } else {
      setError(result.error || "Error al guardar la reserva")
    }

    setLoading(false)
  }

  const activeCommonAreas = commonAreas.filter((area) => area.estado === "activo")

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{reservation ? "Editar Reserva" : "Nueva Reserva"}</DialogTitle>
          <DialogDescription>
            {reservation ? "Modifica los datos de la reserva" : "Completa los datos para crear una nueva reserva"}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <div className="text-sm text-destructive bg-destructive/10 p-3 rounded-md">{error}</div>}

          <div className="space-y-2">
            <Label htmlFor="fecha">Fecha</Label>
            <Input
              id="fecha"
              type="date"
              value={formData.fecha}
              onChange={(e) => setFormData((prev) => ({ ...prev, fecha: e.target.value }))}
              required
              disabled={loading}
              min={format(new Date(), "yyyy-MM-dd")}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="area_comun">Área Común</Label>
            <Select
              value={formData.area_comun.toString()}
              onValueChange={(value) => setFormData((prev) => ({ ...prev, area_comun: Number.parseInt(value) }))}
              disabled={loading}
            >
              <SelectTrigger>
                <SelectValue placeholder="Selecciona un área común" />
              </SelectTrigger>
              <SelectContent>
                {activeCommonAreas.map((area) => (
                  <SelectItem key={area.id} value={area.id.toString()}>
                    {area.nombre} - ${area.monto}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="hora_inicio">Hora de Inicio</Label>
              <Input
                id="hora_inicio"
                type="time"
                value={formData.hora_inicio}
                onChange={(e) => setFormData((prev) => ({ ...prev, hora_inicio: e.target.value }))}
                required
                disabled={loading}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="hora_salida">Hora de Salida</Label>
              <Input
                id="hora_salida"
                type="time"
                value={formData.hora_salida}
                onChange={(e) => setFormData((prev) => ({ ...prev, hora_salida: e.target.value }))}
                required
                disabled={loading}
              />
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={loading}>
              Cancelar
            </Button>
            <Button type="submit" disabled={loading || formData.area_comun === 0}>
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Guardando...
                </>
              ) : reservation ? (
                "Actualizar"
              ) : (
                "Reservar"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
