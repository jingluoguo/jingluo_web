import { useEffect, useState } from 'react'

// 站点 UI 文案字典。内容数据（作品/文章/标签名）保持数据源原样，不做翻译。
const zh = {
  code: 'zh',
  docTitle: 'Jingluo Guo · Flutter / 移动端开发者',
  langLabel: 'EN',
  langAria: '切换到 English',
  themeToLight: '切换到浅色模式',
  themeToDark: '切换到深色模式',
  menuOpen: '打开菜单',
  menuClose: '关闭菜单',
  filterAria: '标签筛选',
  brandAria: '回到首页',
  navAria: '主导航',
  mobileNavAria: '移动端导航',
  nav: { home: '首页', contact: '联系', projects: '作品', articles: '文章' },
  home: {
    title: [
      [{ text: '一个人，' }],
      [{ text: '做' }, { text: '完整', em: true }, { text: '的软件。' }],
    ],
    subLead: '从手机到桌面，做独立 App，也做开源工具。',
    btnWorks: '查看作品',
    aboutMore: '关于我',
  },
  about: {
    eyebrow: '关于我',
    stmtPre: '我用代码把想法变成',
    stmtHl: '真实可用的产品',
    stmtPost: '。',
    text: '5+ 年开发经验，后端出身，现专注多端与跨平台应用，前端到服务端都能独立交付。热衷于打磨细节，追求简洁、流畅、有温度的用户体验。',
    skills: { 语言: '语言', 框架: '框架', 平台: '平台' },
  },
  contact: { eyebrow: '联系', title: '聊聊吧。' },
  work: {
    eyebrow: '精选作品',
    title: '一些作品。',
    featured: '精选',
    countLabel: '个作品',
    all: '全部',
  },
  writing: {
    eyebrow: '文字记录',
    title: '文字记录。',
    countLabel: '篇文章',
    all: '全部',
    search: '搜索文章',
    sortAria: '排序方式',
    sortNewest: '最新优先',
    sortOldest: '最早优先',
    noResult: '没有匹配的文章',
    featured: '精选',
  },
  article: {
    back: '返回文章列表',
    original: '查看 CSDN 原文',
    source: '转载自 CSDN',
    loading: '正在加载文章…',
    related: '相关阅读',
    copy: '复制',
    copied: '已复制',
    closePreview: '关闭图片预览',
  },
  footer: { backTop: '回到顶部' },
}

const en = {
  code: 'en',
  docTitle: 'Jingluo Guo · Flutter / Mobile Developer',
  langLabel: '中',
  langAria: 'Switch to 中文',
  themeToLight: 'Switch to light mode',
  themeToDark: 'Switch to dark mode',
  menuOpen: 'Open menu',
  menuClose: 'Close menu',
  filterAria: 'Filter by tag',
  brandAria: 'Back to home',
  navAria: 'Main navigation',
  mobileNavAria: 'Mobile navigation',
  nav: { home: 'Home', contact: 'Contact', projects: 'Work', articles: 'Writing' },
  home: {
    title: [
      [{ text: 'One person,' }],
      [{ text: 'end-to-end', em: true }, { text: ' software.' }],
    ],
    subLead: 'From phone to desktop — apps & open-source tools.',
    btnWorks: 'View Work',
    aboutMore: 'About me',
  },
  about: {
    eyebrow: 'ABOUT ME',
    stmtPre: 'I turn ideas into ',
    stmtHl: 'real, usable products',
    stmtPost: '.',
    text: '5+ years of experience. Backend roots, now focused on multi-platform and cross-platform apps — shipping client and server alike. Obsessed with the details — simple, fluid, human experiences.',
    skills: { 语言: 'Languages', 框架: 'Frameworks', 平台: 'Platforms' },
  },
  contact: { eyebrow: 'CONTACT', title: "Let's talk." },
  work: {
    eyebrow: 'SELECTED WORK',
    title: 'Selected work.',
    featured: 'Featured',
    countLabel: 'WORKS',
    all: 'All',
  },
  writing: {
    eyebrow: 'WRITING',
    title: 'Notes & writing.',
    countLabel: 'NOTES',
    all: 'All',
    search: 'Search articles',
    sortAria: 'Sort articles',
    sortNewest: 'Newest first',
    sortOldest: 'Oldest first',
    noResult: 'No matching articles',
    featured: 'Featured',
  },
  article: {
    back: 'Back to articles',
    original: 'View original on CSDN',
    source: 'Originally published on CSDN',
    loading: 'Loading article…',
    related: 'Related reading',
    copy: 'Copy',
    copied: 'Copied',
    closePreview: 'Close image preview',
  },
  footer: { backTop: 'Back to top' },
}

const DICTS = { zh, en }

// 自动本地化：优先用用户手动选择，否则按浏览器语言检测（zh* → 中文，其余 → 英文）
export function detectLocale() {
  try {
    const saved = localStorage.getItem('jingluo-locale')
    if (saved === 'zh' || saved === 'en') return saved
  } catch (e) { /* ignore */ }
  const langs = navigator.languages || [navigator.language || 'en']
  for (const l of langs) {
    if (!l) continue
    if (/^zh([-_]|$)/i.test(l)) return 'zh'
    if (/^en([-_]|$)/i.test(l)) return 'en'
  }
  return 'en'
}

export function useLocale() {
  const [locale, setLocale] = useState(detectLocale)
  useEffect(() => {
    document.documentElement.lang = locale === 'zh' ? 'zh-CN' : 'en'
    document.title = DICTS[locale].docTitle
    try { localStorage.setItem('jingluo-locale', locale) } catch (e) { /* ignore */ }
  }, [locale])
  const toggle = () => setLocale((l) => (l === 'zh' ? 'en' : 'zh'))
  return { locale, toggle, t: DICTS[locale] }
}
