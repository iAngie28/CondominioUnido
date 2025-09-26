// TypeScript interfaces for the condominium management system

export interface Casa {
  id: number
  codigo: string
  familia: string
  estado: "ocupada" | "desocupada" | "mantenimiento"
  area_m2: string
}

export interface Rol {
  id: number
  nombre: string
  permisos: string
}

export interface Perfil {
  id: number
  user: number
  rol: number
  casa: number
  nombre: string
  apellido: string
  placa: string
}

export interface AreaComun {
  id: number
  nombre: string
  estado: "activo" | "inactivo" | "mantenimiento"
  monto: string
}

export interface Mascota {
  id: number
  nombre: string
  raza: string
  casa: number
}

export interface ConfiguracionGeneral {
  id: number
  descuento_pago_anual: string
}

export interface Reserva {
  id: number
  fecha: string
  hora_inicio: string
  hora_salida: string
  area_comun: number
  id_cop: number
  id_adm: number | null
}

export interface Incidente {
  id: number
  descripcion: string
  estado: "abierto" | "en_proceso" | "cerrado"
  fecha_creacion: string
  id_user: number
  id_adm: number | null
}

export interface Invitacion {
  id: number
  id_guardia: number | null
  casa: number
  nombre: string
  cedula: string
  fecha_desde: string
  estado: "pendiente" | "aprobada" | "rechazada" | "vencida"
  placa: string
}

export interface Comunicado {
  id: number
  titulo: string
  descripcion: string
  fecha_creacion: string
  id_cop: number
  id_adm: number
  estado: "visto" | "no_visto"
}

export interface Expensa {
  id: number
  id_cop: number
  casa: number
  monto: string
  mes: string
  estado: "pendiente" | "pagada" | "vencida"
  descuento: string
  ano: number
}

export interface User {
  id: number
  username: string
  email: string
  first_name: string
  last_name: string
  is_staff: boolean
  is_active: boolean
}

export interface AuthResponse {
  access: string
  refresh: string
  user: User
}
