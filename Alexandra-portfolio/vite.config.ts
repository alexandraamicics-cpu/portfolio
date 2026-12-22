import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'
export default defineConfig({plugins:[react()],publicDir:false,base:'./',build:{assetsInlineLimit:10000000}})