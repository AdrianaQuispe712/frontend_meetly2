<template>
  <div class="dashboard-root">

    <!-- Sidebar -->
    <aside class="sidebar" :class="{ 'sidebar--collapsed': sidebarColapsado }">
      <div class="sidebar__top">
        <div class="sidebar__logo">
          <span class="logo-icon">⬡</span>
          <span class="logo-text" v-show="!sidebarColapsado">Meetly</span>
        </div>
        <button class="sidebar__toggle" @click="sidebarColapsado = !sidebarColapsado">
          {{ sidebarColapsado ? '→' : '←' }}
        </button>
      </div>

      <nav class="sidebar__nav">
        <a
          v-for="item in navItems"
          :key="item.name"
          class="nav-item"
          :class="{ 'nav-item--active': seccionActiva === item.name }"
          @click="seccionActiva = item.name"
        >
          <span class="nav-item__icon">{{ item.icon }}</span>
          <span class="nav-item__label" v-show="!sidebarColapsado">{{ item.label }}</span>
        </a>
      </nav>

      <div class="sidebar__footer" v-show="!sidebarColapsado">
        <div class="user-chip">
          <div class="user-chip__avatar">{{ iniciales }}</div>
          <div class="user-chip__info">
            <span class="user-chip__name">{{ usuario?.name }}</span>
            <span class="user-chip__role">{{ usuario?.role ?? 'Usuario' }}</span>
          </div>
        </div>
        <button class="btn-logout" @click="cerrarSesion" title="Cerrar sesión">⏻</button>
      </div>
    </aside>

    <!-- Main -->
    <main class="main">

      <!-- Topbar -->
      <header class="topbar">
        <div class="topbar__left">
          <h2 class="topbar__title">{{ seccionActualLabel }}</h2>
          <span class="topbar__date">{{ fechaHoy }}</span>
        </div>
        <div class="topbar__right">
          <div class="notif-btn">
            🔔
            <span class="notif-badge">3</span>
          </div>
          <div class="topbar__avatar">{{ iniciales }}</div>
        </div>
      </header>

      <!-- Contenido dinámico -->
      <div class="content">

        <!-- INICIO -->
        <template v-if="seccionActiva === 'inicio'">
          <div class="stats-grid">
            <div class="stat-card" v-for="stat in stats" :key="stat.label">
              <div class="stat-card__icon">{{ stat.icon }}</div>
              <div class="stat-card__info">
                <span class="stat-card__value">{{ stat.value }}</span>
                <span class="stat-card__label">{{ stat.label }}</span>
              </div>
              <div class="stat-card__trend" :class="stat.trend > 0 ? 'up' : 'down'">
                {{ stat.trend > 0 ? '↑' : '↓' }} {{ Math.abs(stat.trend) }}%
              </div>
            </div>
          </div>

          <div class="grid-2">
            <div class="card">
              <h3 class="card__title">Actividad reciente</h3>
              <ul class="activity-list">
                <li v-for="act in actividad" :key="act.id" class="activity-item">
                  <span class="activity-item__dot" :style="{ background: act.color }"></span>
                  <div class="activity-item__body">
                    <span class="activity-item__text">{{ act.texto }}</span>
                    <span class="activity-item__time">{{ act.tiempo }}</span>
                  </div>
                </li>
              </ul>
            </div>

            <div class="card">
              <h3 class="card__title">Próximas reuniones</h3>
              <ul class="meeting-list">
                <li v-for="meet in reuniones" :key="meet.id" class="meeting-item">
                  <div class="meeting-item__time">{{ meet.hora }}</div>
                  <div class="meeting-item__body">
                    <span class="meeting-item__title">{{ meet.titulo }}</span>
                    <span class="meeting-item__guests">{{ meet.participantes }} participantes</span>
                  </div>
                  <span class="meeting-item__badge" :class="meet.tipo">{{ meet.tipo }}</span>
                </li>
              </ul>
            </div>
          </div>
        </template>

        <!-- CALENDARIO -->
        <template v-else-if="seccionActiva === 'calendario'">
          <Calendario />
        </template>

        <!-- CONTACTOS -->
        <template v-else-if="seccionActiva === 'contactos'">
          <Contactos />
        </template>

        <!-- CITAS -->
        <template v-else-if="seccionActiva === 'citas'">
          <Citas />
        </template>

        <!-- PERFIL -->
        <template v-else-if="seccionActiva === 'perfil'">
          <div class="card profile-card">
            <div class="profile-avatar">{{ iniciales }}</div>
            <h3>{{ usuario?.name }} {{ usuario?.apellidos }}</h3>
            <p class="profile-email">{{ usuario?.email }}</p>
            <span class="profile-role">{{ usuario?.role ?? 'Usuario' }}</span>
          </div>
        </template>

        <!-- PLACEHOLDER para otras secciones -->
        <template v-else>
          <div class="card placeholder-card">
            <span class="placeholder-icon">🚧</span>
            <h3>{{ seccionActualLabel }}</h3>
            <p>Esta sección está en desarrollo.</p>
          </div>
        </template>

      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { loginService } from '../services/login.services'

// ── Importar tus componentes ──
import Calendario from '@/views/Calendario.vue'
import Contactos  from '@/views/Contactos.vue'
import Citas    from '@/views/Citas.vue'
import Usuarios from '@/views/Usuarios.vue'

const router = useRouter()

// ---- Usuario ----
interface UsuarioLocal {
  id: number
  name: string
  apellidos?: string
  email: string
  role?: string
}

const usuario = ref<UsuarioLocal | null>(null)

onMounted(() => {
  const raw = localStorage.getItem('auth_user')
  if (raw) usuario.value = JSON.parse(raw)
})

const iniciales = computed(() => {
  if (!usuario.value) return 'U'
  return (usuario.value.name?.[0] ?? '') + (usuario.value.apellidos?.[0] ?? usuario.value.name?.[1] ?? '')
})

// ---- Navegación ----
const sidebarColapsado = ref(false)
const seccionActiva = ref('inicio')

const navItems = [
  { name: 'inicio',      label: 'Inicio',      icon: '⊞' },
  { name: 'calendario',  label: 'Calendario',  icon: '📅' },
  { name: 'contactos',   label: 'Contactos',   icon: '👥' },
  { name: 'citas',     label: 'Citas',     icon: '🎯' },
  { name: 'usuarios',     label: 'Usuarios',     icon: '👥' },
  { name: 'perfil',      label: 'Mi perfil',   icon: '👤' },
]

const seccionActualLabel = computed(
  () => navItems.find(i => i.name === seccionActiva.value)?.label ?? ''
)

// ---- Fecha ----
const fechaHoy = computed(() =>
  new Date().toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' })
)

// ---- Datos de ejemplo ----
const stats = [
  { icon: '📅', label: 'Reuniones hoy',      value: '4',   trend: 12 },
  { icon: '👥', label: 'Contactos',           value: '128', trend: 5  },
  { icon: '🎯', label: 'Eventos esta semana', value: '7',   trend: -3 },
  { icon: '✅', label: 'Tareas completadas',  value: '17',  trend: 8  },
]

const actividad = [
  { id: 1, texto: 'Reunión con equipo de diseño completada', tiempo: 'Hace 10 min', color: '#818cf8' },
  { id: 2, texto: 'Nuevo contacto: Laura Gómez añadida',     tiempo: 'Hace 1h',    color: '#34d399' },
  { id: 3, texto: 'Mensaje de Carlos Ruiz recibido',         tiempo: 'Hace 2h',    color: '#f472b6' },
  { id: 4, texto: 'Reunión cancelada: Revisión de producto', tiempo: 'Ayer',       color: '#fb923c' },
]

const reuniones = [
  { id: 1, hora: '10:00', titulo: 'Sync semanal de producto', participantes: 6, tipo: 'zoom'  },
  { id: 2, hora: '12:30', titulo: 'Entrevista candidato UX',  participantes: 3, tipo: 'meet'  },
  { id: 3, hora: '15:00', titulo: 'Demo cliente - ACME Corp',  participantes: 8, tipo: 'teams' },
]

// ---- Logout ----
function cerrarSesion() {
  loginService.logout()
  router.push({ name: 'Login' })
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=Fraunces:wght@700&display=swap');

*, *::before, *::after { box-sizing: border-box; }

.dashboard-root {
  display: flex;
  min-height: 100vh;
  background: #0b0c0f;
  font-family: 'DM Sans', sans-serif;
  color: #e2e8f0;
}

/* ── Sidebar ── */
.sidebar {
  width: 240px;
  background: #0f1117;
  border-right: 1px solid rgba(255,255,255,0.06);
  display: flex;
  flex-direction: column;
  padding: 24px 16px;
  transition: width 0.25s ease;
  flex-shrink: 0;
}

.sidebar--collapsed { width: 68px; }

.sidebar__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 36px;
}

.sidebar__logo {
  display: flex;
  align-items: center;
  gap: 10px;
}

.logo-icon { font-size: 1.4rem; color: #818cf8; flex-shrink: 0; }

.logo-text {
  font-family: 'Fraunces', serif;
  font-size: 1.15rem;
  color: #f1f5f9;
  white-space: nowrap;
}

.sidebar__toggle {
  background: rgba(255,255,255,0.06);
  border: none;
  border-radius: 6px;
  color: #94a3b8;
  cursor: pointer;
  padding: 4px 8px;
  font-size: 0.75rem;
  flex-shrink: 0;
}

.sidebar__nav {
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border-radius: 10px;
  cursor: pointer;
  transition: background 0.15s;
  color: #64748b;
  text-decoration: none;
  white-space: nowrap;
  overflow: hidden;
}

.nav-item:hover { background: rgba(255,255,255,0.05); color: #cbd5e1; }
.nav-item--active { background: rgba(129,140,248,0.12); color: #818cf8; }

.nav-item__icon  { font-size: 1.1rem; flex-shrink: 0; }
.nav-item__label { font-size: 0.88rem; font-weight: 500; }

.sidebar__footer {
  display: flex;
  align-items: center;
  gap: 8px;
  padding-top: 20px;
  border-top: 1px solid rgba(255,255,255,0.06);
  margin-top: 20px;
}

.user-chip { display: flex; align-items: center; gap: 10px; flex: 1; min-width: 0; }

.user-chip__avatar {
  width: 34px; height: 34px;
  border-radius: 50%;
  background: linear-gradient(135deg, #6366f1, #a78bfa);
  display: flex; align-items: center; justify-content: center;
  font-size: 0.75rem; font-weight: 700; color: #fff;
  flex-shrink: 0; text-transform: uppercase;
}

.user-chip__info { display: flex; flex-direction: column; min-width: 0; }

.user-chip__name {
  font-size: 0.82rem; font-weight: 600; color: #e2e8f0;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}

.user-chip__role { font-size: 0.72rem; color: #64748b; text-transform: capitalize; }

.btn-logout {
  background: none; border: none; cursor: pointer;
  font-size: 1rem; color: #64748b; padding: 4px;
  transition: color 0.15s; flex-shrink: 0;
}
.btn-logout:hover { color: #f87171; }

/* ── Main ── */
.main { flex: 1; display: flex; flex-direction: column; overflow: hidden; }

/* ── Topbar ── */
.topbar {
  display: flex; align-items: center; justify-content: space-between;
  padding: 20px 32px;
  border-bottom: 1px solid rgba(255,255,255,0.06);
  background: #0b0c0f;
}

.topbar__title {
  font-family: 'Fraunces', serif;
  font-size: 1.3rem; color: #f1f5f9; margin: 0;
}

.topbar__date {
  font-size: 0.78rem; color: #475569;
  text-transform: capitalize; display: block; margin-top: 2px;
}

.topbar__right { display: flex; align-items: center; gap: 16px; }

.notif-btn { position: relative; cursor: pointer; font-size: 1.1rem; }

.notif-badge {
  position: absolute; top: -4px; right: -4px;
  background: #f87171; color: #fff;
  font-size: 0.6rem; font-weight: 700;
  border-radius: 50%; width: 14px; height: 14px;
  display: flex; align-items: center; justify-content: center;
}

.topbar__avatar {
  width: 34px; height: 34px; border-radius: 50%;
  background: linear-gradient(135deg, #6366f1, #a78bfa);
  display: flex; align-items: center; justify-content: center;
  font-size: 0.75rem; font-weight: 700; color: #fff; text-transform: uppercase;
}

/* ── Contenido ── */
.content {
  flex: 1; padding: 28px 32px;
  overflow-y: auto;
  display: flex; flex-direction: column; gap: 24px;
}

/* ── Stats ── */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 16px;
}

.stat-card {
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.07);
  border-radius: 14px; padding: 20px;
  display: flex; align-items: center; gap: 14px;
  transition: border-color 0.2s;
}
.stat-card:hover { border-color: rgba(129,140,248,0.3); }
.stat-card__icon { font-size: 1.5rem; }
.stat-card__info { display: flex; flex-direction: column; flex: 1; }
.stat-card__value { font-size: 1.5rem; font-weight: 700; color: #f1f5f9; line-height: 1; }
.stat-card__label { font-size: 0.75rem; color: #64748b; margin-top: 4px; }
.stat-card__trend { font-size: 0.75rem; font-weight: 600; padding: 3px 8px; border-radius: 20px; }
.stat-card__trend.up   { background: rgba(52,211,153,0.1);  color: #34d399; }
.stat-card__trend.down { background: rgba(248,113,113,0.1); color: #f87171; }

/* ── Grid 2 cols ── */
.grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
@media (max-width: 900px) { .grid-2 { grid-template-columns: 1fr; } }

/* ── Card ── */
.card {
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.07);
  border-radius: 14px; padding: 24px;
}
.card__title {
  font-size: 0.88rem; font-weight: 600; color: #94a3b8;
  text-transform: uppercase; letter-spacing: 0.06em; margin: 0 0 18px;
}

/* ── Activity ── */
.activity-list { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 14px; }
.activity-item { display: flex; align-items: flex-start; gap: 12px; }
.activity-item__dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; margin-top: 5px; }
.activity-item__body { display: flex; flex-direction: column; gap: 2px; }
.activity-item__text { font-size: 0.875rem; color: #cbd5e1; }
.activity-item__time { font-size: 0.75rem; color: #475569; }

/* ── Meetings ── */
.meeting-list { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 12px; }
.meeting-item {
  display: flex; align-items: center; gap: 14px;
  padding: 12px; background: rgba(255,255,255,0.03); border-radius: 10px;
}
.meeting-item__time { font-size: 0.82rem; font-weight: 700; color: #818cf8; min-width: 42px; }
.meeting-item__body { flex: 1; display: flex; flex-direction: column; gap: 2px; }
.meeting-item__title  { font-size: 0.875rem; color: #e2e8f0; }
.meeting-item__guests { font-size: 0.75rem; color: #64748b; }
.meeting-item__badge  { font-size: 0.68rem; font-weight: 600; padding: 3px 8px; border-radius: 20px; text-transform: uppercase; }
.meeting-item__badge.zoom  { background: rgba(37,99,235,0.15);  color: #60a5fa; }
.meeting-item__badge.meet  { background: rgba(52,211,153,0.15);  color: #34d399; }
.meeting-item__badge.teams { background: rgba(139,92,246,0.15);  color: #a78bfa; }

/* ── Perfil ── */
.profile-card { max-width: 400px; text-align: center; margin: 0 auto; }
.profile-avatar {
  width: 72px; height: 72px; border-radius: 50%;
  background: linear-gradient(135deg, #6366f1, #a78bfa);
  display: flex; align-items: center; justify-content: center;
  font-size: 1.5rem; font-weight: 700; color: #fff;
  margin: 0 auto 16px; text-transform: uppercase;
}
.profile-email { color: #64748b; font-size: 0.875rem; margin: 4px 0 12px; }
.profile-role {
  background: rgba(129,140,248,0.12); color: #818cf8;
  font-size: 0.78rem; font-weight: 600; padding: 4px 12px;
  border-radius: 20px; text-transform: capitalize;
}

/* ── Placeholder ── */
.placeholder-card { text-align: center; padding: 60px 24px; max-width: 400px; margin: 0 auto; }
.placeholder-icon { font-size: 2.5rem; display: block; margin-bottom: 16px; }
.placeholder-card h3 { color: #e2e8f0; margin: 0 0 8px; }
.placeholder-card p  { color: #475569; font-size: 0.875rem; margin: 0; }
</style>