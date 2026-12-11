// ============================================================
//  Diferencia — el mensaje clave de Julián:
//  Orígenes no prepara para UNA carrera, da la base para TODAS.
// ============================================================
import { X, Check } from 'lucide-react'
import { comparacion } from '../data/site'
import './Diferencia.css'

export default function Diferencia() {
  return (
    <section id="diferencia" className="banda banda--crema">cd
      <div className="contenedor">
        <div className="encabezado reveal">
          <h2>No somos el típico curso <span className="mano">de preparación</span></h2>
          <p>
            La mayoría de las academias te prepara para una carrera o una universidad puntual.
            En Orígenes construimos la base de ciencias que vas a necesitar en cualquiera de ellas.
          </p>
        </div>

        <div className="comparar">
          <div className="comparar__col comparar__col--otros reveal">
            <h3>Otros cursos</h3>
            <ul>
              {comparacion.otros.map((t) => (
                <li key={t}><X size={20} aria-hidden="true" /> {t}</li>
              ))}
            </ul>
          </div>
          <div className="comparar__col comparar__col--origenes reveal">
            <h3>Instituto Orígenes</h3>
            <ul>
              {comparacion.origenes.map((t) => (
                <li key={t}><Check size={20} aria-hidden="true" /> {t}</li>
              ))}
            </ul>
            <p className="comparar__lema">Acá no memorizás. <strong>Acá entendés.</strong></p>
          </div>
        </div>
      </div>
    </section>
  )
}
