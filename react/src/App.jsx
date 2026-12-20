import { useEffect, useState } from 'react'
import { author, works, tags, articles, skills, skillColors, coverOf } from './data.js'

const BASE = import.meta.env.BASE_URL
const RAW_VERSION = import.meta.env.VITE_APP_VERSION || 'dev'
const APP_VERSION = RAW_VERSION.startsWith('v') ? RAW_VERSION : `v${RAW_VERSION}`

const TABS = [
  { key: 'home', label: 'Home', icon: '⌂' },
  { key: 'about', label: 'About', icon: '◉' },
  { key: 'articles', label: 'Articles', icon: '▤' },
  { key: 'projects', label: 'Projects', icon: '⌘' },
  { key: 'contact', label: 'Contact', icon: '✉' },
]

function useHashTab() {
  const read = () => {
    const key = window.location.hash.replace('#', '')
    return TABS.some((t) => t.key === key) ? key : 'home'
  }
  const [tab, setTab] = useState(read)
  useEffect(() => {
    const onHash = () => setTab(read())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])
  const go = (key) => {
    window.location.hash = key
    setTab(key)
  }
  return [tab, go]
}

/* ---------------- Top navigation (wide screen) ---------------- */
function TopNav({ active, onChange }) {
  const index = TABS.findIndex((t) => t.key === active)
  return (
    <nav className="top-nav" aria-label="主导航">
      <div className="top-nav-inner">
        <div className="nav-items">
          {TABS.map((t) => (
            <button
              key={t.key}
              className={`nav-item ${t.key === active ? 'active' : ''}`}
              onClick={() => onChange(t.key)}
            >
              {t.label}
            </button>
          ))}
          <span
            className="nav-underline"
            style={{ transform: `translateX(${index * 100}%)` }}
          />
        </div>
      </div>
    </nav>
  )
}

/* ---------------- Bottom navigation (narrow screen) ---------------- */
function BottomNav({ active, onChange }) {
  return (
    <nav className="bottom-nav" aria-label="主导航">
      {TABS.map((t) => (
        <button
          key={t.key}
          className={`bottom-item ${t.key === active ? 'active' : ''}`}
          onClick={() => onChange(t.key)}
        >
          <span className="bottom-icon">{t.icon}</span>
          <span className="bottom-label">{t.label}</span>
        </button>
      ))}
    </nav>
  )
}

/* ---------------- Pages ---------------- */
function SocialIcons() {
  return (
    <div className="social-icons">
      <a href={author.links.find((l) => l.label === 'GitHub')?.url} target="_blank" rel="noreferrer" aria-label="GitHub">
        <img src={`${BASE}github.webp`} alt="GitHub" />
      </a>
      <a href={author.links.find((l) => l.label === 'CSDN')?.url} target="_blank" rel="noreferrer" aria-label="CSDN">
        <img src={`${BASE}csdn.webp`} alt="CSDN" />
      </a>
    </div>
  )
}

function HomePage() {
  return (
    <section className="page home-page">
      <div className="home-inner">
        <div className="home-text">
          <p className="muted hello">Hello, I am</p>
          <h1 className="name">Jingluo<br />Guo</h1>
          <p className="role">Flutter Software Engineer</p>
          <div className="find-me">
            <p className="muted small">Find me on</p>
            <SocialIcons />
          </div>
        </div>
        <div className="home-avatar-wrap">
          <img className="home-avatar" src={`${BASE}avatar.jpg`} alt="Jingluo Guo" />
        </div>
      </div>
    </section>
  )
}

function AboutPage() {
  return (
    <section className="page about-page">
      <div className="about-inner">
        <p className="muted hello">Hello, I'm</p>
        <h2 className="name">Jingluo Guo</h2>
        <p className="role">Flutter Software Engineer</p>
        <p className="about-bio">{author.bio}</p>
        <div className="skills">
          {skills.map((s, i) => (
            <span
              key={s}
              className="skill-card"
              style={{ background: skillColors[i % skillColors.length] }}
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

function ArticlesPage() {
  return (
    <section className="page scroll-page">
      <div className="page-heading">
        <h2>Articles</h2>
        <p className="muted small">技术记录与心得</p>
      </div>
      <div className="grid articles-grid">
        {articles.map((a) => (
          <a
            key={a.id}
            className="card article-card"
            href={a.link}
            target="_blank"
            rel="noreferrer"
          >
            <h3 className="card-title">{a.name}</h3>
            <div className="card-cover">
              <img src={`${BASE}avatar.jpg`} alt="" />
              <span className="tag-badge">{a.tag}</span>
            </div>
            <span className="card-date">{a.date}</span>
          </a>
        ))}
      </div>
    </section>
  )
}

function tagColor(id) {
  return tags.find((t) => t.id === id)?.color || '#888'
}

function ProjectsPage() {
  return (
    <section className="page scroll-page">
      <div className="page-heading">
        <h2>Projects</h2>
        <p className="muted small">开源项目与作品</p>
      </div>
      <div className="grid works-grid">
        {works.filter((w) => w.status).map((w) => (
          <a
            key={w.id}
            className="card work-card"
            href={w.link}
            target="_blank"
            rel="noreferrer"
          >
            <div className="work-cover">
              <img src={coverOf(w)} alt={w.title} loading="lazy" />
              {w.featured && <span className="featured-badge">Featured</span>}
            </div>
            <div className="work-body">
              <div className="work-title-row">
                <h3 className="card-title">{w.title}</h3>
                <span className="version">{w.version}</span>
              </div>
              <p className="work-desc">{w.description}</p>
              <div className="work-tags">
                {w.tags.map((t) => (
                  <span
                    key={t}
                    className="work-tag"
                    style={{ '--tag-color': tagColor(t) }}
                  >
                    {tags.find((x) => x.id === t)?.name || t}
                  </span>
                ))}
              </div>
              <span className="card-date">{w.releasedAt}</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}

function ContactPage() {
  return (
    <section className="page contact-page">
      <div className="about-inner">
        <p className="muted hello">Get in touch</p>
        <h2 className="name">Contact</h2>
        <p className="role">欢迎交流与合作</p>
        <div className="contact-links">
          {author.links.map((l) => (
            <a key={l.label} className="contact-link" href={l.url} target="_blank" rel="noreferrer">
              <span>{l.label}</span>
              <span className="arrow">↗</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

const PAGES = {
  home: HomePage,
  about: AboutPage,
  articles: ArticlesPage,
  projects: ProjectsPage,
  contact: ContactPage,
}

export default function App() {
  const [tab, go] = useHashTab()
  const Page = PAGES[tab]

  return (
    <div className="app">
      <TopNav active={tab} onChange={go} />
      <main className="content" key={tab}>
        <Page />
      </main>
      <BottomNav active={tab} onChange={go} />
      <footer className="site-footer">
        © {new Date().getFullYear()} {author.name} · {APP_VERSION}
      </footer>
    </div>
  )
}
