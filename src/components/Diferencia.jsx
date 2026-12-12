// ============================================================
//  Diferencia — lo que distingue a Orígenes
//  A pedido de Julián: no se compara con otras academias,
//  solo cuenta lo propio. Los textos están en site.js → diferencial.
// ============================================================
import { Check, Brain } from 'lucide-react'
import { diferencial } from '../data/site'
import './Diferencia.css'

export default function Diferencia() {
  return (
    <section id="diferencia" className="banda banda--crema">
      <div className="contenedor diferencia">
        <div className="encabezado diferencia__texto reveal">
          <h2>{diferencial.titulo} <span className="mano">{diferencial.tituloMano}</span></h2>
          <p>{diferencial.bajada}</p>
        </div>

        <div className="diferencia__tarjeta reveal">
          <h3>Instituto Orígenes</h3>
          <ul>
            {diferencial.puntos.map((t) => (
              <li key={t}><Check size={20} aria-hidden="true" /> {t}</li>
            ))}
          </ul>
          <p className="diferencia__lema">
            <Brain size={26} aria-hidden="true" />
            <span>{diferencial.lema} <strong>{diferencial.lema2}</strong></span>
          </p>
        </div>
      </div>
    </section>
  )
}
