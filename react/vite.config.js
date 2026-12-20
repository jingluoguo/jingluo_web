import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// 使用相对 base，保证同时适配：
//   - 项目页主站   /jingluo_web/
//   - 版本快照     /jingluo_web/versions/v1.0.0/
// 本地开发时相对路径同样正常，无需区分环境。
const base = process.env.VITE_BASE || './'

export default defineConfig({
  base,
  plugins: [react()],
  build: {
    outDir: 'dist',
  },
})
