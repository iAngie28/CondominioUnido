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
import type { Rol } from "@/lib/types"
import { Loader2 } from "lucide-react"

interface RoleFormProps {
  role?: Rol | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit: (data: Omit<Rol, "id">) => Promise<{ success: boolean; error?: string }>
}

export function RoleForm({ role, open, onOpenChange, onSubmit }: RoleFormProps) {
  const [formData, setFormData] = useState({
    nombre: "",
    permisos: "",
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    if (role) {
      setFormData({
        nombre: role.nombre,
        permisos: role.permisos,
      })
    } else {
      setFormData({
        nombre: "",
        permisos: "",
      })
    }
    setError("")
  }, [role, open])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    const result = await onSubmit(formData)

    if (result.success) {
      onOpenChange(false)
    } else {
      setError(result.error || "Error al guardar el rol")
    }

    setLoading(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{role ? "Editar Rol" : "Nuevo Rol"}</DialogTitle>
          <DialogDescription>
            {role ? "Modifica los datos del rol" : "Crea un nuevo rol con permisos específicos"}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <div className="text-sm text-destructive bg-destructive/10 p-3 rounded-md">{error}</div>}

          <div className="space-y-2">
            <Label htmlFor="nombre">Nombre del Rol</Label>
            <Input
              id="nombre"
              value={formData.nombre}
              onChange={(e) => setFormData((prev) => ({ ...prev, nombre: e.target.value }))}
              placeholder="Ej: Copropietario, Administrador"
              required
              disabled={loading}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="permisos">Permisos</Label>
            <Textarea
              id="permisos"
              value={formData.permisos}
              onChange={(e) => setFormData((prev) => ({ ...prev, permisos: e.target.value }))}
              placeholder="Ej: ver_comunicados,crear_reservas,reportar_incidentes"
              rows={3}
              disabled={loading}
            />
            <p className="text-xs text-muted-foreground">Separa los permisos con comas</p>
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
              ) : role ? (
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
