// ============================================================
//  Curso — la ficha del curso y las materias
//  Los cursos salen de la lista "cursos" en site.js:
//  si Julián abre un curso nuevo, se agrega ahí y aparece solo.
// ============================================================
import { CalendarDays, Clock, MapPin, Users } from 'lucide-react'

import Icono from './Icono'
import { cursos, materias, contacto } from '../data/site'
import './Curso.css'
import IconoWhatsApp from './IconoWhatsApp'
export default function Curso() {
  return (
    <section id="curso" className="banda banda--crema">
      <div className="contenedor curso">
        <div className="curso__materias">
          <div className="encabezado reveal">
            <h2>Tres ciencias, <span className="mano">una base sólida</span></h2>
            <p>Repasamos y afianzamos los temas que todos los ingresos de carreras científicas dan por sabidos.</p>
          </div>
          <div className="materias">
            {materias.map((m, i) => (
              <article key={m.nombre} className={`materia reveal ${m.opcional ? 'materia--opcional' : ''}`} style={{ transitionDelay: `${i * 80}ms` }}>
                <div className="materia__icono"><Icono nombre={m.icono} size={28} /></div>
                <div>
                  <h3>{m.nombre}</h3>
                  <p>{m.detalle}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {cursos.map((c) => (
          <aside key={c.nombre} className="ficha reveal">
            <p className="ficha__sello">Inscripciones abiertas</p>
            <h3>{c.nombre}</h3>
            <ul className="ficha__datos">
              <li><Clock size={20} aria-hidden="true" /> <span>Duración</span> <strong>{c.duracion}</strong></li>
              <li><MapPin size={20} aria-hidden="true" /> <span>Modalidad</span> <strong>{c.modalidad}</strong></li>
              <li><Users size={20} aria-hidden="true" /> <span>Cursada</span> <strong>{c.grupo}</strong></li>
            </ul>
            <div className="ficha__chips">
              {c.materias.map((m) => <span key={m}>{m}</span>)}
            </div>
            <p className="ficha__estado"><CalendarDays size={18} aria-hidden="true" /> {c.estado}</p>
            <a className="btn btn--amarillo ficha__btn" href={contacto.whatsapp} target="_blank" rel="noopener noreferrer">
              <IconoWhatsApp size={20} aria-hidden="true" /> Consultá por cupos
            </a>
          </aside>
        ))}
      </div>
    </section>
  )
}
