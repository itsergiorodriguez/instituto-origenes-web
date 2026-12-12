// ============================================================
//  Motivos — por qué conviene prepararse antes del ingreso
// ============================================================
import { CircleAlert, Trophy } from 'lucide-react'
import { motivos } from '../data/site'
import './Motivos.css'

export default function Motivos() {
  return (
    <section className="banda banda--azul motivos">
      <div className="contenedor">
        <div className="encabezado reveal">
          <h2>La secundaria y la universidad <span className="mano">no son lo mismo</span></h2>
          <p>Por eso tantos jóvenes y adultos llegan al ingreso sintiendo que su base no alcanza.</p>
        </div>

        <div className="motivos__grid">
          {motivos.map((m, i) => (
            <article key={m.titulo} className="motivo reveal" style={{ transitionDelay: `${i * 90}ms` }}>
              <CircleAlert size={28} aria-hidden="true" />
              <h3>{m.titulo}</h3>
              <p>{m.texto}</p>
            </article>
          ))}
        </div>

        <p className="motivos__cierre reveal">
          <Trophy size={26} aria-hidden="true" />
          Prepararte bien hoy es asegurarte un lugar mañana.
        </p>
      </div>
    </section>
  )
}
