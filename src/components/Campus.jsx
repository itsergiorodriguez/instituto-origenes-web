// ============================================================
//  Campus — adelanto de lo que viene (membresía / recursos)
//  Hoy es solo un anuncio. Cuando exista el backend, este
//  componente será la puerta de entrada al área de alumnos.
// ============================================================
import { FileText, PlayCircle, NotebookPen } from 'lucide-react'
import './Campus.css'

const items = [
  { Icono: FileText, texto: 'Apuntes en PDF de cada tema' },
  { Icono: NotebookPen, texto: 'Ejercicios para practicar en casa' },
  { Icono: PlayCircle, texto: 'Explicaciones para ver cuando quieras' },
]

export default function Campus() {
  return (
    <section className="banda banda--amarillo campus">
      <div className="contenedor campus__fila">
        <div className="reveal">
          <p className="campus__pronto">Próximamente</p>
          <h2>Campus Orígenes</h2>
          <p className="campus__texto">
            Un espacio para alumnos con material para repasar cuando lo necesites, también después de clase.
          </p>
        </div>
        <ul className="campus__lista reveal">
          {items.map(({ Icono, texto }) => (
            <li key={texto}><Icono size={24} aria-hidden="true" /> {texto}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
