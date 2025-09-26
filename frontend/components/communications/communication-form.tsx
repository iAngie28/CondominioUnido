"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import type { Comunicado } from "@/lib/types"
import { useAuth } from "@/hooks/use-auth"
import { Loader2 } from "lucide-react"

interface CommunicationFormProps {
  communication?: Comunicado | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit: (data: Omit<Comunicado, "id" | "fecha_creacion">) => Promise<{ success: boolean; error?: string }>
}

export function CommunicationForm({ communication, open, onOpenChange, onSubmit }: CommunicationFormProps) {
  const { user } = useAuth()
  const [formData, setFormData] = useState({
    titulo: "",
    descripcion: "",
    id_cop: user?.id || 0,
    id_adm: user?.is_staff ? user.id : 0,
    estado: "no_visto" as Comunicado["estado"],
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    if (communication) {
      setFormData({
        titulo: communication.titulo,
        descripcion: communication.descripcion,
        id_cop: communication.id_cop,
        id_adm: communication.id_adm,
        estado: communication.estado,
      })
    } else {
      setFormData({
        titulo: "",
        descripcion: "",
        id_cop: user?.is_staff ? 0 : user?.id || 0,
        id_adm: user?.is_staff ? user.id : 0,
        estado: "no_visto",
      })
    }
    setError("")
  }, [communication, user, open])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    const result = await onSubmit(formData)

    if (result.success) {
      onOpenChange(false)
    } else {
      setError(result.error || "Error al guardar el comunicado")
    }

    setLoading(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[525px]">
        <DialogHeader>
          <DialogTitle>{communication ? "Editar Comunicado" : "Nuevo Comunicado"}</DialogTitle>
          <DialogDescription>
            {communication ? "Modifica los datos del comunicado" : "Crea un nuevo comunicado para la comunidad"}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <div className="text-sm text-destructive bg-destructive/10 p-3 rounded-md">{error}</div>}

          <div className="space-y-2">
            <Label htmlFor="titulo">Título</Label>
            <Input
              id="titulo"
              value={formData.titulo}
              onChange={(e) => setFormData((prev) => ({ ...prev, titulo: e.target.value }))}
              placeholder="Ej: Reunión de Copropietarios"
              required
              disabled={loading}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="descripcion">Descripción</Label>
            <Textarea
              id="descripcion"
              value={formData.descripcion}
              onChange={(e) => setFormData((prev) => ({ ...prev, descripcion: e.target.value }))}
              placeholder="Describe el contenido del comunicado..."
              required
              disabled={loading}
              rows={4}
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
              ) : communication ? (
                "Actualizar"
              ) : (
                "Publicar"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
