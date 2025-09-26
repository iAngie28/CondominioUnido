"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/layout/header"
import { IncidentForm } from "@/components/incidents/incident-form"
import { useIncidents } from "@/hooks/use-communications"
import type { Incidente } from "@/lib/types"

export default function NewIncidentPage() {
  const router = useRouter()
  const { createIncident } = useIncidents()
  const [showForm, setShowForm] = useState(true)

  const handleFormSubmit = async (data: Omit<Incidente, "id" | "fecha_creacion">) => {
    const result = await createIncident(data)
    if (result.success) {
      router.push("/communications?tab=incidents")
    }
    return result
  }

  const handleFormClose = () => {
    router.push("/communications")
  }

  return (
    <div className="flex-1 space-y-6 p-6">
      <Header title="Reportar Incidente" subtitle="Describe el problema que deseas reportar" />

      <IncidentForm open={showForm} onOpenChange={handleFormClose} onSubmit={handleFormSubmit} />
    </div>
  )
}
