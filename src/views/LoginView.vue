<template>
  <div class="login-wrapper">
    <div class="login-card">
      <div class="login-header">
        <div class="logo-mark">⬡</div>
        <h1>Bienvenido</h1>
        <p>Ingresa tus credenciales para continuar</p>
      </div>

      <form @submit.prevent="handleLogin" class="login-form">
        <div class="field" :class="{ 'field--error': errores.email }">
          <label for="email">Correo electrónico</label>
          <input
            id="email"
            v-model="form.email"
            type="email"
            placeholder="usuario@ejemplo.com"
            autocomplete="email"
            :disabled="cargando"
          />
          <span v-if="errores.email" class="field__error">{{ errores.email }}</span>
        </div>

        <div class="field" :class="{ 'field--error': errores.password }">
          <label for="password">Contraseña</label>
          <div class="input-wrapper">
            <input
              id="password"
              v-model="form.password"
              :type="mostrarPassword ? 'text' : 'password'"
              placeholder="••••••••"
              autocomplete="current-password"
              :disabled="cargando"
            />
            <button
              type="button"
              class="toggle-password"
              @click="mostrarPassword = !mostrarPassword"
              tabindex="-1"
            >
              {{ mostrarPassword ? '🙈' : '👁️' }}
            </button>
          </div>
          <span v-if="errores.password" class="field__error">{{ errores.password }}</span>
        </div>

        <p v-if="errorGeneral" class="error-general">{{ errorGeneral }}</p>

        <button type="submit" class="btn-login" :disabled="cargando">
          <span v-if="!cargando">Iniciar sesión</span>
          <span v-else class="spinner"></span>
        </button>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { loginService } from '@/services/login.services'
import type { LoginSolicitud } from '@/interfaces/login.interface'

const router = useRouter()

const form = reactive<LoginSolicitud>({
  email: '',
  password: '',
})

const errores = reactive({ email: '', password: '' })
const errorGeneral = ref('')
const cargando = ref(false)
const mostrarPassword = ref(false)

function validar(): boolean {
  errores.email = ''
  errores.password = ''

  if (!form.email) {
    errores.email = 'El correo es obligatorio.'
    return false
  }
  if (!form.password) {
    errores.password = 'La contraseña es obligatoria.'
    return false
  }
  return true
}

async function handleLogin() {
  if (!validar()) return

  cargando.value = true
  errorGeneral.value = ''

  try {
    const respuesta = await loginService.login(form)

    // Guardar datos del usuario si lo necesitas
    // userStore.setUser(respuesta.user)  // si usas Pinia

    // Redirigir al dashboard (SPA, sin recarga)
    router.push({ name: 'Dashboard' })
  } catch (error: unknown) {
    if (error instanceof Error) {
      errorGeneral.value = error.message
    } else {
      errorGeneral.value = 'Ocurrió un error inesperado.'
    }
  } finally {
    cargando.value = false
  }
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=Fraunces:wght@600&display=swap');

.login-wrapper {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #0f0f11;
  background-image:
    radial-gradient(ellipse 60% 50% at 20% 30%, rgba(99, 102, 241, 0.12) 0%, transparent 60%),
    radial-gradient(ellipse 40% 40% at 80% 70%, rgba(236, 72, 153, 0.08) 0%, transparent 55%);
  font-family: 'DM Sans', sans-serif;
}

.login-card {
  width: 100%;
  max-width: 420px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 20px;
  padding: 48px 40px;
  backdrop-filter: blur(12px);
  box-shadow: 0 32px 64px rgba(0, 0, 0, 0.5);
}

.login-header {
  text-align: center;
  margin-bottom: 36px;
}

.logo-mark {
  font-size: 2rem;
  color: #818cf8;
  margin-bottom: 16px;
  display: block;
}

h1 {
  font-family: 'Fraunces', serif;
  font-size: 1.75rem;
  color: #f8fafc;
  margin: 0 0 8px;
}

.login-header p {
  color: #94a3b8;
  font-size: 0.9rem;
  margin: 0;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

label {
  font-size: 0.8rem;
  font-weight: 500;
  color: #94a3b8;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

input {
  width: 100%;
  padding: 12px 14px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  color: #f1f5f9;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.95rem;
  transition: border-color 0.2s, background 0.2s;
  box-sizing: border-box;
}

input::placeholder { color: #475569; }

input:focus {
  outline: none;
  border-color: #818cf8;
  background: rgba(129, 140, 248, 0.06);
}

input:disabled { opacity: 0.5; cursor: not-allowed; }

.input-wrapper {
  position: relative;
}

.input-wrapper input {
  padding-right: 44px;
}

.toggle-password {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  cursor: pointer;
  font-size: 1rem;
  padding: 0;
  line-height: 1;
}

.field--error input {
  border-color: #f87171;
}

.field__error {
  font-size: 0.78rem;
  color: #f87171;
}

.error-general {
  background: rgba(248, 113, 113, 0.1);
  border: 1px solid rgba(248, 113, 113, 0.3);
  border-radius: 8px;
  color: #fca5a5;
  font-size: 0.85rem;
  padding: 10px 14px;
  margin: 0;
  text-align: center;
}

.btn-login {
  width: 100%;
  padding: 13px;
  background: #6366f1;
  border: none;
  border-radius: 10px;
  color: #fff;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s, transform 0.1s, box-shadow 0.2s;
  margin-top: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 46px;
}

.btn-login:hover:not(:disabled) {
  background: #4f46e5;
  box-shadow: 0 4px 20px rgba(99, 102, 241, 0.4);
}

.btn-login:active:not(:disabled) { transform: scale(0.99); }
.btn-login:disabled { opacity: 0.6; cursor: not-allowed; }

.spinner {
  width: 18px;
  height: 18px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: #fff;
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
}

@keyframes spin { to { transform: rotate(360deg); } }
</style>