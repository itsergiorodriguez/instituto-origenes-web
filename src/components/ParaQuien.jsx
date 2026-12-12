// ============================================================
//  ParaQuien — los tres perfiles de alumno
// ============================================================
import Icono from './Icono'
import { perfiles } from '../data/site'
import './ParaQuien.css'

export default function ParaQuien() {
  return (
    <section id="para-quien" className="banda banda--crema2">
      <div className="contenedor">
        <div className="encabezado reveal">
          <h2>¿Para quién es <span className="mano">Orígenes?</span></h2>
          <p>Para jóvenes y adultos con el mismo objetivo: entrar a la universidad.</p>
        </div>

        <div className="perfiles">
          {perfiles.map((p, i) => (
            <article key={p.titulo} className="perfil reveal" style={{ transitionDelay: `${i * 100}ms` }}>
              <div className="perfil__icono"><Icono nombre={p.icono} size={30} /></div>
              <h3>{p.titulo}</h3>
              <p>{p.texto}</p>
            </article>
          ))}
        </div>

        <p className="perfiles__lema reveal">
          La edad no importa. <span>Las ganas de superarte, sí.</span>
        </p>
      </div>
    </section>
  )
}
