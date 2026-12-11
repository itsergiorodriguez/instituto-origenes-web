// ============================================================
//  Navbar — barra superior fija
//  Transparente arriba; al bajar, se vuelve sólida.
//  En celular muestra un botón de menú (hamburguesa).
// ============================================================
import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import IconoWhatsApp from './IconoWhatsApp'
import logo from '../assets/logo-origenes.webp'
import { navegacion, contacto } from '../data/site'
import './Navbar.css'

export default function Navbar() {
  const [solida, setSolida] = useState(false)
  const [abierto, setAbierto] = useState(false)

  useEffect(() => {
    const alScrollear = () => setSolida(window.scrollY > 40)
    alScrollear()
    window.addEventListener('scroll', alScrollear, { passive: true })
    return () => window.removeEventListener('scroll', alScrollear)
  }, [])

  const cerrar = () => setAbierto(false)

  return (
    <header className={`nav ${solida || abierto ? 'nav--solida' : ''}`}>
      <div className="contenedor nav__fila">
        <a href="#inicio" className="nav__marca" onClick={cerrar}>
          <img src={logo} alt="" width="44" height="44" />
          <span>
            <small>Instituto</small>
            Orígenes
          </span>
        </a>

        <nav className={`nav__links ${abierto ? 'nav__links--abierto' : ''}`} aria-label="Principal">
          {navegacion.map((item) => (
            <a key={item.id} href={`#${item.id}`} onClick={cerrar}>{item.texto}</a>
          ))}
          <a className="btn btn--amarillo nav__cta" href={contacto.whatsapp} target="_blank" rel="noopener noreferrer">
            <IconoWhatsApp size={18} aria-hidden="true" /> Consultar
          </a>
        </nav>

        <button
          className="nav__menu"
          onClick={() => setAbierto(!abierto)}
          aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={abierto}
        >
          {abierto ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>
    </header>
  )
}
