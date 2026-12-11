// ============================================================
//  Experiencias — videos de alumnos publicados en Instagram
//  No inventamos testimonios: cada tarjeta lleva al video real.
//  Cuando Julián pase los videos, se pueden mostrar acá mismo.
// ============================================================
import { Play } from 'lucide-react'
import Instagram from './IconoInstagram'
import { experiencias, contacto } from '../data/site'
import './Experiencias.css'

export default function Experiencias() {
  return (
    <section id="experiencias" className="banda banda--crema2">
      <div className="contenedor experiencias">
        <div className="encabezado reveal">
          <h2>La experiencia de quienes <span className="mano">ya lo vivieron</span></h2>
          <p>Escuchá a alumnos que pasaron por Orígenes contar cómo llegaron al ingreso.</p>
          <a className="btn btn--azul experiencias__ig" href={contacto.instagram} target="_blank" rel="noopener noreferrer">
            <Instagram size={20} /> Seguinos en {contacto.instagramUser}
          </a>
        </div>

        <div className="videos">
          {experiencias.map((v, i) => (
            <a key={v.titulo} className="video reveal" href={v.link} target="_blank" rel="noopener noreferrer" style={{ transitionDelay: `${i * 120}ms` }}>
              <div className="video__pantalla">
                <span className="video__play"><Play size={30} fill="currentColor" aria-hidden="true" /></span>
                <span className="video__marca">Orígenes</span>
              </div>
              <div className="video__pie">
                <strong>{v.titulo}</strong>
                <span>{v.texto}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
