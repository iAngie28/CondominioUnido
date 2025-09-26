"use client"

import { useState } from "react"
import { Header } from "@/components/layout/header"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CommunicationCard } from "@/components/communications/communication-card"
import { CommunicationForm } from "@/components/communications/communication-form"
import { IncidentCard } from "@/components/incidents/incident-card"
import { IncidentForm } from "@/components/incidents/incident-form"
import { useCommunications, useIncidents } from "@/hooks/use-communications"
import type { Comunicado, Incidente } from "@/lib/types"
import { Plus, MessageSquare, AlertTriangle, Search, Filter, X } from "lucide-react"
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

export default function CommunicationsPage() {
  const {
    communications,
    loading: commLoading,
    createCommunication,
    updateCommunication,
    markAsRead,
    deleteCommunication,
  } = useCommunications()
  const { incidents, loading: incLoading, createIncident, updateIncident, deleteIncident } = useIncidents()

  const [selectedCommunication, setSelectedCommunication] = useState<Comunicado | null>(null)
  const [selectedIncident, setSelectedIncident] = useState<Incidente | null>(null)
  const [showCommForm, setShowCommForm] = useState(false)
  const [showIncidentForm, setShowIncidentForm] = useState(false)
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)
  const [itemToDelete, setItemToDelete] = useState<{ type: "communication" | "incident"; id: number } | null>(null)

  // Filters
  const [commSearchTerm, setCommSearchTerm] = useState("")
  const [commStatusFilter, setCommStatusFilter] = useState("all")
  const [incidentSearchTerm, setIncidentSearchTerm] = useState("")
  const [incidentStatusFilter, setIncidentStatusFilter] = useState("all")

  // Filter communications
  const filteredCommunications = communications.filter((comm) => {
    const matchesSearch =
      comm.titulo.toLowerCase().includes(commSearchTerm.toLowerCase()) ||
      comm.descripcion.toLowerCase().includes(commSearchTerm.toLowerCase())
    const matchesStatus = commStatusFilter === "all" || comm.estado === commStatusFilter
    return matchesSearch && matchesStatus
  })

  // Filter incidents
  const filteredIncidents = incidents.filter((incident) => {
    const matchesSearch = incident.descripcion.toLowerCase().includes(incidentSearchTerm.toLowerCase())
    const matchesStatus = incidentStatusFilter === "all" || incident.estado === incidentStatusFilter
    return matchesSearch && matchesStatus
  })

  const handleCreateCommunication = () => {
    setSelectedCommunication(null)
    setShowCommForm(true)
  }

  const handleCreateIncident = () => {
    setSelectedIncident(null)
    setShowIncidentForm(true)
  }

  const handleEditCommunication = (communication: Comunicado) => {
    setSelectedCommunication(communication)
    setShowCommForm(true)
  }

  const handleEditIncident = (incident: Incidente) => {
    setSelectedIncident(incident)
    setShowIncidentForm(true)
  }

  const handleDeleteCommunication = (id: number) => {
    setItemToDelete({ type: "communication", id })
    setShowDeleteDialog(true)
  }

  const handleDeleteIncident = (id: number) => {
    setItemToDelete({ type: "incident", id })
    setShowDeleteDialog(true)
  }

  const confirmDelete = async () => {
    if (itemToDelete) {
      if (itemToDelete.type === "communication") {
        await deleteCommunication(itemToDelete.id)
      } else {
        await deleteIncident(itemToDelete.id)
      }
      setShowDeleteDialog(false)
      setItemToDelete(null)
    }
  }

  const handleCommFormSubmit = async (data: Omit<Comunicado, "id" | "fecha_creacion">) => {
    if (selectedCommunication) {
      return await updateCommunication(selectedCommunication.id, data)
    } else {
      return await createCommunication(data)
    }
  }

  const handleIncidentFormSubmit = async (data: Omit<Incidente, "id" | "fecha_creacion">) => {
    if (selectedIncident) {
      return await updateIncident(selectedIncident.id, data)
    } else {
      return await createIncident(data)
    }
  }

  const clearCommFilters = () => {
    setCommSearchTerm("")
    setCommStatusFilter("all")
  }

  const clearIncidentFilters = () => {
    setIncidentSearchTerm("")
    setIncidentStatusFilter("all")
  }

  if (commLoading || incLoading) {
    return (
      <div className="flex-1 space-y-6 p-6">
        <Header title="Comunicaciones" subtitle="Comunicados e incidentes de la comunidad" />
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 space-y-6 p-6">
      <Header title="Comunicaciones" subtitle="Comunicados e incidentes de la comunidad" />

      <Tabs defaultValue="communications" className="space-y-6">
        <TabsList>
          <TabsTrigger value="communications" className="flex items-center">
            <MessageSquare className="h-4 w-4 mr-2" />
            Comunicados
          </TabsTrigger>
          <TabsTrigger value="incidents" className="flex items-center">
            <AlertTriangle className="h-4 w-4 mr-2" />
            Incidentes
          </TabsTrigger>
        </TabsList>

        <TabsContent value="communications" className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Buscar comunicados..."
                  value={commSearchTerm}
                  onChange={(e) => setCommSearchTerm(e.target.value)}
                  className="pl-10 w-64"
                />
              </div>
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-muted-foreground" />
                <Select value={commStatusFilter} onValueChange={setCommStatusFilter}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos</SelectItem>
                    <SelectItem value="visto">Leídos</SelectItem>
                    <SelectItem value="no_visto">No leídos</SelectItem>
                  </SelectContent>
                </Select>
                {(commSearchTerm || commStatusFilter !== "all") && (
                  <Button variant="outline" size="sm" onClick={clearCommFilters}>
                    <X className="h-4 w-4 mr-1" />
                    Limpiar
                  </Button>
                )}
              </div>
            </div>
            <Button onClick={handleCreateCommunication}>
              <Plus className="h-4 w-4 mr-2" />
              Nuevo Comunicado
            </Button>
          </div>

          {filteredCommunications.length === 0 ? (
            <div className="text-center py-12">
              <MessageSquare className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-muted-foreground mb-2">
                {communications.length === 0 ? "No hay comunicados" : "No se encontraron comunicados"}
              </h3>
              <p className="text-muted-foreground mb-4">
                {communications.length === 0
                  ? "Comienza creando el primer comunicado"
                  : "Intenta ajustar los filtros de búsqueda"}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredCommunications.map((communication) => (
                <CommunicationCard
                  key={communication.id}
                  communication={communication}
                  onMarkAsRead={markAsRead}
                  onEdit={handleEditCommunication}
                  onDelete={handleDeleteCommunication}
                />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="incidents" className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Buscar incidentes..."
                  value={incidentSearchTerm}
                  onChange={(e) => setIncidentSearchTerm(e.target.value)}
                  className="pl-10 w-64"
                />
              </div>
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-muted-foreground" />
                <Select value={incidentStatusFilter} onValueChange={setIncidentStatusFilter}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos</SelectItem>
                    <SelectItem value="abierto">Abiertos</SelectItem>
                    <SelectItem value="en_proceso">En Proceso</SelectItem>
                    <SelectItem value="cerrado">Cerrados</SelectItem>
                  </SelectContent>
                </Select>
                {(incidentSearchTerm || incidentStatusFilter !== "all") && (
                  <Button variant="outline" size="sm" onClick={clearIncidentFilters}>
                    <X className="h-4 w-4 mr-1" />
                    Limpiar
                  </Button>
                )}
              </div>
            </div>
            <Button onClick={handleCreateIncident}>
              <Plus className="h-4 w-4 mr-2" />
              Reportar Incidente
            </Button>
          </div>

          {filteredIncidents.length === 0 ? (
            <div className="text-center py-12">
              <AlertTriangle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-muted-foreground mb-2">
                {incidents.length === 0 ? "No hay incidentes reportados" : "No se encontraron incidentes"}
              </h3>
              <p className="text-muted-foreground mb-4">
                {incidents.length === 0
                  ? "Los incidentes aparecerán aquí cuando sean reportados"
                  : "Intenta ajustar los filtros de búsqueda"}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredIncidents.map((incident) => (
                <IncidentCard
                  key={incident.id}
                  incident={incident}
                  onEdit={handleEditIncident}
                  onDelete={handleDeleteIncident}
                />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>

      <CommunicationForm
        communication={selectedCommunication}
        open={showCommForm}
        onOpenChange={setShowCommForm}
        onSubmit={handleCommFormSubmit}
      />

      <IncidentForm
        incident={selectedIncident}
        open={showIncidentForm}
        onOpenChange={setShowIncidentForm}
        onSubmit={handleIncidentFormSubmit}
      />

      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Estás seguro?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta acción no se puede deshacer. El {itemToDelete?.type === "communication" ? "comunicado" : "incidente"}{" "}
              será eliminado permanentemente.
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
