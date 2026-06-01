<template>
  <div class="contactos">

    <!-- Header -->
    <div class="page-header">
      <div>
        <h2 class="page-title">Contactos</h2>
        <p class="page-sub">{{ contactos.length }} contacto{{ contactos.length !== 1 ? 's' : '' }} registrado{{ contactos.length !== 1 ? 's' : '' }}</p>
      </div>
      <button class="btn-primary" @click="abrirModalCrear">
        <span>+</span> Nuevo contacto
      </button>
    </div>

    <!-- Buscador -->
    <div class="search-bar">
      <span class="search-icon">🔍</span>
      <input
        v-model="busqueda"
        type="text"
        placeholder="Buscar por nombre, apellido o email..."
        class="search-input"
      />
    </div>

    <!-- Estado de carga -->
    <div v-if="cargando" class="estado-mensaje">
      <div class="spinner"></div>
      <span>Cargando contactos...</span>
    </div>

    <!-- Error -->
    <div v-else-if="errorLista" class="estado-error">
      {{ errorLista }}
      <button @click="cargarContactos" class="btn-reintentar">Reintentar</button>
    </div>

    <!-- Tabla -->
    <div v-else-if="contactosFiltrados.length > 0" class="tabla-wrapper">
      <table class="tabla">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Teléfono</th>
            <th>Celular</th>
            <th>Email</th>
            <th class="th-acciones">Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="c in contactosFiltrados"
            :key="c.id"
            class="tabla-row"
          >
            <td>
              <div class="contacto-nombre">
                <div class="avatar">{{ iniciales(c) }}</div>
                <div>
                  <span class="nombre-completo">{{ c.apellidos }}, {{ c.nombres }}</span>
                </div>
              </div>
            </td>
            <td class="celda-gris">{{ c.telefono || '—' }}</td>
            <td class="celda-gris">{{ c.celular || '—' }}</td>
            <td class="celda-gris">{{ c.email || '—' }}</td>
            <td>
              <div class="acciones">
                <button class="btn-icono btn-editar" @click="abrirModalEditar(c)" title="Editar">✏️</button>
                <button class="btn-icono btn-eliminar" @click="confirmarEliminar(c)" title="Eliminar">🗑️</button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Vacío -->
    <div v-else class="estado-vacio">
      <span class="vacio-icon">👥</span>
      <p>{{ busqueda ? 'Sin resultados para tu búsqueda.' : 'Aún no tienes contactos. ¡Crea el primero!' }}</p>
    </div>

    <!-- ── Modal Crear / Editar ── -->
    <Teleport to="body">
      <div v-if="modalVisible" class="modal-overlay" @click.self="cerrarModal">
        <div class="modal">
          <div class="modal-header">
            <h3>{{ modoEdicion ? 'Editar contacto' : 'Nuevo contacto' }}</h3>
            <button class="modal-close" @click="cerrarModal">✕</button>
          </div>

          <form @submit.prevent="guardar" class="modal-form">
            <div class="form-row">
              <div class="field" :class="{ 'field--error': formErrores.nombres }">
                <label>Nombres *</label>
                <input v-model="form.nombres" type="text" placeholder="Juan" :disabled="guardando" />
                <span v-if="formErrores.nombres" class="field-error">{{ formErrores.nombres }}</span>
              </div>
              <div class="field" :class="{ 'field--error': formErrores.apellidos }">
                <label>Apellidos *</label>
                <input v-model="form.apellidos" type="text" placeholder="Pérez" :disabled="guardando" />
                <span v-if="formErrores.apellidos" class="field-error">{{ formErrores.apellidos }}</span>
              </div>
            </div>

            <div class="form-row">
              <div class="field">
                <label>Teléfono</label>
                <input v-model="form.telefono" type="text" placeholder="+591 2 XXXXXXX" :disabled="guardando" />
              </div>
              <div class="field">
                <label>Celular</label>
                <input v-model="form.celular" type="text" placeholder="+591 7XXXXXXX" :disabled="guardando" />
              </div>
            </div>

            <div class="field" :class="{ 'field--error': formErrores.email }">
              <label>Email</label>
              <input v-model="form.email" type="email" placeholder="correo@ejemplo.com" :disabled="guardando" />
              <span v-if="formErrores.email" class="field-error">{{ formErrores.email }}</span>
            </div>

            <p v-if="errorGuardar" class="error-general">{{ errorGuardar }}</p>

            <div class="modal-footer">
              <button type="button" class="btn-secundario" @click="cerrarModal" :disabled="guardando">
                Cancelar
              </button>
              <button type="submit" class="btn-primary" :disabled="guardando">
                <span v-if="!guardando">{{ modoEdicion ? 'Guardar cambios' : 'Crear contacto' }}</span>
                <span v-else class="spinner sm"></span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </Teleport>

    <!-- ── Modal Confirmar Eliminar ── -->
    <Teleport to="body">
      <div v-if="modalEliminarVisible" class="modal-overlay" @click.self="modalEliminarVisible = false">
        <div class="modal modal-sm">
          <div class="modal-header">
            <h3>Eliminar contacto</h3>
            <button class="modal-close" @click="modalEliminarVisible = false">✕</button>
          </div>
          <p class="confirmar-texto">
            ¿Estás seguro de que deseas eliminar a
            <strong>{{ contactoAEliminar?.apellidos }}, {{ contactoAEliminar?.nombres }}</strong>?
            Esta acción no se puede deshacer.
          </p>
          <p v-if="errorEliminar" class="error-general">{{ errorEliminar }}</p>
          <div class="modal-footer">
            <button class="btn-secundario" @click="modalEliminarVisible = false" :disabled="eliminando">Cancelar</button>
            <button class="btn-danger" @click="ejecutarEliminar" :disabled="eliminando">
              <span v-if="!eliminando">Sí, eliminar</span>
              <span v-else class="spinner sm"></span>
            </button>
          </div>
        </div>
      </div>
    </Teleport>

  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, reactive } from 'vue'
import { contactoService, type Contacto, type ContactoPayload } from '../services/contacto.services'

// ── Lista ──
const contactos     = ref<Contacto[]>([])
const cargando      = ref(false)
const errorLista    = ref('')
const busqueda      = ref('')

async function cargarContactos() {
  cargando.value   = true
  errorLista.value = ''
  try {
    contactos.value = await contactoService.listar()
  } catch (e: unknown) {
    errorLista.value = e instanceof Error ? e.message : 'Error al cargar contactos.'
  } finally {
    cargando.value = false
  }
}

onMounted(cargarContactos)

const contactosFiltrados = computed(() => {
  const q = busqueda.value.toLowerCase()
  if (!q) return contactos.value
  return contactos.value.filter(c =>
    c.nombres.toLowerCase().includes(q) ||
    c.apellidos.toLowerCase().includes(q) ||
    (c.email ?? '').toLowerCase().includes(q)
  )
})

function iniciales(c: Contacto) {
  return (c.nombres[0] ?? '') + (c.apellidos[0] ?? '')
}

// ── Modal crear/editar ──
const modalVisible  = ref(false)
const modoEdicion   = ref(false)
const editandoId    = ref<string | null>(null)
const guardando     = ref(false)
const errorGuardar  = ref('')

const formVacio = (): ContactoPayload => ({
  nombres: '', apellidos: '', telefono: '', celular: '', email: '',
})

const form       = reactive<ContactoPayload>(formVacio())
const formErrores = reactive({ nombres: '', apellidos: '', email: '' })

function limpiarForm() {
  Object.assign(form, formVacio())
  formErrores.nombres   = ''
  formErrores.apellidos = ''
  formErrores.email     = ''
  errorGuardar.value    = ''
}

function abrirModalCrear() {
  modoEdicion.value = false
  editandoId.value  = null
  limpiarForm()
  modalVisible.value = true
}

function abrirModalEditar(c: Contacto) {
  modoEdicion.value  = true
  editandoId.value   = c.id
  limpiarForm()
  Object.assign(form, {
    nombres:   c.nombres,
    apellidos: c.apellidos,
    telefono:  c.telefono ?? '',
    celular:   c.celular  ?? '',
    email:     c.email    ?? '',
  })
  modalVisible.value = true
}

function cerrarModal() {
  if (guardando.value) return
  modalVisible.value = false
}

function validarForm(): boolean {
  let ok = true
  formErrores.nombres   = ''
  formErrores.apellidos = ''
  formErrores.email     = ''

  if (!form.nombres.trim()) {
    formErrores.nombres = 'El nombre es obligatorio.'
    ok = false
  }
  if (!form.apellidos.trim()) {
    formErrores.apellidos = 'Los apellidos son obligatorios.'
    ok = false
  }
  return ok
}

async function guardar() {
  if (!validarForm()) return
  guardando.value    = true
  errorGuardar.value = ''

  try {
    const payload: ContactoPayload = {
      nombres:   form.nombres.trim(),
      apellidos: form.apellidos.trim(),
      telefono:  form.telefono?.trim() || undefined,
      celular:   form.celular?.trim()  || undefined,
      email:     form.email?.trim()    || undefined,
    }

    if (modoEdicion.value && editandoId.value) {
      const actualizado = await contactoService.actualizar(editandoId.value, payload)
      const idx = contactos.value.findIndex(c => c.id === editandoId.value)
      if (idx !== -1) contactos.value[idx] = actualizado
    } else {
      const nuevo = await contactoService.crear(payload)
      contactos.value.push(nuevo)
    }

    modalVisible.value = false
  } catch (e: unknown) {
    errorGuardar.value = e instanceof Error ? e.message : 'Error al guardar.'
  } finally {
    guardando.value = false
  }
}

// ── Eliminar ──
const modalEliminarVisible = ref(false)
const contactoAEliminar    = ref<Contacto | null>(null)
const eliminando           = ref(false)
const errorEliminar        = ref('')

function confirmarEliminar(c: Contacto) {
  contactoAEliminar.value    = c
  errorEliminar.value        = ''
  modalEliminarVisible.value = true
}

async function ejecutarEliminar() {
  if (!contactoAEliminar.value) return
  eliminando.value    = true
  errorEliminar.value = ''

  try {
    await contactoService.eliminar(contactoAEliminar.value.id)
    contactos.value = contactos.value.filter(c => c.id !== contactoAEliminar.value!.id)
    modalEliminarVisible.value = false
  } catch (e: unknown) {
    errorEliminar.value = e instanceof Error ? e.message : 'Error al eliminar.'
  } finally {
    eliminando.value = false
  }
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=Fraunces:wght@700&display=swap');

*, *::before, *::after { box-sizing: border-box; }

.contactos {
  font-family: 'DM Sans', sans-serif;
  color: #e2e8f0;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* ── Header ── */
.page-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
}

.page-title {
  font-family: 'Fraunces', serif;
  font-size: 1.5rem;
  color: #f1f5f9;
  margin: 0 0 4px;
}

.page-sub { font-size: 0.8rem; color: #475569; margin: 0; }

/* ── Botones ── */
.btn-primary {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 18px;
  background: #6366f1;
  border: none;
  border-radius: 10px;
  color: #fff;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s, box-shadow 0.2s;
}
.btn-primary:hover:not(:disabled) {
  background: #4f46e5;
  box-shadow: 0 4px 16px rgba(99,102,241,0.35);
}
.btn-primary:disabled { opacity: 0.5; cursor: not-allowed; }

.btn-secundario {
  padding: 10px 18px;
  background: rgba(255,255,255,0.06);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 10px;
  color: #94a3b8;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.875rem;
  cursor: pointer;
  transition: background 0.15s;
}
.btn-secundario:hover:not(:disabled) { background: rgba(255,255,255,0.1); }
.btn-secundario:disabled { opacity: 0.5; cursor: not-allowed; }

.btn-danger {
  padding: 10px 18px;
  background: rgba(239,68,68,0.15);
  border: 1px solid rgba(239,68,68,0.3);
  border-radius: 10px;
  color: #f87171;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s;
  display: flex; align-items: center; justify-content: center; min-width: 100px;
}
.btn-danger:hover:not(:disabled) { background: rgba(239,68,68,0.25); }
.btn-danger:disabled { opacity: 0.5; cursor: not-allowed; }

.btn-reintentar {
  margin-left: 12px;
  background: none;
  border: 1px solid #f87171;
  border-radius: 6px;
  color: #f87171;
  padding: 4px 12px;
  cursor: pointer;
  font-size: 0.8rem;
}

/* ── Buscador ── */
.search-bar {
  display: flex;
  align-items: center;
  gap: 10px;
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 10px;
  padding: 10px 14px;
}

.search-icon { font-size: 0.9rem; flex-shrink: 0; }

.search-input {
  flex: 1;
  background: none;
  border: none;
  outline: none;
  color: #e2e8f0;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.875rem;
}
.search-input::placeholder { color: #475569; }

/* ── Tabla ── */
.tabla-wrapper {
  border-radius: 14px;
  border: 1px solid rgba(255,255,255,0.07);
  overflow: hidden;
}

.tabla {
  width: 100%;
  border-collapse: collapse;
}

.tabla thead {
  background: rgba(255,255,255,0.03);
}

.tabla th {
  padding: 12px 16px;
  text-align: left;
  font-size: 0.75rem;
  font-weight: 600;
  color: #64748b;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  border-bottom: 1px solid rgba(255,255,255,0.07);
}

.th-acciones { text-align: right; }

.tabla-row {
  border-bottom: 1px solid rgba(255,255,255,0.04);
  transition: background 0.15s;
}
.tabla-row:last-child { border-bottom: none; }
.tabla-row:hover { background: rgba(255,255,255,0.03); }

.tabla td {
  padding: 14px 16px;
  font-size: 0.875rem;
  vertical-align: middle;
}

.contacto-nombre {
  display: flex;
  align-items: center;
  gap: 12px;
}

.avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: linear-gradient(135deg, #6366f1, #a78bfa);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  font-weight: 700;
  color: #fff;
  flex-shrink: 0;
  text-transform: uppercase;
}

.nombre-completo { font-weight: 500; color: #e2e8f0; }

.celda-gris { color: #64748b; }

.acciones { display: flex; justify-content: flex-end; gap: 8px; }

.btn-icono {
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 8px;
  width: 34px;
  height: 34px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 0.85rem;
  transition: background 0.15s, border-color 0.15s;
}

.btn-editar:hover   { background: rgba(99,102,241,0.15); border-color: rgba(99,102,241,0.4); }
.btn-eliminar:hover { background: rgba(239,68,68,0.15);  border-color: rgba(239,68,68,0.4);  }

/* ── Estados ── */
.estado-mensaje {
  display: flex; align-items: center; gap: 12px;
  color: #64748b; font-size: 0.875rem; padding: 32px 0;
  justify-content: center;
}

.estado-error {
  display: flex; align-items: center;
  background: rgba(248,113,113,0.08);
  border: 1px solid rgba(248,113,113,0.2);
  border-radius: 10px;
  padding: 14px 18px;
  color: #fca5a5;
  font-size: 0.875rem;
}

.estado-vacio {
  text-align: center;
  padding: 60px 24px;
  color: #475569;
}

.vacio-icon { font-size: 2.5rem; display: block; margin-bottom: 12px; }

/* ── Spinner ── */
.spinner {
  width: 20px; height: 20px;
  border: 2px solid rgba(255,255,255,0.2);
  border-top-color: #fff;
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
  display: inline-block;
}
.spinner.sm { width: 16px; height: 16px; }
@keyframes spin { to { transform: rotate(360deg); } }

/* ── Modal ── */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.65);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;
  padding: 20px;
}

.modal {
  background: #141720;
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 18px;
  width: 100%;
  max-width: 540px;
  box-shadow: 0 32px 64px rgba(0,0,0,0.6);
}

.modal-sm { max-width: 400px; padding: 0 0 8px; }

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 22px 26px 18px;
  border-bottom: 1px solid rgba(255,255,255,0.07);
}

.modal-header h3 {
  font-family: 'Fraunces', serif;
  font-size: 1.1rem;
  color: #f1f5f9;
  margin: 0;
}

.modal-close {
  background: none;
  border: none;
  color: #64748b;
  font-size: 1rem;
  cursor: pointer;
  padding: 4px;
  line-height: 1;
  transition: color 0.15s;
}
.modal-close:hover { color: #e2e8f0; }

.modal-form {
  padding: 22px 26px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.field label {
  font-size: 0.78rem;
  font-weight: 600;
  color: #94a3b8;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.field input {
  padding: 10px 13px;
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.09);
  border-radius: 9px;
  color: #f1f5f9;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.875rem;
  transition: border-color 0.2s;
  outline: none;
}

.field input:focus { border-color: #818cf8; background: rgba(129,140,248,0.06); }
.field input:disabled { opacity: 0.5; cursor: not-allowed; }
.field--error input { border-color: #f87171; }

.field-error { font-size: 0.75rem; color: #f87171; }

.error-general {
  background: rgba(248,113,113,0.1);
  border: 1px solid rgba(248,113,113,0.25);
  border-radius: 8px;
  color: #fca5a5;
  font-size: 0.82rem;
  padding: 10px 14px;
  margin: 0;
}

.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  padding: 16px 26px 22px;
  border-top: 1px solid rgba(255,255,255,0.07);
}

.confirmar-texto {
  padding: 16px 26px 0;
  font-size: 0.875rem;
  color: #94a3b8;
  line-height: 1.6;
  margin: 0;
}

.confirmar-texto strong { color: #e2e8f0; }
</style>