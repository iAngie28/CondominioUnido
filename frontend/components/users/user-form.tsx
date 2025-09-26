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
import type { Perfil, Rol, Casa } from "@/lib/types"
import { Loader2 } from "lucide-react"

interface UserFormProps {
  profile?: Perfil | null
  roles: Rol[]
  properties: Casa[]
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit: (data: Omit<Perfil, "id">) => Promise<{ success: boolean; error?: string }>
}

export function UserForm({ profile, roles, properties, open, onOpenChange, onSubmit }: UserFormProps) {
  const [formData, setFormData] = useState({
    user: 1, // This would need to be handled properly in a real app
    rol: 0,
    casa: 0,
    nombre: "",
    apellido: "",
    placa: "",
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    if (profile) {
      setFormData({
        user: profile.user,
        rol: profile.rol,
        casa: profile.casa,
        nombre: profile.nombre,
        apellido: profile.apellido,
        placa: profile.placa,
      })
    } else {
      setFormData({
        user: 1,
        rol: 0,
        casa: 0,
        nombre: "",
        apellido: "",
        placa: "",
      })
    }
    setError("")
  }, [profile, open])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    const result = await onSubmit(formData)

    if (result.success) {
      onOpenChange(false)
    } else {
      setError(result.error || "Error al guardar el perfil")
    }

    setLoading(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{profile ? "Editar Usuario" : "Nuevo Usuario"}</DialogTitle>
          <DialogDescription>
            {profile ? "Modifica los datos del usuario" : "Ingresa los datos del nuevo usuario"}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <div className="text-sm text-destructive bg-destructive/10 p-3 rounded-md">{error}</div>}

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="nombre">Nombre</Label>
              <Input
                id="nombre"
                value={formData.nombre}
                onChange={(e) => setFormData((prev) => ({ ...prev, nombre: e.target.value }))}
                placeholder="Ej: Juan"
                required
                disabled={loading}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="apellido">Apellido</Label>
              <Input
                id="apellido"
                value={formData.apellido}
                onChange={(e) => setFormData((prev) => ({ ...prev, apellido: e.target.value }))}
                placeholder="Ej: Pérez"
                required
                disabled={loading}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="rol">Rol</Label>
            <Select
              value={formData.rol.toString()}
              onValueChange={(value) => setFormData((prev) => ({ ...prev, rol: Number.parseInt(value) }))}
              disabled={loading}
            >
              <SelectTrigger>
                <SelectValue placeholder="Selecciona un rol" />
              </SelectTrigger>
              <SelectContent>
                {roles.map((role) => (
                  <SelectItem key={role.id} value={role.id.toString()}>
                    {role.nombre}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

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

          <div className="space-y-2">
            <Label htmlFor="placa">Placa del Vehículo (Opcional)</Label>
            <Input
              id="placa"
              value={formData.placa}
              onChange={(e) => setFormData((prev) => ({ ...prev, placa: e.target.value }))}
              placeholder="Ej: ABC123"
              disabled={loading}
            />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={loading}>
              Cancelar
            </Button>
            <Button type="submit" disabled={loading || formData.rol === 0 || formData.casa === 0}>
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Guardando...
                </>
              ) : profile ? (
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
