<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { citaService } from '@/services/citas.services'
import type { Cita, CitaStatus, StoreCitaPayload } from '@/services/citas.services'

// ── State ─────────────────────────────────────────────────────────
const citas = ref<Cita[]>([])
const loading = ref(true)
const error = ref('')
const filterTab = ref<'TODAS' | CitaStatus>('TODAS')
const showModal = ref(false)
const saving = ref(false)
const formError = ref('')
const editingId = ref<number | null>(null)
const confirmDel = ref<number | null>(null)
const deleting = ref(false)

const emptyForm = (): StoreCitaPayload => ({
    razon: '',
    fecha_inicio: '',
    fecha_fin: null,
    hora: '',
    descripcion: null,
    ubicacion: null,
    event_type_id: null,
    contactos: [],
})

const form = ref<StoreCitaPayload>(emptyForm())

// ── Computed ──────────────────────────────────────────────────────
const tabs: Array<'TODAS' | CitaStatus> = ['TODAS', 'AGENDADO', 'COMPLETADO', 'CANCELADO']

const filtered = computed(() =>
    filterTab.value === 'TODAS'
        ? citas.value
        : citas.value.filter(c => c.status === filterTab.value),
)

const counts = computed(() => ({
    TODAS: citas.value.length,
    AGENDADO: citas.value.filter(c => c.status === 'AGENDADO').length,
    COMPLETADO: citas.value.filter(c => c.status === 'COMPLETADO').length,
    CANCELADO: citas.value.filter(c => c.status === 'CANCELADO').length,
}))

// ── Helpers ───────────────────────────────────────────────────────
function statusClass(s: CitaStatus) {
    return {
        AGENDADO: 'status--agendado',
        COMPLETADO: 'status--completado',
        CANCELADO: 'status--cancelado',
    }[s]
}

function statusLabel(s: CitaStatus) {
    return { AGENDADO: 'Agendado', COMPLETADO: 'Completado', CANCELADO: 'Cancelado' }[s]
}

function formatDate(d: string) {
    return new Date(d + 'T00:00:00').toLocaleDateString('es-BO', {
        day: '2-digit', month: 'short', year: 'numeric',
    })
}

// ── Fetch ─────────────────────────────────────────────────────────
async function fetchCitas() {
    loading.value = true
    error.value = ''
    try {
        citas.value = await citaService.listar()
    } catch (e: any) {
        error.value = e?.message ?? 'Error al cargar las citas.'
    } finally {
        loading.value = false
    }
}

onMounted(fetchCitas)

// ── Modal ─────────────────────────────────────────────────────────
function openNew() {
    editingId.value = null
    form.value = emptyForm()
    formError.value = ''
    showModal.value = true
}

function openEdit(cita: Cita) {
    editingId.value = cita.id
    form.value = {
        razon: cita.razon,
        fecha_inicio: cita.fecha_inicio,
        fecha_fin: cita.fecha_fin ?? null,
        hora: cita.hora,
        descripcion: cita.descripcion ?? null,
        ubicacion: cita.ubicacion ?? null,
        event_type_id: cita.event_type?.id ?? null,
        contactos: cita.contactos.map(c => c.id),
    }
    formError.value = ''
    showModal.value = true
}

function closeModal() {
    showModal.value = false
}

// ── Save ──────────────────────────────────────────────────────────
async function handleSave() {
    if (!form.value.razon || !form.value.fecha_inicio || !form.value.hora) {
        formError.value = 'Razon, fecha y hora son obligatorios.'
        return
    }
    formError.value = ''
    saving.value = true
    try {
        if (editingId.value) {
            const updated = await citaService.actualizar(editingId.value, form.value)
            const idx = citas.value.findIndex(c => c.id === editingId.value)
            if (idx !== -1) citas.value[idx] = updated
        } else {
            const nueva = await citaService.crear(form.value)
            citas.value.unshift(nueva)
        }
        closeModal()
    } catch (e: any) {
        formError.value = e?.message ?? 'Error al guardar.'
    } finally {
        saving.value = false
    }
}

// ── Status ────────────────────────────────────────────────────────
async function changeStatus(cita: Cita, status: CitaStatus) {
    if (cita.status === status) return
    try {
        const updated = await citaService.actualizarStatus(cita.id, status)
        const idx = citas.value.findIndex(c => c.id === cita.id)
        if (idx !== -1) citas.value[idx] = updated
    } catch (e: any) {
        error.value = e?.message ?? 'Error al actualizar estado.'
    }
}

// ── Delete ────────────────────────────────────────────────────────
async function handleDelete(id: number) {
    deleting.value = true
    try {
        await citaService.eliminar(id)
        citas.value = citas.value.filter(c => c.id !== id)
        confirmDel.value = null
    } catch (e: any) {
        error.value = e?.message ?? 'Error al eliminar.'
    } finally {
        deleting.value = false
    }
}
</script>

<template>
    <div class="citas-page">
        <!-- Header -->
        <div class="page-header">
            <div>
                <h1 class="page-title">Citas</h1>
                <p class="page-sub">Gestiona y organiza tus reuniones programadas.</p>
            </div>
            <button class="btn-new" @click="openNew">
                <svg viewBox="0 0 16 16" fill="none" width="14" height="14">
                    <path d="M8 2v12M2 8h12" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
                </svg>
                Nueva cita
            </button>
        </div>

        <!-- Tabs -->
        <div class="tabs">
            <button v-for="tab in tabs" :key="tab" class="tab" :class="{ 'tab--active': filterTab === tab }"
                @click="filterTab = tab">
                {{ tab === 'TODAS' ? 'Todas' : statusLabel(tab as CitaStatus) }}
                <span class="tab-count">{{ counts[tab] }}</span>
            </button>
        </div>

        <!-- Error global -->
        <Transition name="fade">
            <div v-if="error" class="alert alert--error">
                <svg viewBox="0 0 16 16" fill="none" width="14" height="14">
                    <circle cx="8" cy="8" r="7" stroke="currentColor" stroke-width="1.4" />
                    <path d="M8 5v3.5M8 10.5v.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
                </svg>
                {{ error }}
                <button @click="error = ''" class="alert-close">
                    <svg viewBox="0 0 16 16" fill="none" width="12" height="12">
                        <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
                    </svg>
                </button>
            </div>
        </Transition>

        <!-- Loading -->
        <div v-if="loading" class="skeleton-list">
            <div v-for="i in 4" :key="i" class="skeleton-card"></div>
        </div>

        <!-- Empty -->
        <div v-else-if="!loading && filtered.length === 0" class="empty-state">
            <div class="empty-icon-wrap">
                <svg viewBox="0 0 48 48" fill="none" width="40" height="40">
                    <rect x="6" y="10" width="36" height="32" rx="4" stroke="currentColor" stroke-width="2" />
                    <path d="M16 6v8M32 6v8M6 20h36" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
                    <path d="M16 30h16M16 36h10" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
                </svg>
            </div>
            <h3>Sin citas {{ filterTab !== 'TODAS' ? `con estado "${statusLabel(filterTab as CitaStatus)}"` : '' }}</h3>
            <p>Crea tu primera cita para empezar a organizar tu agenda.</p>
            <button class="btn-new" @click="openNew">Nueva cita</button>
        </div>

        <!-- List -->
        <TransitionGroup v-else name="list" tag="div" class="citas-list">
            <div v-for="cita in filtered" :key="cita.id" class="cita-card">
                <div class="card-accent" :class="statusClass(cita.status)"></div>
                <div class="card-body">
                    <div class="card-top">
                        <div class="card-main">
                            <h3 class="cita-razon">{{ cita.razon }}</h3>
                            <div class="cita-meta">
                                <span class="meta-item">
                                    <svg viewBox="0 0 16 16" fill="none" width="12" height="12">
                                        <rect x="2" y="3" width="12" height="11" rx="2" stroke="currentColor"
                                            stroke-width="1.4" />
                                        <path d="M5 1v4M11 1v4M2 7h12" stroke="currentColor" stroke-width="1.4"
                                            stroke-linecap="round" />
                                    </svg>
                                    {{ formatDate(cita.fecha_inicio) }}
                                </span>
                                <span class="meta-dot"></span>
                                <span class="meta-item">
                                    <svg viewBox="0 0 16 16" fill="none" width="12" height="12">
                                        <circle cx="8" cy="8" r="6" stroke="currentColor" stroke-width="1.4" />
                                        <path d="M8 5v3.5L10.5 10" stroke="currentColor" stroke-width="1.4"
                                            stroke-linecap="round" />
                                    </svg>
                                    {{ cita.hora }}
                                </span>
                                <template v-if="cita.ubicacion">
                                    <span class="meta-dot"></span>
                                    <span class="meta-item">
                                        <svg viewBox="0 0 16 16" fill="none" width="12" height="12">
                                            <path d="M8 14s-5-4.686-5-8a5 5 0 0 1 10 0c0 3.314-5 8-5 8z"
                                                stroke="currentColor" stroke-width="1.4" />
                                            <circle cx="8" cy="6" r="1.5" stroke="currentColor" stroke-width="1.4" />
                                        </svg>
                                        {{ cita.ubicacion }}
                                    </span>
                                </template>
                                <template v-if="cita.event_type">
                                    <span class="meta-dot"></span>
                                    <span class="meta-item meta-item--type">{{ cita.event_type.nombre }}</span>
                                </template>
                            </div>
                            <p v-if="cita.descripcion" class="cita-desc">{{ cita.descripcion }}</p>
                            <div v-if="cita.contactos.length" class="contactos-wrap">
                                <span v-for="c in cita.contactos" :key="c.id" class="contacto-chip">{{ c.nombre
                                    }}</span>
                            </div>
                        </div>

                        <div class="card-controls">
                            <span class="status-badge" :class="statusClass(cita.status)">
                                {{ statusLabel(cita.status) }}
                            </span>
                            <div class="status-select-wrap">
                                <select class="status-select" :value="cita.status"
                                    @change="changeStatus(cita, ($event.target as HTMLSelectElement).value as CitaStatus)">
                                    <option value="AGENDADO">Agendado</option>
                                    <option value="COMPLETADO">Completado</option>
                                    <option value="CANCELADO">Cancelado</option>
                                </select>
                            </div>
                            <div class="action-btns">
                                <button class="btn-icon" title="Editar" @click="openEdit(cita)">
                                    <svg viewBox="0 0 16 16" fill="none" width="14" height="14">
                                        <path d="M11.5 2.5l2 2-8 8H3.5v-2l8-8z" stroke="currentColor" stroke-width="1.4"
                                            stroke-linejoin="round" />
                                        <path d="M9.5 4.5l2 2" stroke="currentColor" stroke-width="1.4" />
                                    </svg>
                                </button>
                                <button class="btn-icon btn-icon--danger" title="Eliminar"
                                    @click="confirmDel = cita.id">
                                    <svg viewBox="0 0 16 16" fill="none" width="14" height="14">
                                        <path d="M2 4h12M5 4V2h6v2M6 7v5M10 7v5M3 4l1 9h8l1-9" stroke="currentColor"
                                            stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </TransitionGroup>

        <!-- Modal nueva/editar -->
        <Transition name="modal">
            <div v-if="showModal" class="modal-backdrop" @click.self="closeModal">
                <div class="modal">
                    <div class="modal-header">
                        <h2 class="modal-title">{{ editingId ? 'Editar cita' : 'Nueva cita' }}</h2>
                        <button class="modal-close" @click="closeModal">
                            <svg viewBox="0 0 16 16" fill="none" width="16" height="16">
                                <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.5"
                                    stroke-linecap="round" />
                            </svg>
                        </button>
                    </div>
                    <div class="modal-body">
                        <div class="field">
                            <label>Razon <span class="required">*</span></label>
                            <input v-model="form.razon" type="text" placeholder="Reunion de seguimiento" />
                        </div>
                        <div class="field-row">
                            <div class="field">
                                <label>Fecha inicio <span class="required">*</span></label>
                                <input v-model="form.fecha_inicio" type="date" />
                            </div>
                            <div class="field">
                                <label>Fecha fin</label>
                                <input v-model="(form as any).fecha_fin" type="date" />
                            </div>
                        </div>
                        <div class="field">
                            <label>Hora <span class="required">*</span></label>
                            <input v-model="form.hora" type="time" />
                        </div>
                        <div class="field">
                            <label>Ubicacion</label>
                            <input v-model="(form as any).ubicacion" type="text"
                                placeholder="Oficina, sala 3 / Meet..." />
                        </div>
                        <div class="field">
                            <label>Descripcion</label>
                            <textarea v-model="(form as any).descripcion" rows="3"
                                placeholder="Detalles adicionales..."></textarea>
                        </div>
                        <Transition name="fade">
                            <p v-if="formError" class="form-error">{{ formError }}</p>
                        </Transition>
                    </div>
                    <div class="modal-footer">
                        <button class="btn-cancel" @click="closeModal" :disabled="saving">Cancelar</button>
                        <button class="btn-save" @click="handleSave" :disabled="saving">
                            <svg v-if="saving" class="spinner" viewBox="0 0 24 24" fill="none" width="15" height="15">
                                <circle cx="12" cy="12" r="9" stroke="rgba(255,255,255,.25)" stroke-width="2.5" />
                                <path d="M21 12a9 9 0 0 1-9 9" stroke="white" stroke-width="2.5"
                                    stroke-linecap="round" />
                            </svg>
                            {{ saving ? 'Guardando...' : editingId ? 'Guardar cambios' : 'Crear cita' }}
                        </button>
                    </div>
                </div>
            </div>
        </Transition>

        <!-- Confirm delete -->
        <Transition name="modal">
            <div v-if="confirmDel !== null" class="modal-backdrop" @click.self="confirmDel = null">
                <div class="modal modal--sm">
                    <div class="modal-header">
                        <h2 class="modal-title">Eliminar cita</h2>
                    </div>
                    <div class="modal-body">
                        <p class="confirm-text">Esta accion no se puede deshacer. La cita sera eliminada
                            permanentemente.</p>
                    </div>
                    <div class="modal-footer">
                        <button class="btn-cancel" @click="confirmDel = null" :disabled="deleting">Cancelar</button>
                        <button class="btn-delete" @click="handleDelete(confirmDel!)" :disabled="deleting">
                            {{ deleting ? 'Eliminando...' : 'Eliminar' }}
                        </button>
                    </div>
                </div>
            </div>
        </Transition>
    </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap');

*,
*::before,
*::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

.citas-page {
    font-family: 'DM Sans', sans-serif;
    color: #e8eaf0;
    padding: 0;
}

.page-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 1rem;
    margin-bottom: 2rem;
}

.page-title {
    font-family: 'Instrument Serif', serif;
    font-size: 2rem;
    font-weight: 400;
    color: #fff;
    letter-spacing: -.02em;
}

.page-sub {
    font-size: .875rem;
    color: rgba(232, 234, 240, .4);
    margin-top: .25rem;
    font-weight: 300;
}

.btn-new {
    display: inline-flex;
    align-items: center;
    gap: .5rem;
    background: linear-gradient(135deg, #3b82f6, #7c3aed);
    color: #fff;
    font-family: 'DM Sans', sans-serif;
    font-size: .875rem;
    font-weight: 600;
    padding: .6rem 1.25rem;
    border-radius: 8px;
    border: none;
    cursor: pointer;
    white-space: nowrap;
    transition: opacity .2s, transform .15s;
    box-shadow: 0 0 22px rgba(99, 102, 241, .3);
}

.btn-new:hover {
    opacity: .9;
    transform: translateY(-1px);
}

.tabs {
    display: flex;
    gap: .25rem;
    margin-bottom: 1.5rem;
    flex-wrap: wrap;
}

.tab {
    display: inline-flex;
    align-items: center;
    gap: .5rem;
    padding: .45rem 1rem;
    border-radius: 8px;
    border: none;
    background: rgba(255, 255, 255, .04);
    color: rgba(232, 234, 240, .45);
    font-family: 'DM Sans', sans-serif;
    font-size: .85rem;
    font-weight: 500;
    cursor: pointer;
    transition: background .2s, color .2s;
}

.tab:hover {
    background: rgba(255, 255, 255, .08);
    color: rgba(232, 234, 240, .8);
}

.tab--active {
    background: rgba(99, 179, 237, .12);
    color: #93c5fd;
    border: 1px solid rgba(99, 179, 237, .2);
}

.tab-count {
    font-size: .72rem;
    font-weight: 700;
    background: rgba(255, 255, 255, .08);
    padding: .1rem .45rem;
    border-radius: 999px;
    color: rgba(232, 234, 240, .5);
}

.tab--active .tab-count {
    background: rgba(99, 179, 237, .2);
    color: #93c5fd;
}

.alert {
    display: flex;
    align-items: center;
    gap: .6rem;
    padding: .65rem 1rem;
    border-radius: 10px;
    font-size: .85rem;
    margin-bottom: 1.25rem;
}

.alert--error {
    background: rgba(248, 113, 113, .08);
    border: 1px solid rgba(248, 113, 113, .2);
    color: #f87171;
}

.alert-close {
    background: none;
    border: none;
    cursor: pointer;
    color: inherit;
    margin-left: auto;
    display: flex;
    opacity: .6;
    transition: opacity .2s;
}

.alert-close:hover {
    opacity: 1;
}

.skeleton-list {
    display: flex;
    flex-direction: column;
    gap: .75rem;
}

.skeleton-card {
    height: 100px;
    border-radius: 12px;
    background: linear-gradient(90deg, rgba(255, 255, 255, .04) 25%, rgba(255, 255, 255, .07) 50%, rgba(255, 255, 255, .04) 75%);
    background-size: 200% 100%;
    animation: shimmer 1.4s infinite;
}

@keyframes shimmer {
    to {
        background-position: -200% 0;
    }
}

.empty-state {
    text-align: center;
    padding: 4rem 2rem;
    background: rgba(255, 255, 255, .02);
    border: 1px solid rgba(255, 255, 255, .06);
    border-radius: 16px;
}

.empty-icon-wrap {
    width: 64px;
    height: 64px;
    border-radius: 16px;
    margin: 0 auto 1.25rem;
    background: rgba(255, 255, 255, .04);
    border: 1px solid rgba(255, 255, 255, .08);
    display: flex;
    align-items: center;
    justify-content: center;
    color: rgba(232, 234, 240, .25);
}

.empty-state h3 {
    font-family: 'Instrument Serif', serif;
    font-size: 1.3rem;
    color: #fff;
    font-weight: 400;
    margin-bottom: .5rem;
}

.empty-state p {
    font-size: .875rem;
    color: rgba(232, 234, 240, .35);
    margin-bottom: 1.75rem;
}

.citas-list {
    display: flex;
    flex-direction: column;
    gap: .75rem;
}

.cita-card {
    display: flex;
    background: rgba(255, 255, 255, .03);
    border: 1px solid rgba(255, 255, 255, .07);
    border-radius: 12px;
    overflow: hidden;
    transition: background .2s, border-color .2s;
}

.cita-card:hover {
    background: rgba(255, 255, 255, .05);
    border-color: rgba(255, 255, 255, .12);
}

.card-accent {
    width: 4px;
    flex-shrink: 0;
}

.status--agendado {
    background: #63b3ed;
}

.status--completado {
    background: #34d399;
}

.status--cancelado {
    background: rgba(232, 234, 240, .2);
}

.card-body {
    flex: 1;
    padding: 1.25rem 1.5rem;
}

.card-top {
    display: flex;
    gap: 1rem;
    align-items: flex-start;
}

.card-main {
    flex: 1;
    min-width: 0;
}

.cita-razon {
    font-size: 1rem;
    font-weight: 600;
    color: #e8eaf0;
    margin-bottom: .4rem;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.cita-meta {
    display: flex;
    align-items: center;
    gap: .5rem;
    font-size: .78rem;
    color: rgba(232, 234, 240, .4);
    flex-wrap: wrap;
    margin-bottom: .5rem;
}

.meta-item {
    display: inline-flex;
    align-items: center;
    gap: .3rem;
}

.meta-item--type {
    background: rgba(99, 179, 237, .1);
    color: #93c5fd;
    padding: .1rem .5rem;
    border-radius: 4px;
    font-size: .72rem;
}

.meta-dot {
    width: 3px;
    height: 3px;
    border-radius: 50%;
    background: rgba(232, 234, 240, .2);
}

.cita-desc {
    font-size: .82rem;
    color: rgba(232, 234, 240, .35);
    line-height: 1.5;
    font-weight: 300;
    margin-top: .25rem;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

.contactos-wrap {
    display: flex;
    gap: .35rem;
    flex-wrap: wrap;
    margin-top: .6rem;
}

.contacto-chip {
    font-size: .72rem;
    font-weight: 500;
    background: rgba(167, 139, 250, .1);
    color: #a78bfa;
    border: 1px solid rgba(167, 139, 250, .2);
    padding: .15rem .55rem;
    border-radius: 4px;
}

.card-controls {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: .6rem;
    flex-shrink: 0;
}

.status-badge {
    font-size: .7rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: .07em;
    padding: .25rem .65rem;
    border-radius: 999px;
}

.status-badge.status--agendado {
    background: rgba(99, 179, 237, .12);
    color: #63b3ed;
    border: 1px solid rgba(99, 179, 237, .25);
}

.status-badge.status--completado {
    background: rgba(52, 211, 153, .1);
    color: #34d399;
    border: 1px solid rgba(52, 211, 153, .25);
}

.status-badge.status--cancelado {
    background: rgba(232, 234, 240, .05);
    color: rgba(232, 234, 240, .3);
    border: 1px solid rgba(232, 234, 240, .1);
}

.status-select-wrap {
    position: relative;
}

.status-select {
    background: rgba(255, 255, 255, .05);
    border: 1px solid rgba(255, 255, 255, .1);
    border-radius: 7px;
    color: rgba(232, 234, 240, .6);
    font-family: 'DM Sans', sans-serif;
    font-size: .78rem;
    padding: .3rem .6rem;
    cursor: pointer;
    outline: none;
    transition: border-color .2s;
}

.status-select:focus {
    border-color: rgba(99, 179, 237, .4);
}

.status-select option {
    background: #0f1520;
}

.action-btns {
    display: flex;
    gap: .35rem;
}

.btn-icon {
    width: 30px;
    height: 30px;
    border-radius: 7px;
    border: 1px solid rgba(255, 255, 255, .1);
    background: rgba(255, 255, 255, .04);
    color: rgba(232, 234, 240, .45);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: background .2s, color .2s, border-color .2s;
}

.btn-icon:hover {
    background: rgba(255, 255, 255, .1);
    color: #e8eaf0;
    border-color: rgba(255, 255, 255, .2);
}

.btn-icon--danger:hover {
    background: rgba(248, 113, 113, .1);
    color: #f87171;
    border-color: rgba(248, 113, 113, .25);
}

.modal-backdrop {
    position: fixed;
    inset: 0;
    z-index: 200;
    background: rgba(0, 0, 0, .6);
    backdrop-filter: blur(4px);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 1.5rem;
}

.modal {
    background: #0e1420;
    border: 1px solid rgba(255, 255, 255, .1);
    border-radius: 18px;
    width: 100%;
    max-width: 500px;
    box-shadow: 0 32px 64px rgba(0, 0, 0, .5);
    overflow: hidden;
}

.modal--sm {
    max-width: 380px;
}

.modal-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 1.5rem 1.75rem 0;
}

.modal-title {
    font-family: 'Instrument Serif', serif;
    font-size: 1.4rem;
    font-weight: 400;
    color: #fff;
}

.modal-close {
    background: none;
    border: none;
    cursor: pointer;
    color: rgba(232, 234, 240, .3);
    display: flex;
    padding: 4px;
    transition: color .2s;
}

.modal-close:hover {
    color: #e8eaf0;
}

.modal-body {
    padding: 1.5rem 1.75rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

.modal-footer {
    display: flex;
    gap: .75rem;
    justify-content: flex-end;
    padding: 1rem 1.75rem 1.5rem;
    border-top: 1px solid rgba(255, 255, 255, .06);
}

.field {
    display: flex;
    flex-direction: column;
    gap: .4rem;
}

.field-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: .75rem;
}

label {
    font-size: .75rem;
    font-weight: 600;
    color: rgba(232, 234, 240, .45);
    text-transform: uppercase;
    letter-spacing: .07em;
}

.required {
    color: #f87171;
}

input[type="text"],
input[type="date"],
input[type="time"],
textarea {
    width: 100%;
    background: rgba(255, 255, 255, .05);
    border: 1px solid rgba(255, 255, 255, .1);
    border-radius: 9px;
    color: #e8eaf0;
    font-family: 'DM Sans', sans-serif;
    font-size: .9rem;
    padding: .65rem .9rem;
    outline: none;
    transition: border-color .2s, background .2s, box-shadow .2s;
    color-scheme: dark;
}

input:focus,
textarea:focus {
    border-color: rgba(99, 179, 237, .5);
    background: rgba(99, 179, 237, .04);
    box-shadow: 0 0 0 3px rgba(99, 179, 237, .1);
}

input::placeholder,
textarea::placeholder {
    color: rgba(232, 234, 240, .2);
}

textarea {
    resize: vertical;
    min-height: 80px;
}

.form-error {
    font-size: .8rem;
    color: #f87171;
    background: rgba(248, 113, 113, .08);
    border: 1px solid rgba(248, 113, 113, .18);
    padding: .5rem .8rem;
    border-radius: 8px;
}

.btn-cancel {
    padding: .6rem 1.2rem;
    border-radius: 8px;
    border: 1px solid rgba(255, 255, 255, .1);
    background: rgba(255, 255, 255, .04);
    color: rgba(232, 234, 240, .6);
    font-family: 'DM Sans', sans-serif;
    font-size: .875rem;
    cursor: pointer;
    transition: background .2s, color .2s;
}

.btn-cancel:hover:not(:disabled) {
    background: rgba(255, 255, 255, .09);
    color: #e8eaf0;
}

.btn-cancel:disabled {
    opacity: .5;
    cursor: not-allowed;
}

.btn-save {
    display: inline-flex;
    align-items: center;
    gap: .45rem;
    padding: .6rem 1.4rem;
    border-radius: 8px;
    border: none;
    background: linear-gradient(135deg, #3b82f6, #7c3aed);
    color: #fff;
    font-family: 'DM Sans', sans-serif;
    font-size: .875rem;
    font-weight: 600;
    cursor: pointer;
    transition: opacity .2s;
    box-shadow: 0 0 20px rgba(99, 102, 241, .3);
}

.btn-save:hover:not(:disabled) {
    opacity: .9;
}

.btn-save:disabled {
    opacity: .7;
    cursor: not-allowed;
}

.btn-delete {
    padding: .6rem 1.4rem;
    border-radius: 8px;
    background: rgba(248, 113, 113, .15);
    color: #f87171;
    border: 1px solid rgba(248, 113, 113, .3);
    font-family: 'DM Sans', sans-serif;
    font-size: .875rem;
    font-weight: 600;
    cursor: pointer;
    transition: background .2s;
}

.btn-delete:hover:not(:disabled) {
    background: rgba(248, 113, 113, .25);
}

.btn-delete:disabled {
    opacity: .5;
    cursor: not-allowed;
}

.confirm-text {
    font-size: .9rem;
    color: rgba(232, 234, 240, .55);
    line-height: 1.6;
}

.spinner {
    animation: spin .8s linear infinite;
}

@keyframes spin {
    to {
        transform: rotate(360deg);
    }
}

.fade-enter-active,
.fade-leave-active {
    transition: opacity .2s;
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0;
}

.list-enter-active,
.list-leave-active {
    transition: opacity .25s, transform .25s;
}

.list-enter-from,
.list-leave-to {
    opacity: 0;
    transform: translateY(-6px);
}

.modal-enter-active,
.modal-leave-active {
    transition: opacity .2s;
}

.modal-enter-active .modal,
.modal-leave-active .modal {
    transition: transform .2s, opacity .2s;
}

.modal-enter-from,
.modal-leave-to {
    opacity: 0;
}

.modal-enter-from .modal,
.modal-leave-to .modal {
    transform: translateY(12px);
    opacity: 0;
}

@media (max-width: 640px) {
    .page-header {
        flex-direction: column;
        align-items: flex-start;
    }

    .card-top {
        flex-direction: column;
    }

    .card-controls {
        flex-direction: row;
        align-items: center;
        flex-wrap: wrap;
    }

    .field-row {
        grid-template-columns: 1fr;
    }
}
</style>