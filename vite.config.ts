import { defineConfig } from 'vite'
import { careerAtlasApiPlugin } from './server/apiPlugin.ts'

export default defineConfig({
  plugins: [careerAtlasApiPlugin()],
  server: {
    port: 5175,
    host: true,
  },
})
