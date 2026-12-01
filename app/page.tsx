'use client'

import Image from 'next/image'
import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { ArrowDownRight, ArrowUpRight, AtSign, Code2, Database, GitBranch, Mail, Menu, MessageCircle, X, Zap } from 'lucide-react'
import mascotImage from '../robotic_black_cat_software_mascot.png'

const logoUrl = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/luxury_software_robot_logo_minimal-1OMlwa70dVrv2ayUk2VR43i4cqpS7R.png'
const whatsappNumber = '573144110953'

const getWhatsAppUrl = (goal = '', timeline = '') => {
  const projectIdea = goal ? ` Tipo de proyecto: ${goal}.` : ''
  const projectTimeline = timeline ? ` Plazo ideal: ${timeline}.` : ''
  const greeting = `¡Hola, equipo Pitsoflux! ${String.fromCodePoint(0x1f44b, 0x2728)}`
  const message = `${greeting} Quisiera conversar sobre un proyecto.${projectIdea}${projectTimeline} ¡Hagámoslo realidad! ${String.fromCodePoint(0x1f680)}`
  return `https://api.whatsapp.com/send/?phone=${whatsappNumber}&text=${encodeURIComponent(message)}&type=phone_number&app_absent=0`
}

const services = [
  { number: '01', title: 'Experiencias web', eyebrow: 'SITIOS QUE SE SIENTEN A LA ALTURA DE TU MARCA.', body: 'Interfaces de alto nivel, rápidas y con una personalidad imposible de confundir.', tags: ['Sitios premium', 'E-commerce', 'Apps web'], icon: Code2 },
  { number: '02', title: 'Software a medida', eyebrow: 'SISTEMAS DISEÑADOS PARA TU FORMA DE OPERAR.', body: 'Herramientas digitales que eliminan fricción y hacen crecer tu operación.', tags: ['Operaciones', 'Inventarios', 'Bases de datos'], icon: Database },
  { number: '03', title: 'Automatización', eyebrow: 'MENOS REPETICIÓN. MÁS IMPACTO.', body: 'Conectamos tus procesos para que tu equipo se enfoque en lo que sí mueve el negocio.', tags: ['Flujos', 'Integraciones', 'Notificaciones'], icon: Zap },
  { number: '04', title: 'Dirección digital', eyebrow: 'LA RUTA CORRECTA ANTES DE ESCRIBIR CÓDIGO.', body: 'Convertimos una idea ambiciosa en una hoja de ruta clara, medible y ejecutable.', tags: ['Estrategia', 'Auditorías', 'Roadmaps'], icon: GitBranch },
]

type Project = {
  id: string
  name: string
  type: string
  description: string
  stack: string[]
  accent: string
  visual: string
  role: string
  highlights: string[]
  demoUrl: string
}

const fallbackProjects: Project[] = [
  { id: '01', name: 'MOTOBOX', type: 'SISTEMA INTEGRAL PARA LAVADO DE MOTOS', description: 'Plataforma para agendar lavados y centralizar la operación diaria del negocio.', stack: ['TypeScript'], accent: 'blue', visual: 'M', role: 'Diseño y desarrollo de principio a fin', highlights: ['Agenda de citas', 'Registros del negocio', 'Cálculos y actualizaciones en tiempo real', 'Cuentas por empleado y de la empresa'], demoUrl: 'https://motobox-premium.vercel.app/' },
  { id: '02', name: 'PROGRAMADOR DE TURNOS', type: 'HERRAMIENTA INTERNA · DORIA', description: 'Sistema que mejoró la organización y consulta de turnos del equipo con información actualizada en tiempo real.', stack: ['Google Apps Script'], accent: 'violet', visual: 'P', role: 'Proyecto desarrollado individualmente', highlights: ['Programación de turnos', 'Consulta de horarios por el equipo', 'Información de turnos en tiempo real'], demoUrl: 'https://script.google.com/macros/s/AKfycbybV-JXPqYQIfLnRiE3K606JR89iqPZtkXwNGKgQ9_Mvzh8RCVVZ4PYS2hwkrwgmHk7kw/exec' },
]

const goals = ['Necesito un sitio web', 'Necesito software', 'Quiero automatizar algo', 'Tengo una idea', 'Necesito asesoría', 'Algo diferente']
const timelines = ['Lo antes posible', 'En las próximas semanas', 'Estoy explorando opciones']
const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max)

type LightningPoint = { x: number; y: number }

const createLightningPoints = (start: LightningPoint, end: LightningPoint) => {
  let points = [start, end]
  let displacement = Math.hypot(end.x - start.x, end.y - start.y) * 0.28

  for (let iteration = 0; iteration < 5; iteration += 1) {
    const nextPoints = [points[0]]

    for (let index = 0; index < points.length - 1; index += 1) {
      const first = points[index]
      const second = points[index + 1]
      const dx = second.x - first.x
      const dy = second.y - first.y
      const length = Math.hypot(dx, dy) || 1
      const offset = (Math.random() * 2 - 1) * displacement

      nextPoints.push({
        x: (first.x + second.x) / 2 - (dy / length) * offset,
        y: (first.y + second.y) / 2 + (dx / length) * offset,
      }, second)
    }

    points = nextPoints
    displacement *= 0.55
  }

  return points
}

function drawLightningBolt(
  context: CanvasRenderingContext2D,
  start: LightningPoint,
  end: LightningPoint,
  width: number,
  generation: number,
  height: number,
) {
  const points = createLightningPoints(start, end)
  const alpha = generation === 0 ? 1 : generation === 1 ? 0.68 : generation === 2 ? 0.4 : 0.22

  context.save()
  context.globalCompositeOperation = 'lighter'
  context.lineCap = 'round'
  context.lineJoin = 'round'
  context.beginPath()
  context.moveTo(points[0].x, points[0].y)
  points.slice(1).forEach((point) => context.lineTo(point.x, point.y))

  context.strokeStyle = 'rgba(255, 158, 45, 0.28)'
  context.lineWidth = width * (generation === 0 ? 6.5 : 4.5)
  context.shadowColor = 'rgba(255, 174, 56, 0.72)'
  context.shadowBlur = generation === 0 ? 27 : 14
  context.globalAlpha = alpha * 0.52
  context.stroke()

  context.strokeStyle = 'rgba(255, 207, 116, 0.88)'
  context.lineWidth = width * (generation === 0 ? 2.3 : 1.8)
  context.shadowColor = 'rgba(255, 212, 137, 0.9)'
  context.shadowBlur = generation === 0 ? 8 : 4
  context.globalAlpha = alpha * 0.82
  context.stroke()

  context.strokeStyle = '#fff9e8'
  context.lineWidth = width * (generation === 0 ? 0.68 : 0.54)
  context.shadowColor = '#fff5cf'
  context.shadowBlur = generation === 0 ? 4 : 2
  context.globalAlpha = alpha
  context.stroke()
  context.restore()

  if (generation >= 3) return

  const length = Math.hypot(end.x - start.x, end.y - start.y)
  const branchCount = generation === 0 ? 8 : generation === 1 ? 5 : 3
  const stride = Math.max(4, Math.floor((points.length - 2) / branchCount))

  for (let index = stride; index < points.length - stride; index += stride) {
    const branchChance = generation === 0 ? 0.62 : generation === 1 ? 0.58 : 0.52
    if (Math.random() > branchChance) continue

    const before = points[Math.max(0, index - 2)]
    const after = points[Math.min(points.length - 1, index + 2)]
    const angle = Math.atan2(after.y - before.y, after.x - before.x)
    const direction = Math.random() < 0.5 ? -1 : 1
    const branchAngle = angle + direction * (0.58 + Math.random() * 0.82)
    const branchLength = length * (generation === 0 ? 0.2 + Math.random() * 0.14 : 0.14 + Math.random() * 0.12)
    const branchEnd = {
      x: points[index].x + Math.cos(branchAngle) * branchLength,
      y: clamp(points[index].y + Math.sin(branchAngle) * branchLength, height * 0.05, height * 0.95),
    }

    drawLightningBolt(context, points[index], branchEnd, width * 0.58, generation + 1, height)
  }
}

function drawLightning(canvas: HTMLCanvasElement) {
  const context = canvas.getContext('2d')
  if (!context) throw new Error('Unable to create the lightning canvas context.')

  const width = window.innerWidth
  const height = window.innerHeight
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(4_000_000 / (width * height)))
  canvas.width = Math.round(width * pixelRatio)
  canvas.height = Math.round(height * pixelRatio)
  context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
  context.clearRect(0, 0, width, height)

  const leftStartY = height * (0.32 + Math.random() * 0.36)
  const rightStartY = height * (0.32 + Math.random() * 0.36)
  const leftReach = width * (0.28 + Math.random() * 0.07)
  const rightReach = width * (0.27 + Math.random() * 0.08)

  drawLightningBolt(context, { x: -8, y: leftStartY }, {
    x: leftReach,
    y: clamp(leftStartY + (Math.random() - 0.5) * height * 0.24, height * 0.08, height * 0.92),
  }, 2.1, 0, height)

  drawLightningBolt(context, { x: width + 8, y: rightStartY }, {
    x: width - rightReach,
    y: clamp(rightStartY + (Math.random() - 0.5) * height * 0.24, height * 0.08, height * 0.92),
  }, 2.1, 0, height)
}

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [selectedGoal, setSelectedGoal] = useState('')
  const [selectedTimeline, setSelectedTimeline] = useState('')
  const [projects, setProjects] = useState<Project[]>(fallbackProjects)
  const [projectsError, setProjectsError] = useState('')
  const cursorRef = useRef<HTMLDivElement>(null)
  const mascotRef = useRef<HTMLDivElement>(null)
  const scrollLightningRef = useRef<HTMLDivElement>(null)
  const scrollLightningCanvasRef = useRef<HTMLCanvasElement>(null)
  const leftPupilRef = useRef<HTMLSpanElement>(null)
  const rightPupilRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    fetch('/api/github/projects')
      .then((response) => {
        if (!response.ok) throw new Error('GitHub projects request failed')
        return response.json()
      })
      .then((data: { projects?: Project[] }) => {
        if (!data.projects?.length) throw new Error('GitHub returned no projects')
        setProjects(data.projects)
      })
      .catch(() => setProjectsError('No pudimos sincronizar los proyectos de GitHub.'))
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('is-visible')), { threshold: 0.12 })
    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [projects])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const sections = Array.from(document.querySelectorAll<HTMLElement>('.site-shell > section'))
    const sectionAtScrollLine = () => {
      const line = window.innerHeight * 0.56
      return sections.find((section) => {
        const bounds = section.getBoundingClientRect()
        return bounds.top <= line && bounds.bottom > line
      }) ?? null
    }

    let previousScrollY = window.scrollY
    let previousSection = sectionAtScrollLine()
    let removeLightningTimeout: number | undefined

    const handleScroll = () => {
      const currentScrollY = window.scrollY
      const scrollingDown = currentScrollY > previousScrollY
      previousScrollY = currentScrollY

      const currentSection = sectionAtScrollLine() ?? (scrollingDown ? sections[sections.length - 1] ?? null : null)
      if (scrollingDown && currentSection && currentSection !== previousSection) {
        const lightning = scrollLightningRef.current
        const canvas = scrollLightningCanvasRef.current
        if (lightning && canvas) {
          lightning.classList.remove('is-active')
          drawLightning(canvas)
          void lightning.offsetWidth
          lightning.classList.add('is-active')

          if (removeLightningTimeout !== undefined) window.clearTimeout(removeLightningTimeout)
          removeLightningTimeout = window.setTimeout(() => lightning.classList.remove('is-active'), 1200)
        }
      }

      previousSection = currentSection
    }

    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (removeLightningTimeout !== undefined) window.clearTimeout(removeLightningTimeout)
    }
  }, [])

  useEffect(() => {
    const updatePointer = (event: PointerEvent) => {
      cursorRef.current?.style.setProperty('transform', `translate3d(${event.clientX}px, ${event.clientY}px, 0)`)

      const mascotBounds = mascotRef.current?.getBoundingClientRect()
      if (!mascotBounds) return

      const deltaX = event.clientX - (mascotBounds.left + mascotBounds.width / 2)
      const deltaY = event.clientY - (mascotBounds.top + mascotBounds.height * 0.453)
      const distance = Math.hypot(deltaX, deltaY)
      const travel = Math.min(distance / 220, 1) * mascotBounds.width * 0.022
      const lookX = distance ? (deltaX / distance) * travel : 0
      const lookY = distance ? (deltaY / distance) * travel : 0

      for (const pupil of [leftPupilRef.current, rightPupilRef.current]) {
        if (!pupil) continue

        pupil.style.setProperty('--look-x', `${lookX}px`)
        pupil.style.setProperty('--look-y', `${lookY}px`)
      }
    }

    window.addEventListener('pointermove', updatePointer, { passive: true })

    return () => {
      window.removeEventListener('pointermove', updatePointer)
    }
  }, [])

  const closeMenu = () => setMenuOpen(false)

  const updateProjectTilt = (event: MouseEvent<HTMLElement>) => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 801px) and (prefers-reduced-motion: no-preference)').matches) return

    const bounds = event.currentTarget.getBoundingClientRect()
    if (!bounds.width || !bounds.height) return

    const x = (event.clientX - bounds.left) / bounds.width
    const y = (event.clientY - bounds.top) / bounds.height
    event.currentTarget.style.setProperty('--project-tilt-x', `${(0.5 - y) * 4}deg`)
    event.currentTarget.style.setProperty('--project-tilt-y', `${(x - 0.5) * 4}deg`)
    event.currentTarget.style.setProperty('--project-light-x', `${x * 100}%`)
    event.currentTarget.style.setProperty('--project-light-y', `${y * 100}%`)
  }

  const resetProjectTilt = (event: MouseEvent<HTMLElement>) => {
    event.currentTarget.style.removeProperty('--project-tilt-x')
    event.currentTarget.style.removeProperty('--project-tilt-y')
    event.currentTarget.style.removeProperty('--project-light-x')
    event.currentTarget.style.removeProperty('--project-light-y')
  }

  const scrollToContact = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    const contact = document.getElementById('contacto')
    if (!contact) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      contact.scrollIntoView()
      return
    }

    const root = document.documentElement
    const previousScrollBehavior = root.style.scrollBehavior
    root.style.scrollBehavior = 'auto'
    const startY = window.scrollY
    const distance = contact.getBoundingClientRect().top
    const duration = 1200
    const startTime = performance.now()
    const animateScroll = (time: number) => {
      const progress = Math.min((time - startTime) / duration, 1)
      const easedProgress = progress < 0.5
        ? 4 * progress * progress * progress
        : 1 - Math.pow(-2 * progress + 2, 3) / 2
      window.scrollTo(0, startY + distance * easedProgress)
      if (progress < 1) {
        window.requestAnimationFrame(animateScroll)
      } else {
        root.style.scrollBehavior = previousScrollBehavior
      }
    }

    window.requestAnimationFrame(animateScroll)
  }

  return (
    <>
    <main className="site-shell">
      <div className="custom-cursor" ref={cursorRef} aria-hidden="true" />
      <header className="nav-wrap"><nav className="nav container"><a className="wordmark" href="#inicio"><span className="wordmark-mark">P</span>ITSOFLUX<span className="wordmark-dot">.</span></a><div className={`nav-links ${menuOpen ? 'is-open' : ''}`}><a href="#trabajo" onClick={closeMenu}>Trabajo</a><a href="#atencion" onClick={closeMenu}>Atención</a><a href="#servicios" onClick={closeMenu}>Servicios</a><a href="#estandar" onClick={closeMenu}>Estándar</a><a href="#contacto" onClick={closeMenu}>Contacto</a></div><a className="nav-cta" href="#contacto" onClick={scrollToContact}>Iniciar un proyecto <ArrowUpRight /></a><button className="mobile-toggle" aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button></nav></header>

      <section className="hero" id="inicio"><div className="hero-grid" /><div className="orb orb-one" /><div className="orb orb-two" /><div className="hero-noise" /><div className="container hero-content"><div className="hero-copy reveal is-visible"><p className="kicker"><span className="status-dot" /> DESARROLLO WEB Y SOFTWARE A MEDIDA</p><h1>DISEÑA.<br /><em>CONSTRUYE.</em><br />TRASCIENDE.</h1><p className="hero-lede">Diseño y desarrollo sitios web y herramientas digitales para que tu negocio venda y opere con menos fricción. Atención cercana en Mosquera y Funza, desde cualquier lugar.</p><div className="hero-actions"><a className="button button-primary" href="#trabajo">Ver proyectos <ArrowUpRight /></a><a className="button button-ghost" href={getWhatsAppUrl(selectedGoal, selectedTimeline)} target="_blank" rel="noreferrer">Hablemos <ArrowDownRight /></a></div></div><div className="hero-visual reveal is-visible"><div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" /><div className="visual-orbit orbit-three" /><div className="visual-core"><div className="core-grid" /><div className="core-sphere" /><img src={logoUrl} alt="Emblema futurista dorado y negro de Pitsoflux" /></div><div className="visual-label label-top">PITSOFLUX</div><div className="visual-label label-bottom">IDEAS → IMPACTO</div><span className="visual-dot dot-a" /><span className="visual-dot dot-b" /></div></div><div className="scroll-cue"><span>DESLIZA PARA EXPLORAR</span><div className="scroll-line" /></div></section>

      <section className="intro section reveal"><div className="container intro-layout"><p className="section-index">QUIÉNES SOMOS</p><div><h2>NO HACEMOS<br /><span>LO DE SIEMPRE.</span></h2><div className="intro-bottom"><p>Soy desarrollador y construyo soluciones digitales de principio a fin. Mi experiencia incluye herramientas internas para Doria y plataformas como MOTOBOX.</p><div className="floating-words"><span>ESTRATEGIA</span><span>DISEÑO</span><span>SOFTWARE</span><span>INNOVACIÓN</span><span>PRODUCTO</span><span>IMPACTO</span></div></div></div></div></section>

      <section className="regional section reveal" id="atencion"><div className="regional-glow" /><div className="container regional-layout"><div><p className="section-index">ATENCIÓN PRIORITARIA</p><h2>MOSQUERA<br /><span>Y FUNZA.</span></h2><p className="regional-lede">Donde empieza nuestra cercanía. En Mosquera y Funza contamos con asistencia personal presencial y acompañamiento sincrónico para convertir tus ideas en soluciones reales.</p></div><div className="regional-options"><div className="regional-card featured"><span className="regional-pin">01</span><div><h3>Presencial + sincrónica</h3><p>En Mosquera y Funza puedes elegir sesiones cara a cara o reuniones en vivo, con seguimiento cercano y un equipo siempre presente.</p><strong>PRIORIDAD LOCAL</strong></div></div><div className="regional-card"><span className="regional-pin">02</span><div><h3>Sincrónica</h3><p>Para las demás ciudades: reuniones en vivo, seguimiento cercano y un equipo siempre presente.</p><strong>DESDE CUALQUIER CIUDAD</strong></div></div><a className="button button-primary regional-button" href={getWhatsAppUrl(selectedGoal)} target="_blank" rel="noreferrer">Agendar una conversación <ArrowUpRight /></a></div></div></section><section className="services section" id="servicios"><div className="container"><div className="section-heading reveal"><p className="section-index">CAPACIDADES</p><h2>LA TECNOLOGÍA<br /><span>CON INTENCIÓN.</span></h2><p className="heading-note">Un socio estratégico para llevar tu visión a otro nivel.</p></div><div className="service-list">{services.map((service, index) => { const Icon = service.icon; return <article className="service-row reveal" style={{ transitionDelay: `${index * 70}ms` }} key={service.number}><div className="service-number">{service.number}</div><div className="service-icon"><Icon /></div><div className="service-main"><h3>{service.title}</h3><p className="service-eyebrow">{service.eyebrow}</p><p className="service-body">{service.body}</p><div className="tag-list">{service.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div><ArrowUpRight className="service-arrow" /></article> })}</div></div></section>

      <section className="work section" id="trabajo">
        <div className="container">
          <div className="work-head reveal">
            <div>
              <p className="section-index">PROYECTOS DESTACADOS</p>
              <h2>HECHO PARA<br /><span>RESOLVER.</span></h2>
            </div>
            <div className="work-head-note">
              <p>Estos son solo algunos de los proyectos que he desarrollado. También he creado muchas otras soluciones digitales a medida.</p>
              <a className="text-link" href="#contacto">Hablemos de un proyecto similar <ArrowUpRight /></a>
            </div>
          </div>
          <div className="project-list">
            {projectsError ? <p className="project-load-error" role="alert">{projectsError}</p> : null}
            {projects.map((project, index) => (
              <article className={`project-card ${project.accent} reveal`} key={project.id} style={{ transitionDelay: `${index * 120}ms` }} onMouseMove={updateProjectTilt} onMouseLeave={resetProjectTilt}>
                <div className="project-card-inner">
                  <div className="project-info">
                    <h3 className={project.name === 'PROGRAMADOR DE TURNOS' ? 'project-title-long' : undefined}>{project.name}</h3>
                    <p className="project-type">{project.type}</p>
                    <p className="project-description">{project.description}</p>
                    <p className="project-role">{project.role}</p>
                    <ul className="project-highlights">{project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
                    <div className="stack">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
                    <div className="project-links"><a className="text-link" href={project.demoUrl} target="_blank" rel="noreferrer">Ver proyecto <ArrowUpRight /></a></div>
                  </div>
                  <div className="project-visual">
                    <div className="project-grid" />
                    <div className="project-letter">{project.visual}</div>
                    <div className="project-glow" />
                    <div className="project-corner">PITSOFLUX · 2026</div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="philosophy section" id="estandar"><div className="container"><p className="section-index reveal">EL ESTÁNDAR PITSOFLUX</p><h2 className="reveal">LA DIFERENCIA<br /><span>VIVE EN EL DETALLE.</span></h2><div className="principles">{[['01','PRECISIÓN','Cada decisión tiene una razón.'],['02','DISTINCIÓN','Sin plantillas. Sin soluciones genéricas.'],['03','CLARIDAD','Lo complejo debe sentirse simple.'],['04','PROYECCIÓN','Construimos pensando en lo que sigue.']].map(([n,t,d], index) => <div className="principle reveal" style={{ transitionDelay: `${index * 80}ms` }} key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></div>)}</div></div></section>

      <section className="problem section">
        <div className="container problem-layout">
          <div className="reveal">
            <p className="section-index">EL PRIMER PASO</p>
            <h2>HABLEMOS DE<br /><span>LO QUE NECESITAS.</span></h2>
            <p className="problem-copy">Elige un par de opciones y te preparo un mensaje para empezar la conversación. Sin formularios largos ni presupuesto obligatorio.</p>
          </div>
          <div className="brief-builder reveal">
            <p className="brief-label">01 · ¿QUÉ NECESITAS?</p>
            <div className="goal-list">
              {goals.map(goal => (
                <button className={`goal ${selectedGoal === goal ? 'selected' : ''}`} key={goal} aria-pressed={selectedGoal === goal} onClick={() => setSelectedGoal(goal)}>
                  <span>{goal}</span><ArrowUpRight />
                </button>
              ))}
            </div>
            <p className="brief-label brief-timeline-label">02 · ¿CUÁNDO TE GUSTARÍA EMPEZAR? <span>OPCIONAL</span></p>
            <div className="timeline-list">
              {timelines.map(timeline => (
                <button className={`timeline-option ${selectedTimeline === timeline ? 'selected' : ''}`} key={timeline} aria-pressed={selectedTimeline === timeline} onClick={() => setSelectedTimeline(timeline)}>
                  {timeline}
                </button>
              ))}
            </div>
            {selectedGoal
              ? <a className="button button-primary brief-submit" href={getWhatsAppUrl(selectedGoal, selectedTimeline)} target="_blank" rel="noreferrer"><MessageCircle /> Continuar por WhatsApp <ArrowUpRight /></a>
              : <p className="brief-hint">Selecciona qué necesitas para preparar el mensaje.</p>}
            <p className="brief-note">No hace falta definir presupuesto antes de conversar.</p>
          </div>
        </div>
      </section>

      <section className="manifesto"><div className="manifesto-glow" /><div className="container"><p className="section-index reveal">EL SIGUIENTE MOVIMIENTO</p><h2 className="reveal"><span>TU IDEA</span><span>PUEDE SER</span><strong>LA SIGUIENTE.</strong></h2><div className="process-line"><span>IDEA</span><i>→</i><span>DISEÑO</span><i>→</i><span>CÓDIGO</span><i>→</i><span>LANZAMIENTO</span></div><a className="button button-primary" href={getWhatsAppUrl(selectedGoal)} target="_blank" rel="noreferrer">Hagámoslo real <ArrowUpRight /></a></div></section>

      <section className="contact section" id="contacto"><div className="container contact-layout"><div className="contact-intro reveal"><p className="section-index">TU TURNO</p><h2>¿TIENES UN<br /><span>PROYECTO EN MENTE?</span></h2><p>No necesitas tener todo definido. Cuéntanos qué imaginas y lo aterrizamos juntos, paso a paso y sin compromiso.</p><div className="contact-details"><a href="mailto:hola@pitsoflux.com"><Mail /> hola@pitsoflux.com</a><a href={getWhatsAppUrl(selectedGoal)} target="_blank" rel="noreferrer"><MessageCircle /> +57 314 411 0953 · WhatsApp</a></div></div><div className="contact-process reveal"><p className="kicker">ASÍ LO HACEMOS REAL</p><div className="contact-step"><span>01</span><div><h3>Nos cuentas tu idea</h3><p>Puede estar apenas empezando; te ayudamos a darle forma.</p></div></div><div className="contact-step"><span>02</span><div><h3>Definimos lo importante</h3><p>Hablamos de objetivos, tiempos y el alcance que necesitas.</p></div></div><div className="contact-step"><span>03</span><div><h3>Te proponemos un plan</h3><p>Recibes una ruta clara para empezar a construir.</p></div></div><a className="button button-primary contact-whatsapp" href={getWhatsAppUrl(selectedGoal)} target="_blank" rel="noreferrer"><MessageCircle /> Cuéntanos por WhatsApp <ArrowUpRight /></a><p className="contact-note">Al tocar el botón, se abrirá WhatsApp con un mensaje listo para enviar.</p></div></div></section>

      <footer className="footer"><div className="container footer-top"><a className="wordmark" href="#inicio"><span className="wordmark-mark">P</span>ITSOFLUX<span className="wordmark-dot">.</span></a><p>Soluciones digitales más allá de lo esperado.</p><div className="socials" aria-label="Redes sociales"><a href="https://www.instagram.com/pitsoflux/" target="_blank" rel="noreferrer" aria-label="Instagram de Pitsoflux"><AtSign /><span>Instagram</span></a><a href={getWhatsAppUrl(selectedGoal)} target="_blank" rel="noreferrer" aria-label="WhatsApp de Pitsoflux"><MessageCircle /><span>WhatsApp</span></a></div></div><div className="container footer-bottom"><span>© 2026 Pitsoflux. Todos los derechos reservados.</span><span>Desde cualquier lugar. Para cualquier futuro.</span></div></footer>
    </main>
    <div className="scroll-lightning-layer" ref={scrollLightningRef} aria-hidden="true">
      <div className="scroll-lightning-flare" />
      <canvas className="scroll-lightning-canvas" ref={scrollLightningCanvasRef} />
    </div>
    <div className="floating-mascot" ref={mascotRef} aria-hidden="true">
      <Image src={mascotImage} alt="" sizes="(max-width: 800px) 118px, 156px" />
      <span className="mascot-eye-mask mascot-eye-mask-left" />
      <span className="mascot-eye-mask mascot-eye-mask-right" />
      <span className="mascot-pupil mascot-pupil-left" ref={leftPupilRef}><i /></span>
      <span className="mascot-pupil mascot-pupil-right" ref={rightPupilRef}><i /></span>
    </div>
    </>
  )
}
