// ============================================================
//  Metodo — el camino en 4 etapas + cómo es una clase
//  La línea punteada se "dibuja" sola cuando aparece en pantalla.
// ============================================================
import Icono from './Icono'
import { etapas, clase } from '../data/site'
import './Metodo.css'

export default function Metodo() {
  return (
    <section id="metodo" className="banda banda--azul metodo">
      <div className="contenedor">
        <div className="encabezado reveal">
          <h2>Prepararse, <span className="mano">paso a paso</span></h2>
          <p>Un camino claro desde donde estás hoy hasta el día del ingreso.</p>
        </div>

        <ol className="camino reveal">
          {etapas.map((e, i) => (
            <li key={e.nombre} className="etapa" style={{ '--i': i }}>
              <span className="etapa__punto" aria-hidden="true" />
              <h3>{e.nombre}</h3>
              <p>{e.texto}</p>
            </li>
          ))}
        </ol>

        <div className="clase">
          <h3 className="clase__titulo reveal">¿Cómo es una clase en Orígenes?</h3>
          <div className="clase__grid">
            {clase.map((c, i) => (
              <div key={c.titulo} className="clase__item reveal" style={{ transitionDelay: `${i * 80}ms` }}>
                <Icono nombre={c.icono} size={26} />
                <div>
                  <strong>{c.titulo}</strong>
                  <p>{c.texto}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
