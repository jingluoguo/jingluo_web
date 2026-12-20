// 单一数据源：由 npm run sync 从仓库根目录的 author.json 同步而来
import authorData from './author.json'

export const author = authorData.author
export const tags = authorData.tags
export const works = authorData.works

// 封面图：优先用本地已打包的资源，保证离线与加载速度；
// author.json 中的 cover 作为远端兜底（pub.dev 等外部作品）。
const localCovers = {
  nebula_ai: 'nebula_ai.png',
  'lively-mascot': 'lively-mascot.png',
  'desktop-mascot': 'desktop-mascot.png',
}

const withBase = (p) => `${import.meta.env.BASE_URL}${p}`

export function coverOf(work) {
  const local = localCovers[work.id]
  if (local) return withBase(local)
  return work.cover
}

// 文章数据（沿用原 Flutter 项目的 StaticData.articles）
export const articles = [
  {
    id: 0,
    name: 'iOS 蓝牙 4.0 开发基本使用',
    link: 'https://giddy-land-a84.notion.site/iOS-4-0-d7b5b3becff343d587b47d126dd47639?pvs=4',
    tag: 'flutter',
    author: 'JingluoGuo',
    date: '2023-09-26',
  },
]

// 技能标签（沿用原 About 页）
export const skills = ['Flutter', 'Python', 'Swift']

export const skillColors = ['#e5484d', '#30a46c', '#0090ff']
