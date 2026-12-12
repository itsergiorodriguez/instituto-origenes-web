// ============================================================
//  Hero — primera pantalla
//  A la izquierda, el mensaje y los botones.
//  A la derecha, un átomo animado con el logo en el centro
//  y fórmulas flotando (las tres ciencias del curso).
// ============================================================
import { useEffect, useRef } from 'react'
import { ArrowDown, Users, MapPin, Sparkles } from 'lucide-react'
import IconoWhatsApp from './IconoWhatsApp'
import logo from '../assets/logo-origenes.webp'
import { contacto } from '../data/site'
import './Hero.css'

// Las órbitas: cada una es una elipse girada y con su "electrón"
const orbitas = [
  { giro: 0, duracion: 7 },
  { giro: 60, duracion: 9 },
  { giro: 120, duracion: 11 },
]

const formulas = ['E = m·c²', 'F = m·a', 'H₂O', 'x² + y² = r²', 'v = Δx / Δt', 'pH = −log[H⁺]']

export default function Hero() {
  const svgRef = useRef(null)

  // Si la persona pidió menos movimiento en su sistema, pausamos el átomo
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      svgRef.current?.pauseAnimations?.()
    }
  }, [])

  return (
    <section id="inicio" className="hero">
      <div className="contenedor hero__grid">
        <div className="hero__texto">
          <p className="hero__etiqueta">Preuniversitario de Ciencias · {contacto.ubicacion}</p>
          <h1>
            Antes de entrar a la universidad,
            <span className="mano"> preparate.</span>
          </h1>
          <p className="hero__bajada">
            Matemática, Física y Química para llegar al ingreso con una base sólida.
            No importa la carrera ni la universidad que elijas: acá construimos la base que todas piden.
          </p>
          <div className="hero__botones">
            <a className="btn btn--amarillo" href={contacto.whatsapp} target="_blank" rel="noopener noreferrer">
              <IconoWhatsApp size={20} aria-hidden="true" /> Escribinos por WhatsApp
            </a>
            <a className="btn btn--borde" href="#curso">
              Conocé el curso <ArrowDown size={18} aria-hidden="true" />
            </a>
          </div>
          <ul className="hero__datos">
            <li><Users size={18} aria-hidden="true" /> Grupos reducidos</li>
            <li><MapPin size={18} aria-hidden="true" /> Clases presenciales</li>
            <li><a href="#para-quien" className="hero__enlace"><Sparkles size={18} aria-hidden="true" /> Para jóvenes y adultos</a></li>
          </ul>
        </div>

        <div className="hero__atomo" aria-hidden="true">
          <div className="hero__brillo" />
          <svg ref={svgRef} viewBox="0 0 600 600" className="hero__svg">
            <defs>
              <linearGradient id="orbitaGrad" x1="0" x2="1">
                <stop offset="0" stopColor="#ffc000" stopOpacity="0.15" />
                <stop offset="0.5" stopColor="#ffc000" stopOpacity="0.9" />
                <stop offset="1" stopColor="#ffc000" stopOpacity="0.15" />
              </linearGradient>
            </defs>
            {orbitas.map((o, i) => (
              <g key={i} transform={`rotate(${o.giro} 300 300)`}>
                <ellipse cx="300" cy="300" rx="270" ry="92" fill="none" stroke="url(#orbitaGrad)" strokeWidth="2" />
                <circle r="9" fill="#ffc000">
                  <animateMotion
                    dur={`${o.duracion}s`}
                    repeatCount="indefinite"
                    path="M 30 300 a 270 92 0 1 0 540 0 a 270 92 0 1 0 -540 0"
                  />
                </circle>
              </g>
            ))}
          </svg>
          <img className="hero__logo" src={logo} alt="" width="200" height="200" />
          {formulas.map((f, i) => (
            <span key={f} className={`formula formula--${i}`}>{f}</span>
          ))}
        </div>
      </div>

      {/* Camino punteado, el mismo dibujo que usan en Instagram */}
      <svg className="hero__camino" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 80 C 240 10, 420 120, 720 60 S 1200 20, 1440 70" fill="none" stroke="#ffc000" strokeWidth="3" strokeDasharray="2 14" strokeLinecap="round" />
        <circle cx="300" cy="64" r="9" fill="#ffc000" />
        <circle cx="720" cy="60" r="9" fill="#ffc000" />
        <circle cx="1140" cy="38" r="9" fill="#ffc000" />
      </svg>
    </section>
  )
}
