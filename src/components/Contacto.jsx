// ============================================================
//  Contacto + Footer + botón flotante de WhatsApp
// ============================================================
import {  MapPin } from 'lucide-react'
import IconoWhatsApp from './IconoWhatsApp'
import Instagram from './IconoInstagram'
import logo from '../assets/logo-origenes.webp'
import { contacto, navegacion } from '../data/site'
import './Contacto.css'

export function Contacto() {
  return (
    <section id="contacto" className="banda banda--azul contacto">
      <div className="contenedor contacto__caja reveal">
        <h2>Hablemos de <span className="mano">tu ingreso</span></h2>
        <p>Contanos qué carrera querés estudiar y te ayudamos a llegar preparado.</p>
        <div className="contacto__botones">
          <a className="btn btn--amarillo" href={contacto.whatsapp} target="_blank" rel="noopener noreferrer">
            <IconoWhatsApp size={20} aria-hidden="true" /> Escribinos por WhatsApp
          </a>
          <a className="btn btn--borde" href={contacto.instagram} target="_blank" rel="noopener noreferrer">
            <Instagram size={20} /> {contacto.instagramUser}
          </a>
        </div>
        <p className="contacto__lugar"><MapPin size={18} aria-hidden="true" /> {contacto.ubicacion}</p>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="contenedor footer__fila">
        <div className="footer__marca">
          <img src={logo} alt="Instituto Orígenes" width="56" height="56" />
          <p>Instituto Orígenes<br /><span>Preuniversitario de Ciencias</span></p>
        </div>
        <nav aria-label="Pie de página">
          {navegacion.map((n) => <a key={n.id} href={`#${n.id}`}>{n.texto}</a>)}
        </nav>
        <p className="footer__copy">© {new Date().getFullYear()} Instituto Orígenes</p>
      </div>
    </footer>
  )
}

export function WhatsAppFlotante() {
  return (
    <a className="wa-flotante" href={contacto.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Escribinos por WhatsApp">
      <IconoWhatsApp size={30} aria-hidden="true" />
    </a>
  )
}
