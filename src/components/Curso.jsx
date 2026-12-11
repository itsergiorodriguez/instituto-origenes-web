// ============================================================
//  Curso — qué incluye el curso + la ficha con los datos
//  Los cursos salen de la lista "cursos" en site.js:
//  si Julián abre un curso nuevo, se agrega ahí y aparece solo.
// ============================================================
import { CalendarDays, Clock, MapPin, Users, Target, NotebookPen, LineChart } from 'lucide-react'
import IconoWhatsApp from './IconoWhatsApp'
import { cursos, contacto } from '../data/site'
import './Curso.css'

const incluye = [
  { Icono: Users, titulo: 'Grupos reducidos', texto: 'Pocos alumnos por grupo para atender a cada uno.' },
  { Icono: Target, titulo: 'Base para cualquier carrera', texto: 'Los contenidos que piden todos los ingresos de ciencias.' },
  { Icono: NotebookPen, titulo: 'Práctica guiada', texto: 'Ejercicios en clase desde el primer día.' },
  { Icono: LineChart, titulo: 'Seguimiento', texto: 'Vemos tu avance y reforzamos donde hace falta.' },
]

export default function Curso() {
  return (
    <section id="curso" className="banda banda--crema">
      <div className="contenedor curso">
        <div>
          <div className="encabezado reveal">
            <h2>Un curso, <span className="mano">una base sólida</span></h2>
            <p>Repasamos y afianzamos los temas que todos los ingresos de carreras científicas dan por sabidos.</p>
          </div>
          <div className="incluye">
            {incluye.map(({ Icono, titulo, texto }, i) => (
              <article key={titulo} className="incluye__item reveal" style={{ transitionDelay: `${i * 80}ms` }}>
                <div className="incluye__icono"><Icono size={26} strokeWidth={1.8} aria-hidden="true" /></div>
                <div>
                  <h3>{titulo}</h3>
                  <p>{texto}</p>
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
              <IconoWhatsApp size={20} /> Consultá por cupos
            </a>
          </aside>
        ))}
      </div>
    </section>
  )
}
