import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import dyadComponentTagger from '@dyad-sh/react-vite-component-tagger';

import { nitro } from "nitro/vite";

export default defineConfig({
  plugins: [dyadComponentTagger(), react(), nitro()],
  server: { allowedHosts: ['.all-hands.dev', '.trycloudflare.com', 'localhost'] },
})
