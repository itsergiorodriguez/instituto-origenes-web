// ============================================================
//  Patito Mat — el ayudante de matemática (boceto "trazo simple")
//  Es un dibujo SVG: se puede cambiar por el diseño final
//  sin tocar el resto de la página.
// ============================================================
export default function Patito({ size = 120 }) {
  return (
    <svg viewBox="0 0 230 250" width={size} height={size * 1.087} role="img" aria-label="Patito Mat, el ayudante con forma de número 2">
      <path d="M60 86 C60 48 92 28 122 28 C158 28 182 54 182 86 C182 116 162 136 130 160 L56 214 L190 214 Q206 212 210 194" fill="none" stroke="#ffc000" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M112 206 Q140 166 174 206 Z" fill="#ffc000" />
      <path d="M128 196 Q142 186 158 196" fill="none" stroke="#00172a" strokeWidth="4" strokeLinecap="round" />
      <polygon points="50,74 16,94 52,102" fill="#ff8a1f" />
      <circle cx="104" cy="70" r="11" fill="#ffffff" />
      <circle cx="101" cy="70" r="5.5" fill="#00172a" />
      <path d="M100 228 L94 240 M100 228 L106 240 M152 228 L146 240 M152 228 L158 240" stroke="#ff8a1f" strokeWidth="5" strokeLinecap="round" />
    </svg>
  )
}
