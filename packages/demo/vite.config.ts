import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
    build: {
    lib: {
      entry: path.resolve(__dirname, 'src/index.ts'),
      name: 'DocuForm',
      fileName: (format) => `docu-form.${format}.js`
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'tailwindcss', /^@radix-ui\/.*/, /^@tiptap\/.*/, /^lucide-react\/.*/],
      // ...
    }
  },
  plugins: [react()],
  resolve: {
    alias: {
      'docu-form': '../docu-form/src'
    }
  }
})
