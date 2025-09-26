"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import type { Incidente } from "@/lib/types"
import { useAuth } from "@/hooks/use-auth"
import { Loader2 } from "lucide-react"

interface IncidentFormProps {
  incident?: Incidente | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit: (data: Omit<Incidente, "id" | "fecha_creacion">) => Promise<{ success: boolean; error?: string }>
}

export function IncidentForm({ incident, open, onOpenChange, onSubmit }: IncidentFormProps) {
  const { user } = useAuth()
  const [formData, setFormData] = useState({
    descripcion: "",
    estado: "abierto" as Incidente["estado"],
    id_user: user?.id || 0,
    id_adm: null as number | null,
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    if (incident) {
      setFormData({
        descripcion: incident.descripcion,
        estado: incident.estado,
        id_user: incident.id_user,
        id_adm: incident.id_adm,
      })
    } else {
      setFormData({
        descripcion: "",
        estado: "abierto",
        id_user: user?.id || 0,
        id_adm: null,
      })
    }
    setError("")
  }, [incident, user, open])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    const result = await onSubmit(formData)

    if (result.success) {
      onOpenChange(false)
    } else {
      setError(result.error || "Error al guardar el incidente")
    }

    setLoading(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[525px]">
        <DialogHeader>
          <DialogTitle>{incident ? "Editar Incidente" : "Reportar Incidente"}</DialogTitle>
          <DialogDescription>
            {incident ? "Modifica los datos del incidente" : "Describe el problema o incidente que deseas reportar"}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <div className="text-sm text-destructive bg-destructive/10 p-3 rounded-md">{error}</div>}

          <div className="space-y-2">
            <Label htmlFor="descripcion">Descripción del Incidente</Label>
            <Textarea
              id="descripcion"
              value={formData.descripcion}
              onChange={(e) => setFormData((prev) => ({ ...prev, descripcion: e.target.value }))}
              placeholder="Describe detalladamente el incidente..."
              required
              disabled={loading}
              rows={4}
            />
          </div>

          {user?.is_staff && (
            <div className="space-y-2">
              <Label htmlFor="estado">Estado</Label>
              <Select
                value={formData.estado}
                onValueChange={(value: Incidente["estado"]) => setFormData((prev) => ({ ...prev, estado: value }))}
                disabled={loading}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecciona el estado" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="abierto">Abierto</SelectItem>
                  <SelectItem value="en_proceso">En Proceso</SelectItem>
                  <SelectItem value="cerrado">Cerrado</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}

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
              ) : incident ? (
                "Actualizar"
              ) : (
                "Reportar"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
