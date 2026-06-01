<script setup lang="ts">
import { ref, onMounted } from 'vue'

const visible = ref(false)
const activeNav = ref<string | null>(null)
const menuOpen = ref(false)

onMounted(() => {
  setTimeout(() => { visible.value = true }, 100)
})

function scrollTo(id: string) {
  activeNav.value = id
  menuOpen.value = false
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <main class="landing">
    <div class="bg-grid"></div>
    <div class="bg-glow glow-1"></div>
    <div class="bg-glow glow-2"></div>
    <div class="bg-glow glow-3"></div>

    <!-- Nav -->
    <nav class="nav" :class="{ 'nav--visible': visible }">
      <div class="nav-logo">
        <span class="logo-dot"></span>
        <span class="logo-text">meetly</span>
      </div>
      <div class="nav-links" :class="{ 'nav-links--open': menuOpen }">
        <a @click="scrollTo('caracteristicas')" :class="{ active: activeNav === 'caracteristicas' }">Características</a>
        <a @click="scrollTo('precios')" :class="{ active: activeNav === 'precios' }">Precios</a>
        <a @click="scrollTo('empresa')" :class="{ active: activeNav === 'empresa' }">Empresa</a>
        <RouterLink to="/login" class="btn-nav">Login</RouterLink>
      </div>
      <button class="hamburger" @click="menuOpen = !menuOpen" aria-label="Menú">
        <span></span><span></span><span></span>
      </button>
    </nav>

    <!-- Hero -->
    <section class="hero">
      <div class="hero-badge" :class="{ 'hero-badge--visible': visible }">
        <span class="badge-dot"></span>
        Nuevo · Ahora con IA integrada
      </div>
      <h1 class="hero-title" :class="{ 'hero-title--visible': visible }">
        Reuniones que
        <span class="title-highlight">funcionan</span>
        <br />de verdad.
      </h1>
      <p class="hero-sub" :class="{ 'hero-sub--visible': visible }">
        Meetly transforma cómo tu equipo se coordina. Agenda, gestiona y realiza
        seguimiento de reuniones sin fricción, sin caos, sin excusas.
      </p>
      <div class="hero-cta" :class="{ 'hero-cta--visible': visible }">
        <a href="#" class="btn-primary">
          Comenzar gratis
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </a>
        <a @click="scrollTo('caracteristicas')" class="btn-ghost">Ver características</a>
      </div>
      <p class="hero-note" :class="{ 'hero-note--visible': visible }">
        Sin tarjeta de crédito · Gratis por 14 días · Cancela cuando quieras
      </p>
    </section>

    <!-- Stats -->
    <section class="stats" :class="{ 'stats--visible': visible }">
      <div class="stat">
        <span class="stat-number">12K+</span>
        <span class="stat-label">Equipos activos</span>
      </div>
      <div class="stat-divider"></div>
      <div class="stat">
        <span class="stat-number">98%</span>
        <span class="stat-label">Satisfacción</span>
      </div>
      <div class="stat-divider"></div>
      <div class="stat">
        <span class="stat-number">3M</span>
        <span class="stat-label">Reuniones completadas</span>
      </div>
    </section>

    <!-- ── CARACTERÍSTICAS ── -->
    <section id="caracteristicas" class="section">
      <div class="section-header">
        <span class="section-tag">Características</span>
        <h2 class="section-title">Todo lo que necesitas,<br /><em>nada de lo que no.</em></h2>
        <p class="section-desc">Herramientas diseñadas para equipos que valoran su tiempo y quieren resultados reales.</p>
      </div>

      <div class="features-grid">
        <div class="feature-card">
          <div class="feature-icon-wrap">📅</div>
          <h3>Agenda inteligente</h3>
          <p>Detecta automáticamente el mejor horario para todos los participantes sin enviar un solo correo.</p>
        </div>
        <div class="feature-card feature-card--accent">
          <div class="feature-icon-wrap">⚡</div>
          <h3>Videoconferencia nativa</h3>
          <p>Sin apps externas. Todo en un solo lugar, directo desde el navegador, sin instalaciones.</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon-wrap">🔔</div>
          <h3>Recordatorios automáticos</h3>
          <p>Nunca más una reunión perdida. Notificaciones inteligentes para todo tu equipo.</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon-wrap">📝</div>
          <h3>Actas automáticas</h3>
          <p>IA que transcribe, resume y distribuye los puntos clave al terminar cada reunión.</p>
        </div>
        <div class="feature-card feature-card--accent">
          <div class="feature-icon-wrap">🔗</div>
          <h3>Integraciones</h3>
          <p>Conecta con Slack, Google Calendar, Notion, Jira y más de 40 herramientas.</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon-wrap">📊</div>
          <h3>Analítica de reuniones</h3>
          <p>Métricas sobre duración, participación y productividad para optimizar tu cultura de trabajo.</p>
        </div>
      </div>
    </section>

    <!-- ── PRECIOS ── -->
    <section id="precios" class="section">
      <div class="section-header">
        <span class="section-tag">Precios</span>
        <h2 class="section-title">Simple, transparente,<br /><em>sin sorpresas.</em></h2>
        <p class="section-desc">Elige el plan que se adapta a tu equipo. Cancela en cualquier momento.</p>
      </div>

      <div class="pricing-grid">
        <div class="pricing-card">
          <div class="plan-name">Gratis</div>
          <div class="plan-price"><span class="price-num">$0</span><span class="price-period">/mes</span></div>
          <p class="plan-desc">Perfecto para empezar y explorar Meetly.</p>
          <ul class="plan-features">
            <li><span class="check">✓</span> Hasta 5 usuarios</li>
            <li><span class="check">✓</span> 10 reuniones al mes</li>
            <li><span class="check">✓</span> Videoconferencia HD</li>
            <li><span class="check">✓</span> Recordatorios básicos</li>
            <li class="disabled"><span class="cross">✗</span> Actas automáticas</li>
            <li class="disabled"><span class="cross">✗</span> Integraciones</li>
          </ul>
          <a href="#" class="btn-plan btn-plan--ghost">Empezar gratis</a>
        </div>

        <div class="pricing-card pricing-card--featured">
          <div class="plan-badge">Más popular</div>
          <div class="plan-name">Pro</div>
          <div class="plan-price"><span class="price-num">$12</span><span class="price-period">/usuario/mes</span></div>
          <p class="plan-desc">Para equipos que quieren el máximo rendimiento.</p>
          <ul class="plan-features">
            <li><span class="check">✓</span> Usuarios ilimitados</li>
            <li><span class="check">✓</span> Reuniones ilimitadas</li>
            <li><span class="check">✓</span> Actas con IA</li>
            <li><span class="check">✓</span> Todas las integraciones</li>
            <li><span class="check">✓</span> Analítica avanzada</li>
            <li><span class="check">✓</span> Soporte prioritario</li>
          </ul>
          <a href="#" class="btn-plan btn-plan--primary">Comenzar prueba</a>
        </div>

        <div class="pricing-card">
          <div class="plan-name">Enterprise</div>
          <div class="plan-price"><span class="price-num">Custom</span></div>
          <p class="plan-desc">Para organizaciones con necesidades específicas.</p>
          <ul class="plan-features">
            <li><span class="check">✓</span> Todo lo de Pro</li>
            <li><span class="check">✓</span> SSO / SAML</li>
            <li><span class="check">✓</span> SLA garantizado</li>
            <li><span class="check">✓</span> Onboarding dedicado</li>
            <li><span class="check">✓</span> Contratos anuales</li>
            <li><span class="check">✓</span> Cuenta manager</li>
          </ul>
          <a href="#" class="btn-plan btn-plan--ghost">Hablar con ventas</a>
        </div>
      </div>
    </section>

    <!-- ── EMPRESA ── -->
    <section id="empresa" class="section">
      <div class="section-header">
        <span class="section-tag">Empresa</span>
        <h2 class="section-title">Construido por personas<br /><em>que odian las malas reuniones.</em></h2>
        <p class="section-desc">Somos un equipo remoto y distribuido que vivió el problema en carne propia.</p>
      </div>

      <div class="empresa-grid">
        <div class="empresa-story">
          <h3>Nuestra historia</h3>
          <p>Meetly nació en 2022 cuando un grupo de ingenieros y diseñadores remotos se hartos de las reuniones caóticas, los correos interminables y las llamadas que no llevan a ningún lado.</p>
          <p>Decidimos construir la herramienta que siempre quisimos tener: simple, rápida y que realmente ayude a los equipos a trabajar mejor.</p>
          <div class="empresa-values">
            <div class="value-item">
              <span class="value-icon">🌍</span>
              <span>100% remoto</span>
            </div>
            <div class="value-item">
              <span class="value-icon">🔒</span>
              <span>Privacidad primero</span>
            </div>
            <div class="value-item">
              <span class="value-icon">♻️</span>
              <span>Sostenible</span>
            </div>
          </div>
        </div>

        <div class="team-grid">
          <div class="team-card">
            <div class="team-avatar" style="background: linear-gradient(135deg, #3b82f6, #7c3aed)">MA</div>
            <div class="team-info">
              <strong>María Alonso</strong>
              <span>CEO & Co-fundadora</span>
            </div>
          </div>
          <div class="team-card">
            <div class="team-avatar" style="background: linear-gradient(135deg, #63b3ed, #3b82f6)">CR</div>
            <div class="team-info">
              <strong>Carlos Rivas</strong>
              <span>CTO & Co-fundador</span>
            </div>
          </div>
          <div class="team-card">
            <div class="team-avatar" style="background: linear-gradient(135deg, #a78bfa, #7c3aed)">SL</div>
            <div class="team-info">
              <strong>Sofía López</strong>
              <span>Head of Design</span>
            </div>
          </div>
          <div class="team-card">
            <div class="team-avatar" style="background: linear-gradient(135deg, #34d399, #3b82f6)">DM</div>
            <div class="team-info">
              <strong>Diego Mora</strong>
              <span>Head of Product</span>
            </div>
          </div>
        </div>
      </div>

      <!-- CTA final -->
      <div class="cta-final">
        <h3>¿Listo para reuniones que importan?</h3>
        <p>Únete a más de 12,000 equipos que ya confían en Meetly.</p>
        <a href="#" class="btn-primary">
          Comenzar gratis hoy
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </a>
      </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
      <div class="footer-inner">
        <div class="footer-brand">
          <div class="nav-logo">
            <span class="logo-dot"></span>
            <span class="logo-text">meetly</span>
          </div>
          <p>Reuniones que funcionan de verdad.</p>
        </div>
        <div class="footer-links">
          <div class="footer-col">
            <strong>Producto</strong>
            <a @click="scrollTo('caracteristicas')">Características</a>
            <a @click="scrollTo('precios')">Precios</a>
            <a href="#">Changelog</a>
          </div>
          <div class="footer-col">
            <strong>Empresa</strong>
            <a @click="scrollTo('empresa')">Nosotros</a>
            <a href="#">Blog</a>
            <a href="#">Empleo</a>
          </div>
          <div class="footer-col">
            <strong>Legal</strong>
            <a href="#">Privacidad</a>
            <a href="#">Términos</a>
            <a href="#">Cookies</a>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© 2025 Meetly · Hecho con cuidado para equipos que valoran su tiempo.</p>
      </div>
    </footer>
  </main>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

/* ── Base ── */
.landing {
  min-height: 100vh;
  width: 100%;
  background: #080b14;
  color: #e8eaf0;
  font-family: 'DM Sans', sans-serif;
  overflow-x: hidden;
  position: relative;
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
.glow-1 { width: 600px; height: 600px; background: radial-gradient(circle, rgba(99,179,237,.12) 0%, transparent 70%); top: -100px; right: -100px; }
.glow-2 { width: 500px; height: 500px; background: radial-gradient(circle, rgba(167,139,250,.1) 0%, transparent 70%); bottom: 0; left: -100px; }
.glow-3 { width: 400px; height: 400px; background: radial-gradient(circle, rgba(99,179,237,.07) 0%, transparent 70%); top: 60%; left: 50%; }

/* ── Nav ── */
.nav {
  position: fixed; top: 0; left: 0; right: 0; z-index: 100;
  display: flex; align-items: center; justify-content: space-between;
  padding: 1.1rem 2.5rem;
  background: rgba(8,11,20,.75); backdrop-filter: blur(16px);
  border-bottom: 1px solid rgba(255,255,255,.06);
  opacity: 0; transform: translateY(-10px);
  transition: opacity .6s ease, transform .6s ease;
}
.nav--visible { opacity: 1; transform: translateY(0); }

.nav-logo { display: flex; align-items: center; gap: .5rem; cursor: default; }
.logo-dot { width: 8px; height: 8px; background: #63b3ed; border-radius: 50%; box-shadow: 0 0 10px rgba(99,179,237,.8); }
.logo-text { font-family: 'Instrument Serif', serif; font-size: 1.4rem; color: #fff; letter-spacing: -.01em; }

.nav-links { display: flex; align-items: center; gap: 2rem; }
.nav-links a {
  color: rgba(232,234,240,.6); text-decoration: none; font-size: .875rem;
  font-weight: 400; transition: color .2s; cursor: pointer;
}
.nav-links a:hover, .nav-links a.active { color: #e8eaf0; }
.btn-nav {
  background: rgba(255,255,255,.08) !important; color: #e8eaf0 !important;
  padding: .45rem 1.1rem !important; border-radius: 6px !important;
  border: 1px solid rgba(255,255,255,.12) !important; font-weight: 500 !important;
}
.btn-nav:hover { background: rgba(255,255,255,.14) !important; }

/* Hamburger */
.hamburger {
  display: none; flex-direction: column; gap: 5px; background: none;
  border: none; cursor: pointer; padding: 4px;
}
.hamburger span {
  display: block; width: 22px; height: 2px;
  background: rgba(232,234,240,.7); border-radius: 2px;
  transition: all .2s;
}

/* ── Hero ── */
.hero {
  position: relative; z-index: 1;
  display: flex; flex-direction: column; align-items: center; text-align: center;
  padding: 10rem 1.5rem 5rem;
  max-width: 100%;
}

.hero-badge {
  display: inline-flex; align-items: center; gap: .5rem;
  background: rgba(99,179,237,.1); border: 1px solid rgba(99,179,237,.25);
  color: #93c5fd; font-size: .8rem; font-weight: 500;
  padding: .35rem .9rem; border-radius: 999px; margin-bottom: 2rem;
  opacity: 0; transform: translateY(12px);
  transition: opacity .5s .1s ease, transform .5s .1s ease;
}
.hero-badge--visible { opacity: 1; transform: translateY(0); }

.badge-dot {
  width: 6px; height: 6px; background: #63b3ed; border-radius: 50%;
  animation: pulse 2s infinite;
}
@keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: .4; } }

.hero-title {
  font-family: 'Instrument Serif', serif;
  font-size: clamp(2.8rem, 7vw, 6.5rem);
  font-weight: 400; line-height: 1.05; color: #fff;
  letter-spacing: -.02em; max-width: 860px;
  opacity: 0; transform: translateY(20px);
  transition: opacity .6s .2s ease, transform .6s .2s ease;
}
.hero-title--visible { opacity: 1; transform: translateY(0); }

.title-highlight {
  color: transparent;
  background: linear-gradient(135deg, #63b3ed 0%, #a78bfa 100%);
  -webkit-background-clip: text; background-clip: text; font-style: italic;
}

.hero-sub {
  max-width: 520px; margin-top: 1.5rem; font-size: 1.05rem;
  line-height: 1.7; color: rgba(232,234,240,.55); font-weight: 300;
  opacity: 0; transform: translateY(20px);
  transition: opacity .6s .35s ease, transform .6s .35s ease;
}
.hero-sub--visible { opacity: 1; transform: translateY(0); }

.hero-cta {
  display: flex; gap: 1rem; margin-top: 2.5rem; flex-wrap: wrap; justify-content: center;
  opacity: 0; transform: translateY(20px);
  transition: opacity .6s .45s ease, transform .6s .45s ease;
}
.hero-cta--visible { opacity: 1; transform: translateY(0); }

.btn-primary {
  display: inline-flex; align-items: center; gap: .5rem;
  background: linear-gradient(135deg, #3b82f6 0%, #7c3aed 100%);
  color: #fff; text-decoration: none; font-size: .9rem; font-weight: 600;
  padding: .75rem 1.6rem; border-radius: 8px;
  transition: opacity .2s, transform .2s, box-shadow .2s;
  box-shadow: 0 0 30px rgba(99,102,241,.35); cursor: pointer;
}
.btn-primary:hover { opacity: .9; transform: translateY(-1px); box-shadow: 0 0 40px rgba(99,102,241,.5); }

.btn-ghost {
  display: inline-flex; align-items: center;
  color: rgba(232,234,240,.65); text-decoration: none; font-size: .9rem;
  font-weight: 500; padding: .75rem 1.4rem; border-radius: 8px;
  border: 1px solid rgba(255,255,255,.1); transition: color .2s, border-color .2s; cursor: pointer;
}
.btn-ghost:hover { color: #e8eaf0; border-color: rgba(255,255,255,.25); }

.hero-note {
  margin-top: 1.25rem; font-size: .75rem;
  color: rgba(232,234,240,.3); opacity: 0;
  transition: opacity .6s .55s ease;
}
.hero-note--visible { opacity: 1; }

/* ── Stats ── */
.stats {
  position: relative; z-index: 1;
  display: flex; align-items: center; justify-content: center;
  gap: 3rem; padding: 2.5rem;
  margin: 0 2.5rem 5rem;
  background: rgba(255,255,255,.02); border: 1px solid rgba(255,255,255,.07);
  border-radius: 16px; flex-wrap: wrap;
  opacity: 0; transform: translateY(20px);
  transition: opacity .7s .5s ease, transform .7s .5s ease;
}
.stats--visible { opacity: 1; transform: translateY(0); }
.stat { display: flex; flex-direction: column; align-items: center; gap: .25rem; }
.stat-number { font-family: 'Instrument Serif', serif; font-size: 2.5rem; color: #fff; letter-spacing: -.02em; }
.stat-label { font-size: .8rem; color: rgba(232,234,240,.4); text-transform: uppercase; letter-spacing: .08em; font-weight: 500; }
.stat-divider { width: 1px; height: 40px; background: rgba(255,255,255,.1); }

/* ── Section base ── */
.section {
  position: relative; z-index: 1;
  padding: 5rem 2.5rem;
  max-width: 1200px; margin: 0 auto;
}

.section-header { text-align: center; margin-bottom: 4rem; }
.section-tag {
  display: inline-block; font-size: .75rem; font-weight: 600;
  text-transform: uppercase; letter-spacing: .12em;
  color: #63b3ed; margin-bottom: 1rem;
  border: 1px solid rgba(99,179,237,.25); padding: .3rem .8rem;
  border-radius: 999px; background: rgba(99,179,237,.07);
}
.section-title {
  font-family: 'Instrument Serif', serif;
  font-size: clamp(2rem, 5vw, 3.5rem);
  font-weight: 400; line-height: 1.1; color: #fff; letter-spacing: -.02em;
  margin-bottom: 1rem;
}
.section-title em { color: transparent; background: linear-gradient(135deg, #63b3ed, #a78bfa); -webkit-background-clip: text; background-clip: text; }
.section-desc { font-size: 1rem; color: rgba(232,234,240,.45); max-width: 500px; margin: 0 auto; line-height: 1.7; }

/* ── Features Grid ── */
.features-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1px;
  border: 1px solid rgba(255,255,255,.07);
  border-radius: 16px; overflow: hidden;
}
.feature-card {
  background: rgba(255,255,255,.03); padding: 2.5rem 2rem;
  border-right: 1px solid rgba(255,255,255,.06);
  border-bottom: 1px solid rgba(255,255,255,.06);
  transition: background .2s;
}
.feature-card:hover { background: rgba(255,255,255,.06); }
.feature-card--accent { background: rgba(99,179,237,.04); }
.feature-card:nth-child(3), .feature-card:nth-child(6) { border-right: none; }
.feature-card:nth-child(4), .feature-card:nth-child(5), .feature-card:nth-child(6) { border-bottom: none; }

.feature-icon-wrap { font-size: 1.75rem; margin-bottom: 1rem; }
.feature-card h3 { font-size: 1rem; font-weight: 600; color: #e8eaf0; margin-bottom: .5rem; }
.feature-card p { font-size: .875rem; color: rgba(232,234,240,.45); line-height: 1.6; font-weight: 300; }

/* ── Pricing ── */
.pricing-grid {
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; align-items: start;
}
.pricing-card {
  background: rgba(255,255,255,.03); border: 1px solid rgba(255,255,255,.08);
  border-radius: 16px; padding: 2.5rem 2rem; position: relative;
  transition: border-color .2s;
}
.pricing-card:hover { border-color: rgba(255,255,255,.16); }
.pricing-card--featured {
  background: rgba(99,179,237,.06);
  border-color: rgba(99,179,237,.3);
  box-shadow: 0 0 40px rgba(99,179,237,.08);
}
.plan-badge {
  position: absolute; top: -12px; left: 50%; transform: translateX(-50%);
  background: linear-gradient(135deg, #3b82f6, #7c3aed);
  color: #fff; font-size: .7rem; font-weight: 700;
  padding: .25rem .8rem; border-radius: 999px; white-space: nowrap;
  text-transform: uppercase; letter-spacing: .06em;
}
.plan-name { font-size: .85rem; font-weight: 600; text-transform: uppercase; letter-spacing: .1em; color: rgba(232,234,240,.5); margin-bottom: 1rem; }
.plan-price { display: flex; align-items: baseline; gap: .25rem; margin-bottom: 1rem; }
.price-num { font-family: 'Instrument Serif', serif; font-size: 3rem; color: #fff; letter-spacing: -.03em; }
.price-period { font-size: .8rem; color: rgba(232,234,240,.4); }
.plan-desc { font-size: .875rem; color: rgba(232,234,240,.45); line-height: 1.5; margin-bottom: 1.75rem; }
.plan-features { list-style: none; display: flex; flex-direction: column; gap: .75rem; margin-bottom: 2rem; }
.plan-features li { display: flex; align-items: center; gap: .6rem; font-size: .875rem; color: rgba(232,234,240,.7); }
.plan-features li.disabled { color: rgba(232,234,240,.25); }
.check { color: #63b3ed; font-weight: 700; }
.cross { color: rgba(232,234,240,.2); }
.btn-plan {
  display: block; width: 100%; text-align: center; text-decoration: none;
  font-size: .875rem; font-weight: 600; padding: .75rem;
  border-radius: 8px; transition: all .2s; cursor: pointer;
}
.btn-plan--primary {
  background: linear-gradient(135deg, #3b82f6, #7c3aed);
  color: #fff; box-shadow: 0 0 20px rgba(99,102,241,.3);
}
.btn-plan--primary:hover { opacity: .9; box-shadow: 0 0 30px rgba(99,102,241,.5); }
.btn-plan--ghost {
  border: 1px solid rgba(255,255,255,.15); color: rgba(232,234,240,.6);
}
.btn-plan--ghost:hover { border-color: rgba(255,255,255,.3); color: #e8eaf0; }

/* ── Empresa ── */
.empresa-grid {
  display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; margin-bottom: 5rem; align-items: start;
}
.empresa-story h3 {
  font-family: 'Instrument Serif', serif; font-size: 1.6rem;
  color: #fff; margin-bottom: 1.25rem; font-weight: 400;
}
.empresa-story p {
  font-size: .95rem; color: rgba(232,234,240,.5); line-height: 1.8;
  font-weight: 300; margin-bottom: 1rem;
}
.empresa-values { display: flex; gap: 1.5rem; margin-top: 2rem; flex-wrap: wrap; }
.value-item {
  display: flex; align-items: center; gap: .5rem;
  font-size: .85rem; color: rgba(232,234,240,.6);
  background: rgba(255,255,255,.04); border: 1px solid rgba(255,255,255,.08);
  padding: .4rem .9rem; border-radius: 999px;
}
.value-icon { font-size: 1rem; }

.team-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
.team-card {
  display: flex; align-items: center; gap: 1rem;
  background: rgba(255,255,255,.03); border: 1px solid rgba(255,255,255,.07);
  border-radius: 12px; padding: 1.25rem; transition: background .2s;
}
.team-card:hover { background: rgba(255,255,255,.06); }
.team-avatar {
  width: 44px; height: 44px; border-radius: 10px;
  display: flex; align-items: center; justify-content: center;
  font-size: .8rem; font-weight: 700; color: #fff; flex-shrink: 0;
}
.team-info { display: flex; flex-direction: column; gap: .15rem; }
.team-info strong { font-size: .9rem; color: #e8eaf0; font-weight: 600; }
.team-info span { font-size: .78rem; color: rgba(232,234,240,.4); }

.cta-final {
  text-align: center; padding: 4rem 2rem;
  background: rgba(255,255,255,.02); border: 1px solid rgba(255,255,255,.07);
  border-radius: 20px;
}
.cta-final h3 {
  font-family: 'Instrument Serif', serif; font-size: clamp(1.8rem, 4vw, 2.8rem);
  color: #fff; font-weight: 400; margin-bottom: .75rem;
}
.cta-final p { font-size: 1rem; color: rgba(232,234,240,.45); margin-bottom: 2rem; }
.cta-final .btn-primary { display: inline-flex; }

/* ── Footer ── */
.footer {
  position: relative; z-index: 1;
  border-top: 1px solid rgba(255,255,255,.06);
  padding: 3rem 2.5rem 1.5rem;
}
.footer-inner {
  display: flex; justify-content: space-between; gap: 3rem;
  max-width: 1200px; margin: 0 auto 2.5rem; flex-wrap: wrap;
}
.footer-brand .nav-logo { margin-bottom: .75rem; cursor: default; }
.footer-brand p { font-size: .85rem; color: rgba(232,234,240,.3); }
.footer-links { display: flex; gap: 3rem; flex-wrap: wrap; }
.footer-col { display: flex; flex-direction: column; gap: .6rem; }
.footer-col strong { font-size: .8rem; font-weight: 600; color: rgba(232,234,240,.5); text-transform: uppercase; letter-spacing: .08em; margin-bottom: .25rem; }
.footer-col a { font-size: .85rem; color: rgba(232,234,240,.3); text-decoration: none; transition: color .2s; cursor: pointer; }
.footer-col a:hover { color: rgba(232,234,240,.7); }
.footer-bottom { text-align: center; font-size: .78rem; color: rgba(232,234,240,.2); border-top: 1px solid rgba(255,255,255,.04); padding-top: 1.5rem; max-width: 1200px; margin: 0 auto; }

/* Separator line between sections */
.section + .section::before {
  content: '';
  display: block;
  height: 1px;
  background: rgba(255,255,255,.05);
  margin-bottom: 5rem;
  margin-left: -2.5rem;
  margin-right: -2.5rem;
}

/* ── RESPONSIVE ── */

/* Tablet (≤1024px) */
@media (max-width: 1024px) {
  .features-grid { grid-template-columns: repeat(2, 1fr); }
  .feature-card:nth-child(2n) { border-right: none; }
  .feature-card:nth-child(3) { border-right: 1px solid rgba(255,255,255,.06); }
  .feature-card:nth-child(5), .feature-card:nth-child(6) { border-bottom: none; }
  .feature-card:nth-child(4) { border-bottom: 1px solid rgba(255,255,255,.06); }

  .pricing-grid { grid-template-columns: 1fr; max-width: 420px; margin: 0 auto; }

  .empresa-grid { grid-template-columns: 1fr; gap: 2.5rem; }
}

/* Mobile (≤768px) */
@media (max-width: 768px) {
  .nav { padding: 1rem 1.25rem; }
  .hamburger { display: flex; }

  .nav-links {
    display: none; flex-direction: column; gap: 0;
    position: absolute; top: 100%; left: 0; right: 0;
    background: rgba(8,11,20,.97); backdrop-filter: blur(16px);
    border-bottom: 1px solid rgba(255,255,255,.08);
    padding: 1rem 1.5rem 1.5rem;
  }
  .nav-links--open { display: flex; }
  .nav-links a {
    padding: .75rem 0; border-bottom: 1px solid rgba(255,255,255,.05);
    font-size: 1rem;
  }
  .nav-links a:last-child { border-bottom: none; margin-top: .5rem; }
  .btn-nav {
    text-align: center; padding: .6rem 1rem !important;
    border-radius: 8px !important;
  }

  .hero { padding: 7.5rem 1.25rem 3rem; }
  .stats { margin: 0 1.25rem 3rem; gap: 1.5rem; }
  .stat-divider { width: 40px; height: 1px; }

  .section { padding: 3.5rem 1.25rem; }
  .section-header { margin-bottom: 2.5rem; }

  .features-grid { grid-template-columns: 1fr; }
  .feature-card { border-right: none !important; }
  .feature-card:not(:last-child) { border-bottom: 1px solid rgba(255,255,255,.06) !important; }
  .feature-card:last-child { border-bottom: none !important; }

  .team-grid { grid-template-columns: 1fr; }
  .empresa-values { gap: .75rem; }

  .footer { padding: 2.5rem 1.25rem 1.25rem; }
  .footer-inner { flex-direction: column; gap: 2rem; }
  .footer-links { gap: 2rem; }
}

/* Small mobile (≤400px) */
@media (max-width: 400px) {
  .hero-title { font-size: 2.4rem; }
  .hero-cta { flex-direction: column; width: 100%; }
  .btn-primary, .btn-ghost { justify-content: center; width: 100%; }
  .footer-links { flex-direction: column; }
}
</style>