"use client"

import { useState } from "react"
import { Header } from "@/components/layout/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { usePets } from "@/hooks/use-pets"
import { useProperties } from "@/hooks/use-properties"
import { PawPrint, Plus, Search } from "lucide-react"

export default function PetsPage() {
  const { pets, loading } = usePets()
  const { properties } = useProperties()
  const [searchTerm, setSearchTerm] = useState("")

  const filteredPets = pets.filter(
    (pet) =>
      pet.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pet.raza.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getPropertyCode = (casaId: number) => {
    const property = properties.find((p) => p.id === casaId)
    return property?.codigo || `Casa ${casaId}`
  }

  if (loading) {
    return (
      <div className="flex-1 space-y-6 p-6">
        <Header title="Mascotas" subtitle="Registro de mascotas del condominio" />
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 space-y-6 p-6">
      <div className="flex items-center justify-between">
        <Header title="Mascotas" subtitle="Registro de mascotas del condominio" />
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Registrar Mascota
        </Button>
      </div>

      <div className="flex items-center space-x-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Buscar mascotas..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {filteredPets.length === 0 ? (
        <div className="text-center py-12">
          <PawPrint className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-muted-foreground mb-2">
            {pets.length === 0 ? "No hay mascotas registradas" : "No se encontraron mascotas"}
          </h3>
          <p className="text-muted-foreground mb-4">
            {pets.length === 0 ? "Comienza registrando la primera mascota" : "Intenta ajustar la búsqueda"}
          </p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredPets.map((pet) => (
            <Card key={pet.id} className="hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-lg font-semibold flex items-center">
                  <PawPrint className="h-5 w-5 mr-2 text-primary" />
                  {pet.nombre}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Raza:</span>
                    <span className="text-sm font-medium">{pet.raza}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Casa:</span>
                    <Badge variant="outline">{getPropertyCode(pet.casa)}</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
