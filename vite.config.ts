import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173
  },
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      '@designable/core',
      '@designable/react',
      '@designable/formily',
      '@formily/core',
      '@formily/react',
      '@formily/antd'
    ]
  }
})
