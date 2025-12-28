import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
    server: {
        port: 5178 // پورت دلخواه خود را اینجا وارد کنید
    },
  plugins: [react()],
})
