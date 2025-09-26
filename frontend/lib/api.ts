// API configuration and utilities for condominium management system
import * as mockData from "./mock-data"

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1"
const USE_MOCK_DATA = process.env.NEXT_PUBLIC_USE_MOCK_DATA === "true"

export interface ApiResponse<T> {
  data?: T
  error?: string
  status: number
}

class ApiClient {
  private baseURL: string
  private token: string | null = null
  private useMockData: boolean

  constructor(baseURL: string, useMockData = false) {
    this.baseURL = baseURL
    this.useMockData = useMockData
    // Get token from localStorage if available
    if (typeof window !== "undefined") {
      this.token = localStorage.getItem("auth_token")
    }
  }

  setToken(token: string) {
    this.token = token
    if (typeof window !== "undefined") {
      localStorage.setItem("auth_token", token)
    }
  }

  clearToken() {
    this.token = null
    if (typeof window !== "undefined") {
      localStorage.removeItem("auth_token")
    }
  }

  private async handleMockRequest<T>(endpoint: string, method: string, data?: any): Promise<ApiResponse<T>> {
    await mockData.simulateDelay()

    // Authentication endpoints
    if (endpoint === "/auth/login/" && method === "POST") {
      if (data.username === "admin" && data.password === "admin") {
        return { data: mockData.mockAuthResponse as T, status: 200 }
      }
      return { error: "Credenciales inválidas", status: 401 }
    }

    if (endpoint === "/auth/user/" && method === "GET") {
      return { data: mockData.mockUsers[0] as T, status: 200 }
    }

    // Properties endpoints
    if (endpoint === "/casas/" && method === "GET") {
      return { data: mockData.mockProperties as T, status: 200 }
    }
    if (endpoint === "/casas/" && method === "POST") {
      const newProperty = { ...data, id: mockData.generateId() }
      mockData.mockProperties.push(newProperty)
      return { data: newProperty as T, status: 201 }
    }

    // Roles endpoints
    if (endpoint === "/roles/" && method === "GET") {
      return { data: mockData.mockRoles as T, status: 200 }
    }
    if (endpoint === "/roles/" && method === "POST") {
      const newRole = { ...data, id: mockData.generateId() }
      mockData.mockRoles.push(newRole)
      return { data: newRole as T, status: 201 }
    }

    // Profiles endpoints
    if (endpoint === "/perfiles/" && method === "GET") {
      return { data: mockData.mockProfiles as T, status: 200 }
    }
    if (endpoint === "/perfiles/" && method === "POST") {
      const newProfile = { ...data, id: mockData.generateId() }
      mockData.mockProfiles.push(newProfile)
      return { data: newProfile as T, status: 201 }
    }

    // Common areas endpoints
    if (endpoint === "/areas-comunes/" && method === "GET") {
      return { data: mockData.mockCommonAreas as T, status: 200 }
    }

    // Pets endpoints
    if (endpoint === "/mascotas/" && method === "GET") {
      return { data: mockData.mockPets as T, status: 200 }
    }
    if (endpoint === "/mascotas/" && method === "POST") {
      const newPet = { ...data, id: mockData.generateId() }
      mockData.mockPets.push(newPet)
      return { data: newPet as T, status: 201 }
    }

    // Reservations endpoints
    if (endpoint === "/reservas/" && method === "GET") {
      return { data: mockData.mockReservations as T, status: 200 }
    }
    if (endpoint === "/reservas/" && method === "POST") {
      const newReservation = { ...data, id: mockData.generateId() }
      mockData.mockReservations.push(newReservation)
      return { data: newReservation as T, status: 201 }
    }

    // Incidents endpoints
    if (endpoint === "/incidentes/" && method === "GET") {
      return { data: mockData.mockIncidents as T, status: 200 }
    }
    if (endpoint === "/incidentes/" && method === "POST") {
      const newIncident = { ...data, id: mockData.generateId(), fecha_creacion: new Date().toISOString() }
      mockData.mockIncidents.push(newIncident)
      return { data: newIncident as T, status: 201 }
    }

    // Communications endpoints
    if (endpoint === "/comunicados/" && method === "GET") {
      return { data: mockData.mockCommunications as T, status: 200 }
    }
    if (endpoint === "/comunicados/" && method === "POST") {
      const newCommunication = { ...data, id: mockData.generateId(), fecha_creacion: new Date().toISOString() }
      mockData.mockCommunications.push(newCommunication)
      return { data: newCommunication as T, status: 201 }
    }

    // Expenses endpoints
    if (endpoint === "/expensas/" && method === "GET") {
      return { data: mockData.mockExpenses as T, status: 200 }
    }
    if (endpoint === "/expensas/" && method === "POST") {
      const newExpense = { ...data, id: mockData.generateId() }
      mockData.mockExpenses.push(newExpense)
      return { data: newExpense as T, status: 201 }
    }

    // Handle PATCH and DELETE operations
    if (method === "PATCH" || method === "DELETE") {
      const idMatch = endpoint.match(/\/(\d+)\//)
      if (idMatch) {
        const id = Number.parseInt(idMatch[1])
        if (method === "DELETE") {
          return { status: 204 } as ApiResponse<T>
        } else {
          // Return updated item for PATCH
          return { data: { ...data, id } as T, status: 200 }
        }
      }
    }

    return { error: "Endpoint not found", status: 404 }
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
    if (this.useMockData) {
      return this.handleMockRequest<T>(
        endpoint,
        options.method || "GET",
        options.body ? JSON.parse(options.body as string) : undefined,
      )
    }

    const url = `${this.baseURL}${endpoint}`
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    }

    // Add any additional headers
    if (options.headers) {
      Object.assign(headers, options.headers)
    }

    if (this.token) {
      headers.Authorization = `Bearer ${this.token}`
    }

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      })

      const data = await response.json()

      if (!response.ok) {
        return {
          error: data.message || "An error occurred",
          status: response.status,
        }
      }

      return {
        data,
        status: response.status,
      }
    } catch (error) {
      return {
        error: error instanceof Error ? error.message : "Network error",
        status: 0,
      }
    }
  }

  // Generic CRUD methods
  async get<T>(endpoint: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: "GET" })
  }

  async post<T>(endpoint: string, data: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: "POST",
      body: JSON.stringify(data),
    })
  }

  async put<T>(endpoint: string, data: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: "PUT",
      body: JSON.stringify(data),
    })
  }

  async patch<T>(endpoint: string, data: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: "PATCH",
      body: JSON.stringify(data),
    })
  }

  async delete<T>(endpoint: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: "DELETE" })
  }
}

export const apiClient = new ApiClient(API_BASE_URL, USE_MOCK_DATA)
