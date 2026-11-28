import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// JSとCSSを docs/index.html 1つに埋め込みます。サーバーなしでダブルクリックして開けます
// base を './' にしておくと、GitHub Pages のサブフォルダ（/<リポジトリ名>/）でもそのまま動きます
export default defineConfig({
  plugins: [react(), viteSingleFile()],
  base: './',
  // GitHub Pages は main ブランチの /docs を公開できるので、出力先を docs にする
  build: { outDir: 'docs' },
})
