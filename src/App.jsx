import { useLayoutEffect, useState } from 'react'
import profile from './profile.js'
import './App.css'

const storageKey = 'about-me-theme'
const sections = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'toolkit', label: 'Technical focus' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]
const filters = [
  { id: 'all', label: 'All projects' },
  { id: 'clinical', label: 'Clinical AI' },
  { id: 'research', label: 'Research & data' },
  { id: 'lab', label: 'Interactive labs' },
]

function asset(file) {
  return file.startsWith('data:') ? file : `${import.meta.env.BASE_URL}${file}`
}

function ExternalLink({ children, href, className, ariaLabel }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className={className} aria-label={ariaLabel}>{children}<span aria-hidden="true"> ↗</span></a>
}

function Tags({ items }) {
  return <ul className="tags" aria-label="Related skills">{items.map(item => <li key={item}>{item}</li>)}</ul>
}

function SectionHeading({ title, description, id }) {
  return <div className="section-heading"><h2 id={id}>{title}</h2>{description && <p>{description}</p>}</div>
}

function Photo({ image, className = '', linkToSource = false, lazy = true }) {
  if (!image) return null
  const img = <img src={asset(image.file)} alt={image.alt} loading={lazy ? 'lazy' : 'eager'} decoding="async" />
  return <figure className={`photo ${className}`}>
    {linkToSource && image.source ? <a href={image.source} target="_blank" rel="noopener noreferrer" aria-label={`Open source for ${image.alt}`}>{img}</a> : img}
    {image.caption && <figcaption><span>{image.caption}</span>
      {image.credit && <span className="credit"><ExternalLink href={image.source}>{image.credit}</ExternalLink>{image.license && <> · <ExternalLink href={image.licenseUrl}>{image.license}</ExternalLink></>}</span>}
    </figcaption>}
  </figure>
}

function ProjectCard({ project }) {
  return <article className={`project-card ${project.featured ? 'featured' : ''}`} aria-labelledby={`project-${project.id}`}>
    <Photo image={project.image} className="project-media" linkToSource />
    <div className="project-body">
      <p className="label">{project.kind}</p><h3 id={`project-${project.id}`}>{project.title}</h3>
      <p className="muted">{project.description}</p>
      {project.stats && <div className="project-stats">{project.stats.map(stat => <div key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}</div>}
      <Tags items={project.tags} />
      <details><summary>{project.detailTitle}</summary><ul>{project.details.map(detail => <li key={detail}>{detail}</li>)}</ul></details>
      {project.links.length > 0 && <div className="project-links">{project.links.map(link => <ExternalLink key={link.url} href={link.url} ariaLabel={`${link.title}: ${project.title}`}>{link.title}</ExternalLink>)}</div>}
    </div>
  </article>
}

function App() {
  const [theme,setTheme]=useState(() => {
    try { return window.localStorage.getItem(storageKey) === 'light' ? 'light' : 'dark' } catch { return 'dark' }
  })
  const [filter,setFilter]=useState('all')
  const [moreExperience,setMoreExperience]=useState(false)
  const matchingProjects=profile.projects.filter(project => filter === 'all' || project.categories.includes(filter))
  useLayoutEffect(() => {
    document.documentElement.dataset.theme=theme
    try { window.localStorage.setItem(storageKey,theme) } catch { /* preference remains in session */ }
  },[theme])

  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header"><div className="container header-inner">
      <a className="brand" href="#home" aria-label={`${profile.name} home`}><span className="mark" aria-hidden="true">JJ</span><span>James Jobczynski</span></a>
      <nav aria-label="Main navigation">{sections.map(section=><a key={section.id} href={`#${section.id}`}>{section.label}</a>)}</nav>
      <button className="theme-toggle" type="button" aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`} onClick={()=>setTheme(theme === 'dark' ? 'light' : 'dark')}><span aria-hidden="true">{theme === 'dark' ? '☼' : '☾'}</span> {theme === 'dark' ? 'Light' : 'Dark'}</button>
    </div></header>
    <main id="main">
      <section className="hero-section" id="home" aria-labelledby="hero-title"><div className="container hero-grid">
        <div className="hero-copy">
          <p className="label hero-label">{profile.headline}</p>
          <h1 id="hero-title">{profile.name}</h1>
          <p className="hero-positioning">{profile.positioning}</p>
          <p className="hero-intro">{profile.intro}</p>
          <div className="button-row">
            <ExternalLink href={profile.links.linkedin} className="button primary">Connect on LinkedIn</ExternalLink>
            <a className="button secondary" href="#about">Explore profile <span aria-hidden="true">↓</span></a>
          </div>
          <p className="location">{profile.location} <span aria-hidden="true">·</span> {profile.credentials} <span aria-hidden="true">·</span> U.S. Navy veteran</p>
        </div>
        <figure className="portrait"><img src={asset(profile.portrait.file)} alt={profile.portrait.alt} width="1254" height="1254" fetchPriority="high" /><figcaption><strong>{profile.name}</strong><span>{profile.credentials}</span></figcaption></figure>
      </div></section>
      <div className="container">
        <div className="affiliations" aria-label="Current professional and academic background">
          {profile.affiliations.map(item=><div key={item.title}><strong>{item.title}</strong><span>{item.subtitle}</span></div>)}
        </div>
        <section className="section" id="about" aria-labelledby="about-title">
          <SectionHeading title="About me" id="about-title"/>
          <div className="about-grid"><div className="about-copy">{profile.about.map(paragraph=><p key={paragraph}>{paragraph}</p>)}</div>
          <div className="focus-grid">{profile.areasOfInterest.map(area=><article className="focus-card" key={area.title}><h3>{area.title}</h3><p>{area.description}</p></article>)}</div></div>
        </section>
        <section className="section" id="experience" aria-labelledby="experience-title">
          <SectionHeading title="Experience & innovation" id="experience-title" description="Professional and venture-related work that informs my approach to healthcare technology."/>
          <div className="experience-grid">{profile.experience.slice(0,moreExperience ? undefined : 4).map(role=><article key={role.organization} className="experience-card"><div className="experience-header"><p className="label">{role.period}</p><h3>{role.organization}</h3><p className="role">{role.role}</p></div><p className="muted">{role.description}</p><Tags items={role.emphasis}/></article>)}</div>
          <button className="button secondary more-button" type="button" aria-expanded={moreExperience} onClick={()=>setMoreExperience(!moreExperience)}>{moreExperience ? 'Show less experience ↑' : 'Earlier healthcare & military experience ↓'}</button>
        </section>
        <section className="section" id="education" aria-labelledby="education-title">
          <SectionHeading title="Education" id="education-title" description="Business leadership, health administration, biomedical AI, and operational analytics."/>
          <div className="education-grid">{profile.education.map((item,index)=><article className={`education-card ${index === 0 ? 'education-uf' : ''} ${item.image ? 'has-photo' : ''}`} key={item.school}>
            <Photo image={item.image} className="campus-photo" linkToSource/>
            <div className="education-copy"><p className="label">{item.status}</p><h3>{item.school}</h3><p className="degree">{item.degree}</p><p className="muted">{item.description}</p>
              {item.courses && <><h4>{item.courseTitle}</h4><ul className="course-list">{item.courses.map(course=><li key={course}>{course}</li>)}</ul></>}
            </div>
          </article>)}</div>
        </section>
        <section className="section" id="toolkit" aria-labelledby="toolkit-title">
          <SectionHeading title="Technical & strategic capabilities" id="toolkit-title" description="Methods and tools used across professional analytics, graduate coursework, and applied projects." />
          <div className="toolkit-grid">{profile.toolkit.map(group=><article className="toolkit-card" key={group.title}><h3>{group.title}</h3><Tags items={group.tools}/></article>)}</div>
          <div className="professional-development"><h3>Professional development & affiliations</h3><ul>{profile.development.map(item=><li key={item}>{item}</li>)}</ul></div>
        </section>
        <section className="section" id="projects" aria-labelledby="projects-title">
          <SectionHeading title="Selected technical projects" id="projects-title" description="Explore selected research, machine learning experiments, interactive labs, and collaborative project work. Public demos and repositories provide a closer look at the methods and results."/>
          <div className="filter-row" role="group" aria-label="Filter technical projects">{filters.map(item=><button key={item.id} type="button" className="filter" aria-pressed={filter===item.id} onClick={()=>setFilter(item.id)}>{item.label}</button>)}<span className="result-count" aria-live="polite">{matchingProjects.length} {matchingProjects.length === 1 ? 'project' : 'projects'}</span></div>
          <div className="project-grid">{matchingProjects.map(project=><ProjectCard key={project.id} project={project}/>)}</div>
          <div className="github-row"><p>Coursework includes AI-assisted development and collaborative learning. Individual contributions and project limits are described above.</p><ExternalLink href={profile.links.repositories} className="button secondary">All repositories</ExternalLink></div>
        </section>
        <section id="contact" className="contact-panel" aria-labelledby="contact-title"><div><p className="label">Research · technology · innovation</p><h2 id="contact-title">Let's connect.</h2><p>I'm interested in connecting with healthcare leaders, researchers, and founders exploring AI, health technology, patient access, and practical care delivery innovation.</p></div><div className="button-row"><ExternalLink href={profile.links.linkedin} className="button primary">LinkedIn</ExternalLink><ExternalLink href={profile.links.github} className="button secondary">GitHub</ExternalLink></div></section>
      </div>
    </main>
    <footer className="container footer"><p>© 2026 {profile.name} · Personal portfolio. Views are my own.</p><a href="#home">Back to top ↑</a></footer>
  </>
}
export default App
