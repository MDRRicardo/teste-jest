import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',       // simula o navegador para testar componentes React
    globals: true,              // describe / it / expect sem precisar importar
    setupFiles: './src/setupTests.js',
    coverage: {
      provider: 'v8',
      reportOnFailure: true,   // mostra a cobertura mesmo com testes falhando
      reporter: ['text', 'html'],
      include: ['exercicios/**/*.{js,jsx}', 'src/**/*.jsx'],
      exclude: ['**/*.test.{js,jsx}', 'src/main.jsx', 'src/App.jsx'],
    },
  },
})
