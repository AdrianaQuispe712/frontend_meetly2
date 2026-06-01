import type { LoginSolicitud, LoginRespuesta } from '@/interfaces/login.interface'

const API_URL = 'http://127.0.0.1:8000/api'
const TOKEN_KEY = 'auth_token'
const USER_KEY  = 'auth_user'

export const loginService = {
  async login(credenciales: LoginSolicitud): Promise<LoginRespuesta> {
    const response = await fetch(`${API_URL}/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify(credenciales),
    })

    if (!response.ok) {
      const error = await response.json()
      const mensaje =
        error?.errors?.email?.[0] ||
        error?.message ||
        'Error al iniciar sesión.'
      throw new Error(mensaje)
    }

    const data: LoginRespuesta = await response.json()

    // Guardar token Y usuario en localStorage
    localStorage.setItem(TOKEN_KEY, data.token)
    localStorage.setItem(USER_KEY, JSON.stringify(data.user))

    return data
  },

  logout(): void {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_KEY)
  },

  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY)
  },

  getUser(): LoginRespuesta['user'] | null {
    const raw = localStorage.getItem(USER_KEY)
    return raw ? JSON.parse(raw) : null
  },

  isAuthenticated(): boolean {
    return !!localStorage.getItem(TOKEN_KEY)
  },
}