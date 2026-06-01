<script setup lang="ts">
import { ref } from 'vue'

const username = ref('')
const password = ref('')
const showPassword = ref(false)
const loading = ref(false)
const error = ref('')

async function handleLogin() {
  if (!username.value || !password.value) {
    error.value = 'Por favor completa todos los campos.'
    return
  }
  error.value = ''
  loading.value = true
  await new Promise(r => setTimeout(r, 1500))
  loading.value = false
  // aquí va tu lógica de auth
}
</script>

<template>
  <div class="login-page">
    <!-- Background -->
    <div class="bg-grid"></div>
    <div class="bg-glow glow-1"></div>
    <div class="bg-glow glow-2"></div>

    <!-- Card -->
    <div class="login-card">
      <!-- Logo -->
      <div class="brand">
        <span class="logo-dot"></span>
        <span class="logo-text">meetly</span>
      </div>

      <h1 class="card-title">Bienvenido de nuevo</h1>
      <p class="card-sub">Inicia sesión para continuar con tu equipo.</p>

      <!-- Form -->
      <div class="form">
        <!-- Username -->
        <div class="field" :class="{ 'field--error': error && !username }">
          <label for="username">Usuario o email</label>
          <div class="input-wrap">
            <svg class="input-icon" viewBox="0 0 20 20" fill="none">
              <circle cx="10" cy="7" r="3.5" stroke="currentColor" stroke-width="1.5"/>
              <path d="M3 17c0-3.314 3.134-6 7-6s7 2.686 7 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
            </svg>
            <input
              id="username"
              v-model="username"
              type="text"
              placeholder="tu@email.com"
              autocomplete="username"
              @keyup.enter="handleLogin"
            />
          </div>
        </div>

        <!-- Password -->
        <div class="field" :class="{ 'field--error': error && !password }">
          <div class="label-row">
            <label for="password">Contraseña</label>
          </div>
          <div class="input-wrap">
            <svg class="input-icon" viewBox="0 0 20 20" fill="none">
              <rect x="4" y="9" width="12" height="9" rx="2" stroke="currentColor" stroke-width="1.5"/>
              <path d="M7 9V6.5a3 3 0 0 1 6 0V9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
            </svg>
            <input
              id="password"
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              placeholder="••••••••"
              autocomplete="current-password"
              @keyup.enter="handleLogin"
            />
            <button class="toggle-pw" type="button" @click="showPassword = !showPassword" :aria-label="showPassword ? 'Ocultar' : 'Mostrar'">
              <!-- Eye open -->
              <svg v-if="!showPassword" viewBox="0 0 20 20" fill="none">
                <path d="M2 10s3-6 8-6 8 6 8 6-3 6-8 6-8-6-8-6Z" stroke="currentColor" stroke-width="1.5"/>
                <circle cx="10" cy="10" r="2.5" stroke="currentColor" stroke-width="1.5"/>
              </svg>
              <!-- Eye closed -->
              <svg v-else viewBox="0 0 20 20" fill="none">
                <path d="M3 3l14 14M8.46 8.535A2.5 2.5 0 0 0 12.5 12.5M6.1 6.174C4.216 7.35 2.9 9.1 2.9 9.1s3 5.9 7.1 5.9c1.37 0 2.63-.45 3.72-1.12M10 4.1C14.1 4.1 17.1 10 17.1 10s-.68 1.34-1.9 2.6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
              </svg>
            </button>
          </div>
        </div>

        <!-- Error msg -->
        <p v-if="error" class="error-msg">
          <svg viewBox="0 0 16 16" fill="none" width="14" height="14">
            <circle cx="8" cy="8" r="7" stroke="currentColor" stroke-width="1.4"/>
            <path d="M8 5v3.5M8 10.5v.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
          </svg>
          {{ error }}
        </p>

        <!-- Submit -->
        <button class="btn-login" @click="handleLogin" :disabled="loading">
          <span v-if="!loading">Iniciar sesión</span>
          <span v-else class="spinner-wrap">
            <svg class="spinner" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="9" stroke="rgba(255,255,255,.25)" stroke-width="2.5"/>
              <path d="M21 12a9 9 0 0 1-9 9" stroke="white" stroke-width="2.5" stroke-linecap="round"/>
            </svg>
            Verificando...
          </span>
        </button>

        <!-- Divider -->
        <div class="divider"><span>o continúa con</span></div>
      </div>

      <!-- Sign up -->
      <p class="signup-prompt">
        ¿No tienes cuenta?
        <a href="#">Regístrate gratis</a>
      </p>
    </div>
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

/* ── Page ── */
.login-page {
  min-height: 100vh;
  width: 100%;
  background: #080b14;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'DM Sans', sans-serif;
  color: #e8eaf0;
  position: relative;
  overflow: hidden;
  padding: 1.5rem;
}

/* ── Background ── */
.bg-grid {
  position: fixed; inset: 0;
  background-image:
    linear-gradient(rgba(255,255,255,.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,.03) 1px, transparent 1px);
  background-size: 48px 48px;
  pointer-events: none; z-index: 0;
}
.bg-glow {
  position: fixed; border-radius: 50%;
  filter: blur(120px); pointer-events: none; z-index: 0;
}
.glow-1 {
  width: 560px; height: 560px;
  background: radial-gradient(circle, rgba(99,179,237,.13) 0%, transparent 70%);
  top: -120px; right: -80px;
}
.glow-2 {
  width: 480px; height: 480px;
  background: radial-gradient(circle, rgba(167,139,250,.11) 0%, transparent 70%);
  bottom: -100px; left: -80px;
}

/* ── Card ── */
.login-card {
  position: relative; z-index: 1;
  width: 100%; max-width: 420px;
  background: rgba(255,255,255,.03);
  border: 1px solid rgba(255,255,255,.09);
  border-radius: 20px;
  padding: 2.75rem 2.25rem;
  backdrop-filter: blur(12px);
  box-shadow:
    0 0 0 1px rgba(255,255,255,.04),
    0 32px 64px rgba(0,0,0,.4),
    0 0 80px rgba(99,179,237,.05);
  animation: fadeUp .5s ease both;
}

@keyframes fadeUp {
  from { opacity: 0; transform: translateY(18px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* ── Brand ── */
.brand {
  display: flex; align-items: center; gap: .5rem;
  margin-bottom: 2rem;
}
.logo-dot {
  width: 8px; height: 8px; background: #63b3ed;
  border-radius: 50%; box-shadow: 0 0 10px rgba(99,179,237,.8);
}
.logo-text {
  font-family: 'Instrument Serif', serif;
  font-size: 1.4rem; color: #fff; letter-spacing: -.01em;
}

/* ── Headings ── */
.card-title {
  font-family: 'Instrument Serif', serif;
  font-size: 1.9rem; font-weight: 400;
  color: #fff; letter-spacing: -.02em;
  margin-bottom: .4rem; line-height: 1.15;
}
.card-sub {
  font-size: .875rem; color: rgba(232,234,240,.4);
  font-weight: 300; margin-bottom: 2rem; line-height: 1.5;
}

/* ── Form ── */
.form { display: flex; flex-direction: column; gap: 1.25rem; }

.field { display: flex; flex-direction: column; gap: .45rem; }
label {
  font-size: .78rem; font-weight: 600;
  color: rgba(232,234,240,.5);
  text-transform: uppercase; letter-spacing: .07em;
}
.label-row {
  display: flex; align-items: center;
  justify-content: space-between;
}
.forgot {
  font-size: .78rem; color: #63b3ed;
  text-decoration: none; font-weight: 400;
  transition: color .2s;
}
.forgot:hover { color: #93c5fd; }

.input-wrap {
  position: relative; display: flex; align-items: center;
}
.input-icon {
  position: absolute; left: 12px;
  width: 17px; height: 17px;
  color: rgba(232,234,240,.25); pointer-events: none;
  flex-shrink: 0;
}

input {
  width: 100%;
  background: rgba(255,255,255,.05);
  border: 1px solid rgba(255,255,255,.1);
  border-radius: 10px;
  color: #e8eaf0;
  font-family: 'DM Sans', sans-serif;
  font-size: .9rem;
  font-weight: 400;
  padding: .75rem 1rem .75rem 2.6rem;
  outline: none;
  transition: border-color .2s, background .2s, box-shadow .2s;
}
input::placeholder { color: rgba(232,234,240,.2); }
input:focus {
  border-color: rgba(99,179,237,.5);
  background: rgba(99,179,237,.05);
  box-shadow: 0 0 0 3px rgba(99,179,237,.1);
}

.field--error input {
  border-color: rgba(248,113,113,.5);
  box-shadow: 0 0 0 3px rgba(248,113,113,.08);
}

.toggle-pw {
  position: absolute; right: 11px;
  background: none; border: none; cursor: pointer;
  color: rgba(232,234,240,.3);
  display: flex; align-items: center; padding: 4px;
  transition: color .2s;
}
.toggle-pw:hover { color: rgba(232,234,240,.7); }
.toggle-pw svg { width: 17px; height: 17px; }

/* password input needs right padding for toggle */
#password { padding-right: 2.5rem; }

/* ── Error msg ── */
.error-msg {
  display: flex; align-items: center; gap: .4rem;
  font-size: .8rem; color: #f87171;
  background: rgba(248,113,113,.08);
  border: 1px solid rgba(248,113,113,.2);
  padding: .55rem .85rem; border-radius: 8px;
  margin-top: -.25rem;
}

/* ── Login btn ── */
.btn-login {
  width: 100%; padding: .82rem;
  background: linear-gradient(135deg, #3b82f6 0%, #7c3aed 100%);
  color: #fff; font-family: 'DM Sans', sans-serif;
  font-size: .9rem; font-weight: 600;
  border: none; border-radius: 10px; cursor: pointer;
  transition: opacity .2s, transform .15s, box-shadow .2s;
  box-shadow: 0 0 28px rgba(99,102,241,.35);
  margin-top: .25rem;
}
.btn-login:hover:not(:disabled) {
  opacity: .9; transform: translateY(-1px);
  box-shadow: 0 0 38px rgba(99,102,241,.5);
}
.btn-login:active:not(:disabled) { transform: translateY(0); }
.btn-login:disabled { opacity: .7; cursor: not-allowed; }

.spinner-wrap {
  display: inline-flex; align-items: center; gap: .5rem;
}
.spinner {
  width: 17px; height: 17px;
  animation: spin .8s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }

/* ── Divider ── */
.divider {
  display: flex; align-items: center; gap: 1rem;
  color: rgba(232,234,240,.2); font-size: .78rem;
}
.divider::before, .divider::after {
  content: ''; flex: 1;
  height: 1px; background: rgba(255,255,255,.08);
}

/* ── OAuth ── */
.oauth-row { display: grid; grid-template-columns: 1fr 1fr; gap: .75rem; }
.oauth-btn {
  display: flex; align-items: center; justify-content: center; gap: .55rem;
  background: rgba(255,255,255,.05);
  border: 1px solid rgba(255,255,255,.1);
  border-radius: 10px; padding: .7rem;
  color: rgba(232,234,240,.65);
  font-family: 'DM Sans', sans-serif;
  font-size: .85rem; font-weight: 500; cursor: pointer;
  transition: background .2s, border-color .2s, color .2s;
}
.oauth-btn:hover {
  background: rgba(255,255,255,.09);
  border-color: rgba(255,255,255,.2);
  color: #e8eaf0;
}

/* ── Sign up ── */
.signup-prompt {
  text-align: center; margin-top: 1.75rem;
  font-size: .85rem; color: rgba(232,234,240,.35);
}
.signup-prompt a {
  color: #63b3ed; text-decoration: none; font-weight: 500;
  transition: color .2s;
}
.signup-prompt a:hover { color: #93c5fd; }

/* ── Responsive ── */
@media (max-width: 460px) {
  .login-card { padding: 2rem 1.5rem; border-radius: 16px; }
  .card-title { font-size: 1.65rem; }
  .oauth-row { grid-template-columns: 1fr; }
}
</style>