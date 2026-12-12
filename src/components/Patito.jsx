// ============================================================
//  Patito Mat — el personaje de Orígenes (boceto "trazo simple")
//  ------------------------------------------------------------
//  Es un dibujo SVG hecho con código: el cuerpo es un número 2.
//  "accesorio" agrega un objeto según la materia:
//    matematica | fisica | quimica | biologia | (vacío = ninguno)
//  Cuando esté el diseño final, se reemplaza este archivo y
//  el resto de la página sigue funcionando igual.
// ============================================================
import './Patito.css'

function Accesorio({ tipo }) {
  if (tipo === 'matematica') {
    return (
      <g className="patito__extra" fontFamily="Caveat Brush, cursive" fill="#ffc000">
        <text x="222" y="60" fontSize="40">π</text>
        <text x="250" y="118" fontSize="34" fill="#ffffff">+</text>
        <text x="214" y="150" fontSize="30">÷</text>
        <text x="258" y="40" fontSize="26" fill="#ffffff">√</text>
      </g>
    )
  }
  if (tipo === 'fisica') {
    return (
      <g className="patito__extra">
        {/* imán en U */}
        <path d="M222 96 L222 140 A28 28 0 0 0 278 140 L278 96" fill="none" stroke="#e5484d" strokeWidth="18" />
        <path d="M222 96 L222 110 M278 96 L278 110" stroke="#c9d4df" strokeWidth="18" />
        <path d="M218 76 L226 62 L222 62 L230 48 M282 76 L274 62 L278 62 L270 48" fill="none" stroke="#ffc000" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    )
  }
  if (tipo === 'quimica') {
    return (
      <g className="patito__extra">
        {/* tubo de ensayo con burbujas */}
        <rect x="236" y="70" width="34" height="100" rx="17" fill="rgba(255,255,255,.15)" stroke="#ffffff" strokeWidth="4" />
        <path d="M240 118 L266 118 L266 152 A13 13 0 0 1 240 152 Z" fill="#ffc000" />
        <rect x="230" y="64" width="46" height="10" rx="4" fill="#ffffff" />
        <circle className="burbuja b1" cx="250" cy="110" r="4" fill="#ffc000" />
        <circle className="burbuja b2" cx="258" cy="104" r="3" fill="#ffc000" />
        <circle className="burbuja b3" cx="252" cy="96" r="2.5" fill="#ffc000" />
      </g>
    )
  }
  if (tipo === 'biologia') {
    return (
      <g className="patito__extra">
        {/* hoja + lupa */}
        <path d="M232 150 C228 112 254 92 286 92 C290 128 266 150 232 150 Z" fill="#3fb37f" />
        <path d="M236 146 Q258 122 280 98" fill="none" stroke="#1f7a52" strokeWidth="3" strokeLinecap="round" />
        <circle cx="248" cy="74" r="22" fill="rgba(255,255,255,.2)" stroke="#ffffff" strokeWidth="6" />
        <path d="M232 90 L214 110" stroke="#c98b2e" strokeWidth="9" strokeLinecap="round" />
      </g>
    )
  }
  return null
}

export default function Patito({ size = 120, accesorio = '' }) {
  const ancho = accesorio ? 300 : 230
  return (
    <svg
      className="patito"
      viewBox={`0 0 ${ancho} 260`}
      width={size * (ancho / 230)}
      height={size * (260 / 230)}
      role="img"
      aria-label="Patito Mat, el personaje de Orígenes con forma de número 2"
    >
      <ellipse cx="124" cy="248" rx="86" ry="8" fill="rgba(0,0,0,.25)" />
      <g className="patito__cuerpo">
        <path d="M60 86 C60 48 92 28 122 28 C158 28 182 54 182 86 C182 116 162 136 130 160 L56 214 L190 214 Q206 212 210 194" fill="none" stroke="#ffc000" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M112 206 Q140 166 174 206 Z" fill="#ffc000" />
        <path d="M128 196 Q142 186 158 196" fill="none" stroke="#00172a" strokeWidth="4" strokeLinecap="round" />
        <polygon points="50,74 16,94 52,102" fill="#ff8a1f" />
        <circle cx="104" cy="70" r="11" fill="#ffffff" />
        <circle className="patito__ojo" cx="101" cy="70" r="5.5" fill="#00172a" />
        <path d="M100 228 L94 240 M100 228 L106 240 M152 228 L146 240 M152 228 L158 240" stroke="#ff8a1f" strokeWidth="5" strokeLinecap="round" />
      </g>
      <Accesorio tipo={accesorio} />
    </svg>
  )
}
