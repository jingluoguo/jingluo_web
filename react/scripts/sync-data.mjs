// 将仓库根目录的 author.json 同步到 src/ 内，保持单一数据源。
// 在 dev / build 前自动执行，确保网页始终反映最新的作者数据。
import { copyFileSync, existsSync, mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const here = dirname(fileURLToPath(import.meta.url))
const root = resolve(here, '..')
const src = resolve(root, '../author.json')
const dest = resolve(root, 'src/author.json')

if (!existsSync(src)) {
  console.error('[sync-data] 未找到 ../author.json')
  process.exit(1)
}

mkdirSync(dirname(dest), { recursive: true })
copyFileSync(src, dest)
console.log('[sync-data] author.json 已同步到 src/')
