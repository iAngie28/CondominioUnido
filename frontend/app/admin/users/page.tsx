"use client"

import { useState } from "react"
import { Header } from "@/components/layout/header"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { UserCard } from "@/components/users/user-card"
import { UserForm } from "@/components/users/user-form"
import { RoleCard } from "@/components/roles/role-card"
import { RoleForm } from "@/components/roles/role-form"
import { useUsers, useRoles } from "@/hooks/use-users"
import { useProperties } from "@/hooks/use-properties"
import type { Perfil, Rol } from "@/lib/types"
import { Plus, Users, Shield, Search } from "lucide-react"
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

export default function UsersPage() {
  const { profiles, loading: usersLoading, createProfile, updateProfile, deleteProfile } = useUsers()
  const { roles, loading: rolesLoading, createRole, updateRole, deleteRole } = useRoles()
  const { properties } = useProperties()

  const [selectedProfile, setSelectedProfile] = useState<Perfil | null>(null)
  const [selectedRole, setSelectedRole] = useState<Rol | null>(null)
  const [showUserForm, setShowUserForm] = useState(false)
  const [showRoleForm, setShowRoleForm] = useState(false)
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)
  const [itemToDelete, setItemToDelete] = useState<{ type: "user" | "role"; id: number } | null>(null)

  // Filters
  const [userSearchTerm, setUserSearchTerm] = useState("")
  const [roleSearchTerm, setRoleSearchTerm] = useState("")

  // Filter users
  const filteredProfiles = profiles.filter((profile) =>
    `${profile.nombre} ${profile.apellido}`.toLowerCase().includes(userSearchTerm.toLowerCase()),
  )

  // Filter roles
  const filteredRoles = roles.filter((role) => role.nombre.toLowerCase().includes(roleSearchTerm.toLowerCase()))

  const handleCreateUser = () => {
    setSelectedProfile(null)
    setShowUserForm(true)
  }

  const handleCreateRole = () => {
    setSelectedRole(null)
    setShowRoleForm(true)
  }

  const handleEditUser = (profile: Perfil) => {
    setSelectedProfile(profile)
    setShowUserForm(true)
  }

  const handleEditRole = (role: Rol) => {
    setSelectedRole(role)
    setShowRoleForm(true)
  }

  const handleDeleteUser = (id: number) => {
    setItemToDelete({ type: "user", id })
    setShowDeleteDialog(true)
  }

  const handleDeleteRole = (id: number) => {
    setItemToDelete({ type: "role", id })
    setShowDeleteDialog(true)
  }

  const confirmDelete = async () => {
    if (itemToDelete) {
      if (itemToDelete.type === "user") {
        await deleteProfile(itemToDelete.id)
      } else {
        await deleteRole(itemToDelete.id)
      }
      setShowDeleteDialog(false)
      setItemToDelete(null)
    }
  }

  const handleUserFormSubmit = async (data: Omit<Perfil, "id">) => {
    if (selectedProfile) {
      return await updateProfile(selectedProfile.id, data)
    } else {
      return await createProfile(data)
    }
  }

  const handleRoleFormSubmit = async (data: Omit<Rol, "id">) => {
    if (selectedRole) {
      return await updateRole(selectedRole.id, data)
    } else {
      return await createRole(data)
    }
  }

  if (usersLoading || rolesLoading) {
    return (
      <div className="flex-1 space-y-6 p-6">
        <Header title="Usuarios y Roles" subtitle="Gestión de usuarios y permisos del sistema" />
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 space-y-6 p-6">
      <Header title="Usuarios y Roles" subtitle="Gestión de usuarios y permisos del sistema" />

      <Tabs defaultValue="users" className="space-y-6">
        <TabsList>
          <TabsTrigger value="users" className="flex items-center">
            <Users className="h-4 w-4 mr-2" />
            Usuarios
          </TabsTrigger>
          <TabsTrigger value="roles" className="flex items-center">
            <Shield className="h-4 w-4 mr-2" />
            Roles
          </TabsTrigger>
        </TabsList>

        <TabsContent value="users" className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Buscar usuarios..."
                value={userSearchTerm}
                onChange={(e) => setUserSearchTerm(e.target.value)}
                className="pl-10 w-64"
              />
            </div>
            <Button onClick={handleCreateUser}>
              <Plus className="h-4 w-4 mr-2" />
              Nuevo Usuario
            </Button>
          </div>

          {filteredProfiles.length === 0 ? (
            <div className="text-center py-12">
              <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-muted-foreground mb-2">
                {profiles.length === 0 ? "No hay usuarios registrados" : "No se encontraron usuarios"}
              </h3>
              <p className="text-muted-foreground mb-4">
                {profiles.length === 0 ? "Comienza creando el primer usuario" : "Intenta ajustar la búsqueda"}
              </p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredProfiles.map((profile) => (
                <UserCard
                  key={profile.id}
                  profile={profile}
                  roles={roles}
                  properties={properties}
                  onEdit={handleEditUser}
                  onDelete={handleDeleteUser}
                />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="roles" className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Buscar roles..."
                value={roleSearchTerm}
                onChange={(e) => setRoleSearchTerm(e.target.value)}
                className="pl-10 w-64"
              />
            </div>
            <Button onClick={handleCreateRole}>
              <Plus className="h-4 w-4 mr-2" />
              Nuevo Rol
            </Button>
          </div>

          {filteredRoles.length === 0 ? (
            <div className="text-center py-12">
              <Shield className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-muted-foreground mb-2">
                {roles.length === 0 ? "No hay roles registrados" : "No se encontraron roles"}
              </h3>
              <p className="text-muted-foreground mb-4">
                {roles.length === 0 ? "Comienza creando el primer rol" : "Intenta ajustar la búsqueda"}
              </p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredRoles.map((role) => (
                <RoleCard key={role.id} role={role} onEdit={handleEditRole} onDelete={handleDeleteRole} />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>

      <UserForm
        profile={selectedProfile}
        roles={roles}
        properties={properties}
        open={showUserForm}
        onOpenChange={setShowUserForm}
        onSubmit={handleUserFormSubmit}
      />

      <RoleForm
        role={selectedRole}
        open={showRoleForm}
        onOpenChange={setShowRoleForm}
        onSubmit={handleRoleFormSubmit}
      />

      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Estás seguro?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta acción no se puede deshacer. El {itemToDelete?.type === "user" ? "usuario" : "rol"} será eliminado
              permanentemente.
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
