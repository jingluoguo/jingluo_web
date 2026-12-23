import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { marked, Renderer } from 'marked'
import hljs from 'highlight.js/lib/common'
import { author, works, articles, csdnArticles, skillGroups, coverOf, tagColor, tagName, workDesc, articleName, articleCover, articleTags, tags as tagDict } from './data.js'
import { useLocale } from './i18n.js'

const BASE = import.meta.env.BASE_URL
const RAW_VERSION = import.meta.env.VITE_APP_VERSION || 'dev'
const APP_VERSION = RAW_VERSION.startsWith('v') ? RAW_VERSION : `v${RAW_VERSION}`

const TABS = [
  { key: 'home', num: '01' },
  { key: 'contact', num: '02' },
  { key: 'projects', num: '03' },
  { key: 'articles', num: '04' },
]

const TAG_ORDER = new Map(tagDict.map((tg, i) => [tg.id, i]))
const CSDN_IDS = new Set(csdnArticles.map((a) => a.id))
const CSDN_CHUNKS = import.meta.glob('./content/bodies/chunk-*.json')

function loadCsdnBody(id, chunk) {
  const loader = CSDN_CHUNKS[`./content/bodies/chunk-${chunk}.json`]
  return loader ? loader().then((m) => m.default[id] || '') : Promise.resolve('')
}

function useHashTab() {
  const read = () => {
    const key = window.location.hash.replace(/^#\/?/, '')
    if (key.startsWith('article/') && CSDN_IDS.has(key.slice(8))) return key
    return TABS.some((t) => t.key === key) ? key : 'home'
  }
  const [tab, setTab] = useState(read)
  useEffect(() => {
    const onHash = () => setTab(read())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])
  const go = (key, anchor) => {
    window.location.hash = key
    setTab(key)
    if (anchor) {
      setTimeout(() => {
        const el = document.getElementById(anchor)
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        else window.scrollTo({ top: 0, behavior: 'smooth' })
      }, 60)
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }
  return [tab, go]
}

/* ---------------- Theme & language toggles ---------------- */
function ThemeToggle({ theme, onToggle, t }) {
  const dark = theme === 'dark'
  const label = dark ? t.themeToLight : t.themeToDark
  return (
    <button className="theme-toggle" onClick={onToggle} aria-label={label} title={label}>
      {dark ? (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      )}
    </button>
  )
}

function LangToggle({ t, onToggle }) {
  return (
    <button className="lang-toggle" onClick={onToggle} aria-label={t.langAria} title={t.langAria}>
      {t.langLabel}
    </button>
  )
}

/* ---------------- Header / navigation ---------------- */
function Header({ active, onChange, theme, onToggleTheme, t, onToggleLocale }) {
  const [open, setOpen] = useState(false)
  const go = (key) => { onChange(key); setOpen(false) }

  return (
    <header className="site-header">
      <button className="brand" onClick={() => go('home')} aria-label={t.brandAria}>
        <img className="brand-avatar" src={`${BASE}avatar.jpg`} alt={author.name} />
        <span className="brand-name">{author.name}</span>
      </button>
      <div className="header-right">
        <nav className="nav" aria-label={t.navAria}>
          {TABS.map((tab) => (
            <button
              key={tab.key}
              className={`nav-link ${tab.key === active ? 'active' : ''}`}
              onClick={() => go(tab.key)}
            >
              {t.nav[tab.key]}
            </button>
          ))}
        </nav>
        <LangToggle t={t} onToggle={onToggleLocale} />
        <ThemeToggle theme={theme} onToggle={onToggleTheme} t={t} />
        <button
          className={`menu-toggle ${open ? 'open' : ''}`}
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? t.menuClose : t.menuOpen}
          aria-expanded={open}
        >
          <span /><span />
        </button>
      </div>

      <div className={`mobile-menu ${open ? 'open' : ''}`} aria-hidden={!open}>
        <nav aria-label={t.mobileNavAria}>
          {TABS.map((tab) => (
            <button
              key={tab.key}
              className={`mobile-menu-item ${tab.key === active ? 'active' : ''}`}
              onClick={() => go(tab.key)}
              tabIndex={open ? 0 : -1}
            >
              <span className="mobile-menu-num">{tab.num}</span>
              <span className="mobile-menu-label">{t.nav[tab.key]}</span>
              <span className="mobile-menu-arrow" aria-hidden>↗</span>
            </button>
          ))}
        </nav>
      </div>
    </header>
  )
}

/* ---------------- Shared ---------------- */
function SectionTitle({ index, eyebrow, title, count, countLabel, compact, actions }) {
  return (
    <div className={`section-title${compact ? ' section-title-compact' : ''}`}>
      <span className="section-index">{index}</span>
      <div className="section-title-main">
        <p className="eyebrow">
          {eyebrow}
          {count != null && <span className="section-count">· {String(count).padStart(2, '0')} {countLabel}</span>}
        </p>
        <h1 className="section-h1">{title}</h1>
      </div>
      {actions && <div className="section-actions">{actions}</div>}
    </div>
  )
}

/* ---------------- Home visual (abstract orbit) ---------------- */
function HomeVisual() {
  return (
    <div className="home-visual" aria-hidden="true">
      <svg viewBox="0 0 500 500" className="orbit-svg">
        <defs>
          <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" className="glow-core-a" />
            <stop offset="55%" className="glow-core-b" />
            <stop offset="100%" className="glow-core-c" />
          </radialGradient>
          <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" className="ring-a" />
            <stop offset="100%" className="ring-b" />
          </linearGradient>
          <path id="orbitPath1" d="M 437.28 166.62 A 205 88 -24 0 1 62.72 333.38 A 205 88 -24 0 1 437.28 166.62 Z" />
          <path id="orbitPath2" d="M 411.54 376.21 A 205 118 38 0 1 88.46 123.79 A 205 118 38 0 1 411.54 376.21 Z" />
          <path id="orbitPath3" d="M 370 250 A 120 120 0 0 1 130 250 A 120 120 0 0 1 370 250 Z" />
        </defs>

        <circle cx="250" cy="250" r="150" fill="url(#coreGlow)" className="core-glow" />

        <use href="#orbitPath1" className="orbit-ring orbit-ring-1" />
        <g className="orbit-node-group node-blink">
          <circle r="13" className="orbit-node-halo" />
          <circle r="5.5" className="orbit-node" />
          <animateMotion dur="16s" repeatCount="indefinite"><mpath href="#orbitPath1" /></animateMotion>
        </g>

        <use href="#orbitPath2" className="orbit-ring orbit-ring-2" />
        <g className="orbit-node-group node-blink-slow">
          <circle r="10" className="orbit-node-halo-2" />
          <circle r="4" className="orbit-node-2" />
          <animateMotion dur="24s" repeatCount="indefinite" begin="-9s"><mpath href="#orbitPath2" /></animateMotion>
        </g>

        <use href="#orbitPath3" className="orbit-ring orbit-ring-3" />
        <g className="orbit-node-group node-blink">
          <circle r="9" className="orbit-node-halo" />
          <circle r="3.5" className="orbit-node" />
          <animateMotion dur="12s" repeatCount="indefinite" begin="-4s"><mpath href="#orbitPath3" /></animateMotion>
        </g>

        <g className="core-float">
          <circle cx="250" cy="250" r="92" className="core-disc" />
          <circle cx="250" cy="250" r="92" fill="none" stroke="url(#ringGrad)" strokeWidth="1.5" />
          <text x="250" y="259" textAnchor="middle" className="core-code">&lt;/&gt;</text>
        </g>
      </svg>
    </div>
  )
}

/* ---------------- Home ---------------- */
function HomePage({ onChange, t }) {
  return (
    <section className="page home">
      <div className="home-bg" style={{ backgroundImage: `url(${BASE}hero-bg.webp)` }} />
      <div className="home-hero">
        <div className="home-content">
          <h1 className="home-title">
            {t.home.title.map((line, i) => (
              <span className="home-title-line" key={i}>
                {line.map((seg, j) => (seg.em ? <em key={j}>{seg.text}</em> : <span key={j}>{seg.text}</span>))}
              </span>
            ))}
          </h1>
          <p className="home-sub">{t.home.subLead}</p>
          <div className="home-actions">
            <button className="btn-primary" onClick={() => onChange('projects')}>
              {t.home.btnWorks} <span className="btn-arrow" aria-hidden>→</span>
            </button>
            <a
              className="btn-quiet"
              href="#intro"
              onClick={(e) => { e.preventDefault(); document.getElementById('intro')?.scrollIntoView({ behavior: 'smooth' }) }}
            >
              {t.home.aboutMore} <span className="btn-arrow-down" aria-hidden>↓</span>
            </a>
          </div>
        </div>
        <HomeVisual />
      </div>

      <div className="home-about" id="intro">
        <div className="home-about-lead">
          <p className="eyebrow">{t.about.eyebrow}</p>
          <p className="about-statement">
            {t.about.stmtPre}<span className="hl">{t.about.stmtHl}</span>{t.about.stmtPost}
          </p>
          <p className="about-text">{t.about.text}</p>
        </div>
        <div className="about-skills">
          {skillGroups.map((group) => (
            <div className="skill-row" key={group.name}>
              <span className="skill-label">{t.about.skills[group.name] || group.name}</span>
              <div className="skill-chips">
                {group.items.map((s) => (
                  <span key={s} className="chip">{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- Contact ---------------- */
function ContactPage({ t }) {
  return (
    <section className="page inner-page">
      <SectionTitle index="02" eyebrow={t.contact.eyebrow} title={t.contact.title} />
      <div className="contact-list">
        {author.links.map((l) => (
          <a key={l.label} className="contact-row" href={l.url} target="_blank" rel="noreferrer">
            <span className="contact-label">{l.label}</span>
            <span className="contact-value">{l.url.replace(/^mailto:/, '')}</span>
            <span className="contact-arrow" aria-hidden>↗</span>
          </a>
        ))}
      </div>
    </section>
  )
}

/* ---------------- Tag filter ---------------- */
function FilterBar({ tags, active, onChange, t, variant }) {
  return (
    <div className={`filter-bar${variant === 'line' ? ' filter-bar-line' : ''}`} role="tablist" aria-label={t.filterAria}>
      <button
        role="tab"
        aria-selected={active === 'all'}
        className={`filter-chip ${active === 'all' ? 'active' : ''}`}
        onClick={() => onChange('all')}
      >{t.work.all}</button>
      {tags.map((tag) => (
        <button
          key={tag}
          role="tab"
          aria-selected={active === tag}
          className={`filter-chip ${active === tag ? 'active' : ''}`}
          onClick={() => onChange(tag)}
        >
          <span className="filter-dot" style={{ background: tagColor(tag) }} />
          {tagName(tag)}
        </button>
      ))}
    </div>
  )
}

/* ---------------- Writing / Articles ---------------- */
const escapeAttr = (s = '') => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const escapeHtml = (s = '') => escapeAttr(s).replace(/>/g, '&gt;')

const LANG_ALIAS = {
  js: 'javascript', ts: 'typescript', 'object-c': 'objectivec', 'objective-c': 'objectivec',
  objc: 'objectivec', shell: 'bash', 'c++': 'cpp', html: 'xml', vue: 'xml', htm: 'xml',
  plaintext: 'plaintext', text: 'plaintext', txt: 'plaintext', py: 'python', sh: 'bash',
}
const LANG_LABEL = {
  javascript: 'JavaScript', typescript: 'TypeScript', python: 'Python', java: 'Java',
  dart: 'Dart', swift: 'Swift', bash: 'Shell', xml: 'HTML / XML', css: 'CSS', json: 'JSON',
  go: 'Go', sql: 'SQL', objectivec: 'Objective-C', cpp: 'C++', c: 'C', php: 'PHP',
  kotlin: 'Kotlin', ruby: 'Ruby', rust: 'Rust', yaml: 'YAML', markdown: 'Markdown',
  plaintext: 'Text', powershell: 'PowerShell', groovy: 'Groovy', scala: 'Scala',
  ini: 'INI', dockerfile: 'Dockerfile', lua: 'Lua', graphql: 'GraphQL',
}

const mdRenderer = new Renderer()
mdRenderer.link = function ({ href, tokens }) {
  return `<a href="${escapeAttr(href)}" target="_blank" rel="noreferrer">${this.parser.parseInline(tokens)}</a>`
}
mdRenderer.image = ({ href, text }) =>
  `<img src="${escapeAttr(href)}" alt="${escapeAttr(text)}" loading="lazy" referrerpolicy="no-referrer" />`
mdRenderer.code = function ({ text, lang }) {
  const raw = (lang || '').trim().toLowerCase().split(/\s+/)[0]
  const key = LANG_ALIAS[raw] || raw
  const code = String(text ?? '').replace(/\n$/, '')
  const highlighted = key && hljs.getLanguage(key)
    ? hljs.highlight(code, { language: key }).value
    : escapeHtml(code)
  const label = LANG_LABEL[key] || (raw ? raw.toUpperCase() : 'CODE')
  return `<div class="code-block"><div class="code-head"><span class="code-lang">${escapeHtml(label)}</span><button type="button" class="code-copy" data-copy>复制</button></div><pre><code class="hljs">${highlighted}</code></pre></div>`
}

function ArticleCover({ src }) {
  const [loaded, setLoaded] = useState(false)
  return (
    <img
      className={loaded ? 'is-loaded' : ''}
      src={src}
      alt=""
      loading="lazy"
      decoding="async"
      onLoad={() => setLoaded(true)}
    />
  )
}

function ArticlesPage({ onChange, t }) {
  const [active, setActive] = useState('all')
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('newest')
  const all = useMemo(() => [
    ...articles.map((a) => ({ ...a, kind: 'featured' })),
    ...csdnArticles.map((a) => ({ ...a, kind: 'csdn' })),
  ], [])
  const activeTags = useMemo(() => {
    const set = new Set(all.flatMap(articleTags))
    return [...set].sort((a, b) => (TAG_ORDER.get(a) ?? 999) - (TAG_ORDER.get(b) ?? 999))
  }, [all])
  const q = query.trim().toLowerCase()
  const shown = all
    .filter((a) =>
      (active === 'all' || articleTags(a).includes(active)) &&
      (!q || articleName(a, t.code).toLowerCase().includes(q))
    )
    .sort((a, b) => (sort === 'newest' ? -1 : 1) * String(a.date || '').localeCompare(String(b.date || '')))
  const controls = (
    <div className="article-controls">
      <div className="article-sort">
        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label={t.writing.sortAria}>
          <option value="newest">{t.writing.sortNewest}</option>
          <option value="oldest">{t.writing.sortOldest}</option>
        </select>
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
          <path d="M6 9l6 6 6-6" />
        </svg>
      </div>
      <label className="article-search">
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
          <circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" />
        </svg>
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t.writing.search} aria-label={t.writing.search} />
      </label>
    </div>
  )
  return (
    <section className="page inner-page">
      <SectionTitle index="04" eyebrow={t.writing.eyebrow} title={t.writing.title} count={shown.length} countLabel={t.writing.countLabel} compact actions={controls} />
      <div className="article-toolbar">
        <div className="filter-scroll">
          <FilterBar tags={activeTags} active={active} onChange={setActive} t={t} variant="line" />
        </div>
      </div>
      {shown.length === 0 ? (
        <p className="article-empty">{t.writing.noResult}</p>
      ) : (
        <div className="article-list">
          {shown.map((a) => {
            const cover = articleCover(a)
            const aTags = articleTags(a)
            const tagLabel = aTags.map(tagName).join(' · ')
            const row = (
              <>
                <span className={`article-thumb${cover ? ' has-cover' : ''}`}>
                  {cover ? (
                    <ArticleCover src={cover} />
                  ) : (
                    <span className="article-initial" aria-hidden>{articleName(a, t.code).trim().charAt(0)}</span>
                  )}
                  <span className="article-dots">
                    {aTags.slice(0, 3).map((tg) => (
                      <span key={tg} className="article-dot" style={{ background: tagColor(tg) }} />
                    ))}
                  </span>
                </span>
                <span className="article-title">
                  <span className="article-title-line">
                    {articleName(a, t.code)}
                    {a.kind === 'featured' && <span className="article-badge">{t.writing.featured}</span>}
                  </span>
                  <span className="article-meta">
                    {a.kind === 'featured' && <span className="article-badge article-badge-mobile">{t.writing.featured}</span>}
                    {tagLabel}<span className="article-meta-sep">·</span>{a.date}
                  </span>
                </span>
                <span className="article-tag" title={tagLabel}>{tagLabel}</span>
                <span className="article-date">{a.date}</span>
                <span className="article-arrow" aria-hidden>↗</span>
              </>
            )
            return a.kind === 'csdn' ? (
              <button key={a.id} className="article-row" onClick={() => onChange(`article/${a.id}`)}>{row}</button>
            ) : (
              <a key={a.id} className="article-row" href={a.link} target="_blank" rel="noreferrer">{row}</a>
            )
          })}
        </div>
      )}
    </section>
  )
}

function ArticleDetailPage({ id, onChange, t }) {
  const item = csdnArticles.find((a) => a.id === id)
  const [markdown, setMarkdown] = useState(null)
  const [lightbox, setLightbox] = useState(null)
  const proseRef = useRef(null)
  useEffect(() => {
    let alive = true
    setMarkdown(null)
    setLightbox(null)
    window.scrollTo({ top: 0 })
    loadCsdnBody(id, item?.chunk ?? 0)
      .then((md) => { if (alive) setMarkdown(md) })
      .catch(() => { if (alive) setMarkdown('') })
    return () => { alive = false }
  }, [id])
  useEffect(() => {
    if (!lightbox) return
    const onKey = (e) => { if (e.key === 'Escape') setLightbox(null) }
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey) }
  }, [lightbox])
  const html = useMemo(() => (markdown ? marked.parse(markdown, { renderer: mdRenderer }) : ''), [markdown])
  useEffect(() => {
    proseRef.current?.querySelectorAll('.code-copy').forEach((btn) => { btn.textContent = t.article.copy })
  }, [html, t.article.copy])
  const onProseClick = (e) => {
    const copyBtn = e.target.closest('.code-copy')
    if (copyBtn) {
      const code = copyBtn.closest('.code-block')?.querySelector('pre code')?.textContent || ''
      navigator.clipboard?.writeText(code).then(() => {
        copyBtn.textContent = t.article.copied
        setTimeout(() => { copyBtn.textContent = t.article.copy }, 1500)
      }).catch(() => {})
      return
    }
    const img = e.target.closest('.article-prose img')
    if (img) setLightbox({ src: img.currentSrc || img.src, alt: img.alt || '' })
  }
  if (!item) return null
  const curTags = articleTags(item)
  const related = csdnArticles
    .filter((a) => a.id !== item.id)
    .map((a) => ({ a, score: articleTags(a).filter((tg) => curTags.includes(tg)).length }))
    .sort((x, y) => y.score - x.score || String(y.a.date || '').localeCompare(String(x.a.date || '')))
    .slice(0, 2)
    .map((x) => x.a)
  return (
    <section className="page article-detail-page">
      <div className="article-detail">
        <div className="article-detail-top">
          <button className="article-back" onClick={() => onChange('articles')}>
            <span aria-hidden>←</span> {t.article.back}
          </button>
          <a className="article-original" href={item.url} target="_blank" rel="noreferrer">
            {t.article.original} <span aria-hidden>↗</span>
          </a>
        </div>
        <div className="article-detail-meta">
          {articleTags(item).map((tg) => (
            <span className="article-detail-tag" key={tg}>
              <span className="article-dot" style={{ background: tagColor(tg) }} />
              <span>{tagName(tg)}</span>
            </span>
          ))}
          <span>·</span>
          <span>{item.date}</span>
          <span>·</span>
          <span>{t.article.source}</span>
        </div>
        <h1 className="article-detail-title">{item.title}</h1>
        {markdown === null ? (
          <div className="article-loading" role="status">
            <span className="spinner" aria-hidden />
            <span>{t.article.loading}</span>
          </div>
        ) : (
          <div className="article-prose" ref={proseRef} onClick={onProseClick} dangerouslySetInnerHTML={{ __html: html }} />
        )}
        {related.length > 0 && (
          <div className="article-related">
            <h2 className="article-related-title">{t.article.related}</h2>
            <div className="article-related-grid">
              {related.map((a) => {
                const aTags = articleTags(a)
                return (
                  <button key={a.id} className="article-related-card" onClick={() => onChange(`article/${a.id}`)}>
                    <span className="cr-meta">
                      <span className="cr-meta-left">
                        <span className="cr-dots">
                          {aTags.slice(0, 3).map((tg) => (
                            <span key={tg} className="article-dot" style={{ background: tagColor(tg) }} />
                          ))}
                        </span>
                        <span className="cr-tag">{aTags.map(tagName).join(' · ')}</span>
                        <span className="cr-sep" aria-hidden>·</span>
                        <span>{a.date}</span>
                      </span>
                      <span className="cr-arrow" aria-hidden>↗</span>
                    </span>
                    <span className="cr-title">{a.title}</span>
                  </button>
                )
              })}
            </div>
          </div>
        )}
      </div>
      {lightbox && createPortal(
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={t.article.closePreview} onClick={() => setLightbox(null)}>
          <button className="lightbox-close" type="button" aria-label={t.article.closePreview} onClick={() => setLightbox(null)}>×</button>
          <img className="lightbox-img" src={lightbox.src} alt={lightbox.alt} onClick={(e) => e.stopPropagation()} />
        </div>,
        document.body
      )}
    </section>
  )
}

/* ---------------- Work / Projects ---------------- */
function ProjectsPage({ t }) {
  const [active, setActive] = useState('all')
  const list = works.filter((w) => w.status)
  const tags = [...new Set(list.flatMap((w) => w.tags))]
  const shown = active === 'all' ? list : list.filter((w) => w.tags.includes(active))
  return (
    <section className="page inner-page">
      <SectionTitle index="03" eyebrow={t.work.eyebrow} title={t.work.title} count={shown.length} countLabel={t.work.countLabel} />
      <FilterBar tags={tags} active={active} onChange={setActive} t={t} />
      <div className="work-grid">
        {shown.map((w) => (
          <a key={w.id} className="work-card" href={w.link} target="_blank" rel="noreferrer">
            <div className="work-media">
              <img src={coverOf(w)} alt={w.title} loading="lazy" />
              {w.featured && <span className="work-featured">{t.work.featured}</span>}
            </div>
            <div className="work-info">
              <div className="work-head">
                <h3>{w.title}</h3>
                <span className="work-version">{w.version}</span>
              </div>
              <p className="work-desc">{workDesc(w, t.code)}</p>
              <div className="work-meta">
                <span className="work-tags">
                  {w.tags.map((tg) => (
                    <span className="work-tag" key={tg}>
                      <span className="work-tag-dot" style={{ background: tagColor(tg) }} />
                      {tagName(tg)}
                    </span>
                  ))}
                </span>
                <span className="work-date">{w.releasedAt}</span>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}

const PAGES = {
  home: HomePage,
  contact: ContactPage,
  articles: ArticlesPage,
  projects: ProjectsPage,
}

function useTheme() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('jingluo-theme')
      if (saved === 'light' || saved === 'dark') return saved
    } catch (e) { /* ignore */ }
    return 'light'
  })
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try { localStorage.setItem('jingluo-theme', theme) } catch (e) { /* ignore */ }
  }, [theme])
  const toggle = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))
  return [theme, toggle]
}

/* ---------------- Floating back-to-top ---------------- */
function BackTop({ t }) {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 420)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <button
      className={`back-top-float ${show ? 'show' : ''}`}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label={t.footer.backTop}
      title={t.footer.backTop}
      tabIndex={show ? 0 : -1}
    >
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </button>
  )
}

export default function App() {
  const [tab, go] = useHashTab()
  const [theme, toggleTheme] = useTheme()
  const { locale, toggle: toggleLocale, t } = useLocale()
  const isDetail = tab.startsWith('article/')
  const Page = isDetail ? ArticleDetailPage : PAGES[tab]

  return (
    <div className="app">
      <Header
        active={isDetail ? 'articles' : tab}
        onChange={go}
        theme={theme}
        onToggleTheme={toggleTheme}
        t={t}
        onToggleLocale={toggleLocale}
      />
      <main className="content" key={tab}>
        <Page onChange={go} t={t} id={isDetail ? tab.slice(8) : undefined} />
      </main>
      <footer className="site-footer">
        <span>© {new Date().getFullYear()} {author.name}</span>
        <span className="footer-right">
          <span>{APP_VERSION}</span>
        </span>
      </footer>
      <BackTop t={t} />
    </div>
  )
}
