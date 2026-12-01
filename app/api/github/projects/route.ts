import { NextResponse } from 'next/server'

export const revalidate = 300

const featuredProjects = {
  MOTOBOX: {
    name: 'MOTOBOX',
    type: 'SISTEMA INTEGRAL PARA LAVADO DE MOTOS',
    description: 'Plataforma para agendar lavados y centralizar la operación diaria del negocio.',
    demoUrl: 'https://motobox-premium.vercel.app/',
    accent: 'blue',
    role: 'Diseño y desarrollo de principio a fin',
    highlights: ['Agenda de citas', 'Registros del negocio', 'Cálculos y actualizaciones en tiempo real', 'Cuentas por empleado y de la empresa'],
  },
  'PROGRAMADOR-DE-TURNOS': {
    name: 'PROGRAMADOR DE TURNOS',
    type: 'HERRAMIENTA INTERNA · DORIA',
    description: 'Sistema que mejoró la organización y consulta de turnos del equipo con información actualizada en tiempo real.',
    demoUrl: 'https://script.google.com/macros/s/AKfycbybV-JXPqYQIfLnRiE3K606JR89iqPZtkXwNGKgQ9_Mvzh8RCVVZ4PYS2hwkrwgmHk7kw/exec',
    accent: 'violet',
    role: 'Proyecto desarrollado individualmente',
    highlights: ['Programación de turnos', 'Consulta de horarios por el equipo', 'Información de turnos en tiempo real'],
  },
}

type GitHubRepository = {
  id: number
  name: string
  description: string | null
  html_url: string
  homepage: string | null
  language: string | null
  fork: boolean
  archived: boolean
  updated_at: string
}

export async function GET() {
  const response = await fetch(
    'https://api.github.com/users/Kevinhho11/repos?per_page=100&sort=updated',
    {
      headers: {
        Accept: 'application/vnd.github+json',
        'User-Agent': 'Pitsoflux-Portfolio',
      },
      next: { revalidate: 300 },
    },
  )

  if (!response.ok) {
    return NextResponse.json({ projects: [] }, { status: 502 })
  }

  const repositories = (await response.json()) as GitHubRepository[]
  const projects = Object.entries(featuredProjects).flatMap(([repositoryName, details], index) => {
    const repository = repositories.find(
      (item) => item.name === repositoryName && !item.fork && !item.archived,
    )
    if (!repository) return []

    return [{
      id: String(index + 1).padStart(2, '0'),
      ...details,
      stack: [repositoryName === 'PROGRAMADOR-DE-TURNOS' ? 'Google Apps Script' : repository.language || 'TypeScript'],
      visual: details.name.charAt(0),
    }]
  })

  return NextResponse.json({ projects })
}
