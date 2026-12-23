// 单一数据源：由 npm run sync 从仓库根目录的 author.json 同步而来
import authorData from './author.json'

export const author = authorData.author
export const tags = authorData.tags
export const works = authorData.works

// 封面图：优先用本地已打包的资源，保证离线与加载速度；
// author.json 中的 cover 作为远端兜底。
const localCovers = {
  nebula_ai: 'nebula_ai.png',
  'lively-mascot': 'lively-mascot.png',
  'desktop-mascot': 'desktop-mascot.png',
  cover_generator: 'cover_generator.svg',
  staggered_reorderable: 'staggered_reorderable.svg',
}

const withBase = (p) => `${import.meta.env.BASE_URL}${p}`

export function coverOf(work) {
  const local = localCovers[work.id]
  if (local) return withBase(local)
  return work.cover
}

// 文章 / 技术笔记。link 均为真实存在的地址，避免死链。
// name 为中文，nameEn 为英文标题（缺失时回退 name）。
// 标签支持单标签 tag 或多标签 tags（数组），统一由 articleTags() 读取。
export const articles = [
  {
    id: 0,
    name: 'iOS 蓝牙 4.0 开发基本使用',
    nameEn: 'iOS Bluetooth 4.0: The Basics',
    link: 'https://giddy-land-a84.notion.site/iOS-4-0-d7b5b3becff343d587b47d126dd47639?pvs=4',
    tag: 'ios',
    date: '2023-09-26',
  },
  {
    id: 1,
    name: 'lively-mascot：纯 SVG 动效引擎的设计与实现',
    nameEn: 'lively-mascot: Designing a Pure-SVG Animation Engine',
    link: 'https://github.com/jingluoguo/lively-mascot',
    tag: 'web',
    date: '2026-09-04',
  },
  {
    id: 2,
    name: 'cover_generator：一键生成应用商店封面图',
    nameEn: 'cover_generator: One-click Store Screenshots',
    link: 'https://pub.dev/packages/cover_generator',
    tag: 'flutter',
    date: '2026-07-03',
  },
  {
    id: 3,
    name: 'staggered_reorderable：不规则瀑布流拖拽排序',
    nameEn: 'staggered_reorderable: Drag-to-reorder Staggered Grid',
    link: 'https://pub.dev/packages/staggered_reorderable',
    tag: 'flutter',
    date: '2025-07-06',
  },
  {
    id: 4,
    name: '用 Tauri + React 打造跨平台桌面宠物',
    nameEn: 'Building a Cross-platform Desktop Pet with Tauri + React',
    link: 'https://github.com/jingluoguo/desktop-mascot',
    tag: 'mac',
    date: '2026-09-07',
  },
]

// 从 CSDN 搬运的 96 篇技术文章正文（本地 Markdown，图片已本地化）
import csdnData from './content/csdn.json'
import coverMap from './content/covers.json'
export const csdnArticles = csdnData

// 文章封面：优先用正文首张可用图或对应作品封面，无封面时返回 null
export function articleCover(article) {
  const file = coverMap[article.id]
  return file ? `${import.meta.env.BASE_URL}${file}` : null
}

// 多语言内容取值：作品描述支持 descriptionEn / descriptionZh 字段，
// 缺失时回退到 description（单一数据源 author.json）。
export function workDesc(work, locale) {
  if (locale === 'en' && work.descriptionEn) return work.descriptionEn
  if (locale === 'zh' && work.descriptionZh) return work.descriptionZh
  return work.description
}

export function articleName(article, locale) {
  if (locale === 'en' && article.nameEn) return article.nameEn
  return article.name ?? article.title
}

// 技能分组展示
export const skillGroups = [
  { name: '语言', items: ['Dart', 'Swift', 'Python', 'Kotlin', 'TypeScript'] },
  { name: '框架', items: ['Flutter', 'React', 'Tauri'] },
  { name: '平台', items: ['iOS', 'Android', 'Web', 'macOS', 'Windows'] },
]

export const skillColors = [
  '#e5484d', '#30a46c', '#0090ff', '#7c3aed', '#f5a524', '#0f766e', '#3ddc84', '#4285f4',
]

export function tagColor(id) {
  return tags.find((t) => t.id === id)?.color || '#888'
}

export function tagName(id) {
  return tags.find((t) => t.id === id)?.name || id
}

// 兼容单标签 tag 与多标签 tags，始终返回标签 id 数组
export function articleTags(article) {
  if (Array.isArray(article?.tags) && article.tags.length) return article.tags
  return article?.tag ? [article.tag] : []
}
