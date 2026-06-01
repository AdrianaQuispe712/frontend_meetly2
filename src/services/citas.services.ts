import { loginService } from './login.services'

const API_URL = 'http://127.0.0.1:8000/api'

export type CitaStatus = 'AGENDADO' | 'COMPLETADO' | 'CANCELADO'

export interface EventType {
  id: number
  nombre: string
  color?: string
}

export interface ContactoCita {
  id: number
  nombre: string
  email?: string
}

export interface Cita {
  id: number
  razon: string
  fecha_inicio: string
  fecha_fin: string | null
  hora: string
  status: CitaStatus
  descripcion: string | null
  ubicacion: string | null
  event_type: EventType | null
  contactos: ContactoCita[]
  created_at: string
}

export interface StoreCitaPayload {
  razon: string
  fecha_inicio: string
  fecha_fin?: string | null
  hora: string
  descripcion?: string | null
  ubicacion?: string | null
  event_type_id?: number | null
  contactos?: number[]
}

export interface UpdateCitaPayload extends Partial<StoreCitaPayload> {
  status?: CitaStatus
}

export interface PaginatedResponse<T> {
  data: T[]
  meta: {
    current_page: number
    last_page: number
    per_page: number
    total: number
  }
}

function headers() {
  return {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    'Authorization': `Bearer ${loginService.getToken()}`,
  }
}

async function handleResponse<T>(res: Response): Promise<T> {
  let data: any = {}
  try {
    data = await res.json()
  } catch {
    data = {}
  }

  if (!res.ok) {
    const primerError = Array.isArray(data?.errors)
      ? data.errors[0]
      : Object.values(data?.errors ?? {})[0]

    const mensaje =
      (Array.isArray(primerError) ? primerError[0] : primerError) ||
      data?.message ||
      'Error en la solicitud.'

    throw new Error(mensaje as string)
  }

  return data as T
}

export const citaService = {
  async listar(): Promise<Cita[]> {
    const res = await fetch(`${API_URL}/citas`, {
      headers: headers(),
    })
    const data = await handleResponse<PaginatedResponse<Cita>>(res)
    return data.data
  },

  async obtener(id: number): Promise<Cita> {
    const res = await fetch(`${API_URL}/citas/${id}`, {
      headers: headers(),
    })
    const data = await handleResponse<{ data: Cita }>(res)
    return data.data
  },

  async crear(payload: StoreCitaPayload): Promise<Cita> {
    const res = await fetch(`${API_URL}/citas`, {
      method: 'POST',
      headers: headers(),
      body: JSON.stringify(payload),
    })
    const data = await handleResponse<{ data: Cita }>(res)
    return data.data
  },

  async actualizar(id: number, payload: UpdateCitaPayload): Promise<Cita> {
    const res = await fetch(`${API_URL}/citas/${id}`, {
      method: 'PUT',
      headers: headers(),
      body: JSON.stringify(payload),
    })
    const data = await handleResponse<{ data: Cita }>(res)
    return data.data
  },

  async actualizarStatus(id: number, status: CitaStatus): Promise<Cita> {
    const res = await fetch(`${API_URL}/citas/${id}/status`, {
      method: 'PATCH',
      headers: headers(),
      body: JSON.stringify({ status }),
    })
    const data = await handleResponse<{ data: Cita }>(res)
    return data.data
  },

  async eliminar(id: number): Promise<void> {
    const res = await fetch(`${API_URL}/citas/${id}`, {
      method: 'DELETE',
      headers: headers(),
    })

    if (!res.ok) {
      let data: any = {}
      try { data = await res.json() } catch { /* sin cuerpo */ }
      throw new Error(data?.message ?? 'Error al eliminar la cita.')
    }
  },
}