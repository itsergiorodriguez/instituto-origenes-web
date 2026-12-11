// ============================================================
//  App — arma la página uniendo todas las secciones en orden.
//  Para agregar una sección nueva: se crea el componente en
//  /components y se suma acá, en el lugar donde debe aparecer.
// ============================================================
import useReveal from './hooks/useReveal'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Diferencia from './components/Diferencia'
import Motivos from './components/Motivos'
import ParaQuien from './components/ParaQuien'
import Materias from './components/Materias'
import Curso from './components/Curso'
import Metodo from './components/Metodo'
import Experiencias from './components/Experiencias'
import Campus from './components/Campus'
import Preguntas from './components/Preguntas'
import { Contacto, Footer, WhatsAppFlotante } from './components/Contacto'

export default function App() {
  useReveal() // activa las animaciones de aparición

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Diferencia />
        <Motivos />
        <ParaQuien />
        <Materias />
        <Curso />
        <Metodo />
        <Experiencias />
        <Campus />
        <Preguntas />
        <Contacto />
      </main>
      <Footer />
      <WhatsAppFlotante />
    </>
  )
}
