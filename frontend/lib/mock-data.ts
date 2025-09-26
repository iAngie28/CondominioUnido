// Mock data for development and testing
import type {
  Casa,
  Rol,
  Perfil,
  AreaComun,
  Mascota,
  Reserva,
  Incidente,
  Comunicado,
  Expensa,
  User,
  AuthResponse,
} from "./types"

// Mock Users
export const mockUsers: User[] = [
  {
    id: 1,
    username: "admin",
    email: "admin@condominio.com",
    first_name: "Admin",
    last_name: "Sistema",
    is_staff: true,
    is_active: true,
  },
  {
    id: 2,
    username: "residente1",
    email: "residente1@email.com",
    first_name: "Juan",
    last_name: "Pérez",
    is_staff: false,
    is_active: true,
  },
  {
    id: 3,
    username: "residente2",
    email: "residente2@email.com",
    first_name: "María",
    last_name: "González",
    is_staff: false,
    is_active: true,
  },
]

// Mock Properties
export const mockProperties: Casa[] = [
  { id: 1, codigo: "A-101", familia: "Familia Pérez", estado: "ocupada", area_m2: "85.5" },
  { id: 2, codigo: "A-102", familia: "Familia González", estado: "ocupada", area_m2: "92.0" },
  { id: 3, codigo: "A-103", familia: "", estado: "desocupada", area_m2: "85.5" },
  { id: 4, codigo: "B-201", familia: "Familia Rodríguez", estado: "ocupada", area_m2: "110.0" },
  { id: 5, codigo: "B-202", familia: "", estado: "mantenimiento", area_m2: "110.0" },
]

// Mock Roles
export const mockRoles: Rol[] = [
  { id: 1, nombre: "Administrador", permisos: "all" },
  { id: 2, nombre: "Residente", permisos: "read,create_incident,create_reservation" },
  { id: 3, nombre: "Portero", permisos: "read,manage_invitations" },
]

// Mock Profiles
export const mockProfiles: Perfil[] = [
  { id: 1, user: 1, rol: 1, casa: 1, nombre: "Admin", apellido: "Sistema", placa: "ADM001" },
  { id: 2, user: 2, rol: 2, casa: 1, nombre: "Juan", apellido: "Pérez", placa: "ABC123" },
  { id: 3, user: 3, rol: 2, casa: 2, nombre: "María", apellido: "González", placa: "XYZ789" },
]

// Mock Common Areas
export const mockCommonAreas: AreaComun[] = [
  { id: 1, nombre: "Piscina", estado: "activo", monto: "50000" },
  { id: 2, nombre: "Salón Social", estado: "activo", monto: "80000" },
  { id: 3, nombre: "Cancha de Tenis", estado: "mantenimiento", monto: "30000" },
  { id: 4, nombre: "Gimnasio", estado: "activo", monto: "25000" },
]

// Mock Pets
export const mockPets: Mascota[] = [
  { id: 1, nombre: "Max", raza: "Golden Retriever", casa: 1 },
  { id: 2, nombre: "Luna", raza: "Labrador", casa: 2 },
  { id: 3, nombre: "Rocky", raza: "Bulldog", casa: 1 },
]

// Mock Reservations
export const mockReservations: Reserva[] = [
  { id: 1, fecha: "2024-01-15", hora_inicio: "10:00", hora_salida: "12:00", area_comun: 1, id_cop: 2, id_adm: null },
  { id: 2, fecha: "2024-01-16", hora_inicio: "14:00", hora_salida: "16:00", area_comun: 2, id_cop: 3, id_adm: 1 },
  { id: 3, fecha: "2024-01-20", hora_inicio: "09:00", hora_salida: "11:00", area_comun: 4, id_cop: 2, id_adm: null },
]

// Mock Incidents
export const mockIncidents: Incidente[] = [
  {
    id: 1,
    descripcion: "Fuga de agua en el apartamento A-101",
    estado: "abierto",
    fecha_creacion: "2024-01-10T10:30:00Z",
    id_user: 2,
    id_adm: null,
  },
  {
    id: 2,
    descripcion: "Ruido excesivo en horas nocturnas",
    estado: "en_proceso",
    fecha_creacion: "2024-01-12T22:15:00Z",
    id_user: 3,
    id_adm: 1,
  },
  {
    id: 3,
    descripcion: "Problema con el ascensor",
    estado: "cerrado",
    fecha_creacion: "2024-01-08T14:20:00Z",
    id_user: 2,
    id_adm: 1,
  },
]

// Mock Communications
export const mockCommunications: Comunicado[] = [
  {
    id: 1,
    titulo: "Mantenimiento de la piscina",
    descripcion: "Se realizará mantenimiento de la piscina el próximo lunes",
    fecha_creacion: "2024-01-10T09:00:00Z",
    id_cop: 2,
    id_adm: 1,
    estado: "no_visto",
  },
  {
    id: 2,
    titulo: "Reunión de copropietarios",
    descripcion: "Reunión mensual programada para el 25 de enero",
    fecha_creacion: "2024-01-12T16:30:00Z",
    id_cop: 3,
    id_adm: 1,
    estado: "visto",
  },
  {
    id: 3,
    titulo: "Nuevas normas de convivencia",
    descripcion: "Se han actualizado las normas de convivencia del conjunto",
    fecha_creacion: "2024-01-14T11:00:00Z",
    id_cop: 2,
    id_adm: 1,
    estado: "no_visto",
  },
]

// Mock Expenses
export const mockExpenses: Expensa[] = [
  { id: 1, id_cop: 2, casa: 1, monto: "150000", mes: "enero", estado: "pagada", descuento: "0", ano: 2024 },
  { id: 2, id_cop: 3, casa: 2, monto: "165000", mes: "enero", estado: "pendiente", descuento: "15000", ano: 2024 },
  { id: 3, id_cop: 2, casa: 1, monto: "150000", mes: "diciembre", estado: "vencida", descuento: "0", ano: 2023 },
  { id: 4, id_cop: 4, casa: 4, monto: "180000", mes: "enero", estado: "pendiente", descuento: "0", ano: 2024 },
]

// Mock Auth Response
export const mockAuthResponse: AuthResponse = {
  access: "mock-jwt-token-12345",
  refresh: "mock-refresh-token-67890",
  user: mockUsers[0],
}

// Helper function to simulate API delay
export const simulateDelay = (ms = 500) => new Promise((resolve) => setTimeout(resolve, ms))

// Helper function to generate new IDs
export const generateId = () => Math.floor(Math.random() * 10000) + 1000
