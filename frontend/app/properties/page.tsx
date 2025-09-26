"use client"

import { useState } from "react"
import { Header } from "@/components/layout/header"
import { Button } from "@/components/ui/button"
import { PropertyCard } from "@/components/properties/property-card"
import { PropertyForm } from "@/components/properties/property-form"
import { PropertiesFilters } from "@/components/properties/properties-filters"
import { useProperties } from "@/hooks/use-properties"
import type { Casa } from "@/lib/types"
import { Plus, Building2 } from "lucide-react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

export default function PropertiesPage() {
  const { properties, loading, createProperty, updateProperty, deleteProperty } = useProperties()
  const [selectedProperty, setSelectedProperty] = useState<Casa | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)
  const [propertyToDelete, setPropertyToDelete] = useState<number | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  // Filter properties based on search term and status
  const filteredProperties = properties.filter((property) => {
    const matchesSearch =
      property.codigo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      property.familia.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = statusFilter === "all" || property.estado === statusFilter

    return matchesSearch && matchesStatus
  })

  const handleCreateProperty = () => {
    setSelectedProperty(null)
    setShowForm(true)
  }

  const handleEditProperty = (property: Casa) => {
    setSelectedProperty(property)
    setShowForm(true)
  }

  const handleDeleteProperty = (id: number) => {
    setPropertyToDelete(id)
    setShowDeleteDialog(true)
  }

  const confirmDelete = async () => {
    if (propertyToDelete) {
      await deleteProperty(propertyToDelete)
      setShowDeleteDialog(false)
      setPropertyToDelete(null)
    }
  }

  const handleFormSubmit = async (data: Omit<Casa, "id">) => {
    if (selectedProperty) {
      return await updateProperty(selectedProperty.id, data)
    } else {
      return await createProperty(data)
    }
  }

  const handleClearFilters = () => {
    setSearchTerm("")
    setStatusFilter("all")
  }

  if (loading) {
    return (
      <div className="flex-1 space-y-6 p-6">
        <Header title="Propiedades" subtitle="Gestión de casas y apartamentos" />
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 space-y-6 p-6">
      <div className="flex items-center justify-between">
        <Header title="Propiedades" subtitle="Gestión de casas y apartamentos" />
        <Button onClick={handleCreateProperty}>
          <Plus className="h-4 w-4 mr-2" />
          Nueva Propiedad
        </Button>
      </div>

      <PropertiesFilters
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        onClearFilters={handleClearFilters}
      />

      {filteredProperties.length === 0 ? (
        <div className="text-center py-12">
          <Building2 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-muted-foreground mb-2">
            {properties.length === 0 ? "No hay propiedades registradas" : "No se encontraron propiedades"}
          </h3>
          <p className="text-muted-foreground mb-4">
            {properties.length === 0
              ? "Comienza agregando la primera propiedad del condominio"
              : "Intenta ajustar los filtros de búsqueda"}
          </p>
          {properties.length === 0 && (
            <Button onClick={handleCreateProperty}>
              <Plus className="h-4 w-4 mr-2" />
              Crear Primera Propiedad
            </Button>
          )}
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProperties.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              onEdit={handleEditProperty}
              onDelete={handleDeleteProperty}
            />
          ))}
        </div>
      )}

      <PropertyForm
        property={selectedProperty}
        open={showForm}
        onOpenChange={setShowForm}
        onSubmit={handleFormSubmit}
      />

      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Estás seguro?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta acción no se puede deshacer. La propiedad será eliminada permanentemente.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Eliminar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
