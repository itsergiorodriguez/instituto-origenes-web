// ============================================================
//  Icono — traduce un nombre corto (el que usamos en site.js)
//  a un ícono de la librería lucide-react.
// ============================================================
import {
  School, GraduationCap, UserRound, Sigma, Orbit, FlaskConical, Dna,
  Users, Brain, PencilLine, HeartHandshake,
} from 'lucide-react'

const mapa = {
  school: School,
  grad: GraduationCap,
  adult: UserRound,
  mate: Sigma,
  fisica: Orbit,
  quimica: FlaskConical,
  bio: Dna,
  users: Users,
  brain: Brain,
  pencil: PencilLine,
  heart: HeartHandshake,
}

export default function Icono({ nombre, size = 26 }) {
  const Componente = mapa[nombre] || Sigma
  return <Componente size={size} strokeWidth={1.8} aria-hidden="true" />
}
