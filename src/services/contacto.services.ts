import { loginService } from './login.services'

const API_URL = 'http://127.0.0.1:8000/api'

export interface Contacto {
  id: string
  nombres: string
  apellidos: string
  telefono?: string
  celular?: string
  email?: string
}

export interface ContactoPayload {
  nombres: string
  apellidos: string
  telefono?: string
  celular?: string
  email?: string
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

export const contactoService = {
  async listar(): Promise<Contacto[]> {
    const res = await fetch(`${API_URL}/contactos`, {
      headers: headers(),
    })
    const data = await handleResponse<{ data: Contacto[] }>(res)
    return data.data
  },

  async crear(payload: ContactoPayload): Promise<Contacto> {
    const res = await fetch(`${API_URL}/contactos`, {
      method: 'POST',
      headers: headers(),
      body: JSON.stringify(payload),
    })
    const data = await handleResponse<{ data: Contacto }>(res)
    return data.data
  },

  // ✅ PATCH en lugar de PUT — apiResource usa PATCH para update
  async actualizar(id: string, payload: ContactoPayload): Promise<Contacto> {
    const res = await fetch(`${API_URL}/contactos/${id}`, {
      method: 'PATCH',
      headers: headers(),
      body: JSON.stringify(payload),
    })
    const data = await handleResponse<{ data: Contacto }>(res)
    return data.data
  },

  // ✅ El ID se pasa como string directamente (UUID)
  async eliminar(id: string): Promise<void> {
    const res = await fetch(`${API_URL}/contactos/${id}`, {
      method: 'DELETE',
      headers: headers(),
    })

    // DELETE devuelve 200 con JSON o 204 sin cuerpo — ambos son éxito
    if (!res.ok) {
      let data: any = {}
      try { data = await res.json() } catch { /* sin cuerpo */ }
      throw new Error(data?.message ?? 'Error al eliminar el contacto.')
    }
  },
}