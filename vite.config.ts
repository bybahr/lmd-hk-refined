import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

// GitHub Pages serves this repo under /<repo>/. BASE_PATH sets that prefix at build time,
// and this plugin prefixes root-relative public asset paths written as string literals.
const base = process.env.BASE_PATH ?? '/'

function prefixPublicPaths(): Plugin {
  return {
    name: 'prefix-public-paths',
    enforce: 'pre',
    transform(code, id) {
      if (base === '/' || !/\/src\/.*\.(t|j)sx?$/.test(id)) return
      return code.replace(/(["'`])\/(shared|hk-[a-z]+)(?=[\/"'`])/g, `$1${base}$2`)
    },
  }
}

export default defineConfig({
  base,
  plugins: [prefixPublicPaths(), react(), tailwindcss()],
  server: { port: 5180, strictPort: false },
  preview: { port: 5181 },
})
