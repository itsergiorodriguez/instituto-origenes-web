// ============================================================
//  Preguntas — acordeón de preguntas frecuentes
//  Usa <details>, que el navegador ya sabe abrir y cerrar solo.
// ============================================================
import { Plus } from 'lucide-react'
import { preguntas } from '../data/site'
import './Preguntas.css'

export default function Preguntas() {
  return (
    <section id="preguntas" className="banda banda--crema">
      <div className="contenedor preguntas">
        <div className="encabezado reveal">
          <h2>Preguntas <span className="mano">frecuentes</span></h2>
          <p>Si te queda alguna duda, escribinos y te respondemos personalmente.</p>
        </div>
        <div className="acordeon reveal">
          {preguntas.map((item, i) => (
            <details key={item.p} open={i === 0}>
              <summary>
                {item.p}
                <Plus size={22} aria-hidden="true" />
              </summary>
              <p>{item.r}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
