import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// "npm run build"         -> sitio normal para subir al hosting (carpeta dist/)
// "npm run build:preview" -> un solo archivo HTML para compartir una vista previa
export default defineConfig(({ mode }) => ({
  plugins: mode === 'preview' ? [react(), viteSingleFile()] : [react()],
  build: mode === 'preview' ? { outDir: 'dist-preview', assetsInlineLimit: 100000000 } : {},
}))
