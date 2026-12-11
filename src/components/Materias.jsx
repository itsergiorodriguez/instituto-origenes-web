// ============================================================
//  Materias — solapas con el científico presentando cada materia
//  ------------------------------------------------------------
//  - Los textos salen de "materias" en site.js.
//  - "activa" guarda qué solapa está elegida (estado de React).
//  - Al cambiar de solapa, el científico entra con una animación
//    (la clave key={m.id} hace que React lo vuelva a dibujar).
// ============================================================
import { useRef, useState } from 'react'
import { Check, Sigma, Orbit, FlaskConical, Dna } from 'lucide-react'
import Patito from './Patito'
import { materias } from '../data/site'
import './Materias.css'

// Las 6 poses del científico (imágenes en src/assets/cientifico)
import saludo from '../assets/cientifico/cientifico-saludo.webp'
import eureka from '../assets/cientifico/cientifico-eureka.webp'
import tubo from '../assets/cientifico/cientifico-tubo.webp'
import pizarron from '../assets/cientifico/cientifico-pizarron.webp'
import lupa from '../assets/cientifico/cientifico-lupa.webp'
import iman from '../assets/cientifico/cientifico-iman.webp'

const poses = { saludo, eureka, tubo, pizarron, lupa, iman }
const iconos = { matematica: Sigma, fisica: Orbit, quimica: FlaskConical, biologia: Dna }

export default function Materias() {
  const [activa, setActiva] = useState(0)
  const botones = useRef([])
  const m = materias[activa]

  // Flechas izquierda/derecha para moverse entre solapas con el teclado
  const alTeclado = (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    const paso = e.key === 'ArrowRight' ? 1 : -1
    const nueva = (activa + paso + materias.length) % materias.length
    setActiva(nueva)
    botones.current[nueva]?.focus()
  }

  return (
    <section id="materias" className="banda banda--azul materias-sec">
      <div className="contenedor">
        <div className="encabezado reveal">
          <h2>Las materias, <span className="mano">contadas por el profe</span></h2>
          <p>Elegí una materia y descubrí qué repasamos para que llegues con base al ingreso.</p>
        </div>

        <div className="solapas reveal" role="tablist" aria-label="Materias" onKeyDown={alTeclado}>
          {materias.map((mat, i) => {
            const Icono = iconos[mat.id] || Sigma
            return (
              <button
                key={mat.id}
                ref={(el) => (botones.current[i] = el)}
                role="tab"
                id={`solapa-${mat.id}`}
                aria-selected={i === activa}
                aria-controls="panel-materia"
                tabIndex={i === activa ? 0 : -1}
                className={`solapa ${i === activa ? 'solapa--activa' : ''}`}
                onClick={() => setActiva(i)}
              >
                <Icono size={20} aria-hidden="true" /> {mat.nombre}
                {mat.opcional && <small>opcional</small>}
              </button>
            )
          })}
        </div>

        <div
          className="panel reveal"
          role="tabpanel"
          id="panel-materia"
          aria-labelledby={`solapa-${m.id}`}
        >
          <div className="panel__profe" key={`profe-${m.id}`}>
            <p className="panel__globo">{m.frase}</p>
            <img src={poses[m.pose] || saludo} alt={`El profe de Orígenes presentando ${m.nombre}`} width="320" height="592" />
          </div>

          <div className="panel__info" key={`info-${m.id}`}>
            <h3>{m.nombre}</h3>
            <p className="panel__detalle">{m.detalle}</p>
            <ul className="panel__temas">
              {m.temas.map((t) => (
                <li key={t}><Check size={18} aria-hidden="true" /> {t}</li>
              ))}
            </ul>

            <div className="pizarron">
              <p className="pizarron__formulas">
                {m.pizarron.map((f, i) => <span key={f} className={i % 2 ? 'amarilla' : ''}>{f}</span>)}
              </p>
              {m.ayudante && (
                <div className="ayudante">
                  <p className="ayudante__globo">¡Yo te ayudo con los números!</p>
                  <Patito size={96} />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
