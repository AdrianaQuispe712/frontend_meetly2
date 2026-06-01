// interfaces/citas.interfaces.ts

export type CitaStatus = 'AGENDADO' | 'COMPLETADO' | 'CANCELADO'

export interface EventType {
  id: number
  nombre: string
  color?: string
}

export interface Contacto {
  id: number
  nombre: string
  email?: string
}

export interface Cita {
  id: number
  razon: string
  fecha_inicio: string // 'Y-m-d'
  fecha_fin: string | null
  hora: string // 'HH:MM'
  status: CitaStatus
  descripcion: string | null
  ubicacion: string | null
  event_type: EventType | null
  contactos: Contacto[]
  created_at: string
}

// ── Payloads ──────────────────────────────────────────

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

export interface UpdateStatusPayload {
  status: CitaStatus
}

// ── API response wrapper ──────────────────────────────

export interface PaginatedResponse<T> {
  data: T[]
  meta: {
    current_page: number
    last_page: number
    per_page: number
    total: number
  }
}
