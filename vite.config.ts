import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// Repositório de usuário (GabrielPSMartins.github.io): o site é servido na raiz do domínio.
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
})
