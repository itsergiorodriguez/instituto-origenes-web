// ============================================================
//  useReveal — hace aparecer elementos al entrar en pantalla
//  ------------------------------------------------------------
//  Busca todos los elementos con la clase "reveal" y, cuando
//  el usuario los ve al hacer scroll, les agrega "visible".
//  La animación en sí está definida en index.css.
// ============================================================
import { useEffect } from 'react'

export default function useReveal() {
  useEffect(() => {
    const elementos = document.querySelectorAll('.reveal')

    // Si el navegador no soporta IntersectionObserver, mostramos todo
    if (!('IntersectionObserver' in window)) {
      elementos.forEach((el) => el.classList.add('visible'))
      return
    }

    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            entrada.target.classList.add('visible')
            observador.unobserve(entrada.target) // se anima una sola vez
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )

    elementos.forEach((el) => observador.observe(el))
    return () => observador.disconnect()
  }, [])
}
