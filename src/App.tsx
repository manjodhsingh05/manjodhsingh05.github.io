import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { createPortal } from 'react-dom'
import ThemeToggle from './componnts/ThemeToggle'
import profilePhoto from './assets/img/download.webp'
import dispatch640 from './assets/img/als-dispatch-640x424.webp'
import dispatch1280 from './assets/img/als-dispatch-1280x848.webp'
import dispatch1920 from './assets/img/als-dispatch-1920x1273.webp'
import track640 from './assets/img/als-smart-track-custom-640x424.webp'
import track1280 from './assets/img/als-smart-track-custom-1280x848.webp'
import track1920 from './assets/img/als-smart-track-custom-1920x1273.webp'
import eld640 from './assets/img/als-eld-dashboard-640.webp'
import eld1280 from './assets/img/als-eld-dashboard-1280.webp'
import eld1920 from './assets/img/als-eld-dashboard-1920.webp'
import repair640 from './assets/img/als-truck-repair-dashboard-640.webp'
import repair1280 from './assets/img/als-truck-repair-dashboard-1280.webp'
import repair1920 from './assets/img/als-truck-repair-dashboard-1920.webp'

type Project = { slug: string; name: string; eyebrow: string; title: string; description: string; tags: string[]; tone: string; preview: string }

const aiStages = [
  { key: 'discover', label: 'Discover', tool: 'ChatGPT', icon: '✦', tone: 'mint', points: ['Research and ideation', 'Problem framing', 'UX strategy'] },
  { key: 'explore', label: 'Explore', tool: 'Gemini', icon: '✧', tone: 'ivory', points: ['Creative exploration', 'Visual directions', 'Concept generation'] },
  { key: 'design', label: 'Design', tool: 'Figma Make', icon: '◈', tone: 'sage', points: ['Rapid prototyping', 'Interactive interfaces', 'Design exploration'] },
  { key: 'build', label: 'Build', tool: 'Claude', icon: '◒', tone: 'lime', points: ['Design-to-code workflows', 'Frontend assistance', 'Implementation refinement'] },
  { key: 'code', label: 'Code', tool: 'Copilot', icon: '◉', tone: 'sage', points: ['Pair programming', 'Code suggestions', 'Developer velocity'] },
  { key: 'research', label: 'Reason', tool: 'DeepSeek', icon: '✳', tone: 'ivory', points: ['Technical research', 'Structured reasoning', 'Problem solving'] },
  { key: 'ship', label: 'Ship', tool: 'Cursor', icon: '➤', tone: 'mint', points: ['Codebase context', 'Refactoring support', 'Implementation flow'] },
]

function AiToolIcon({ stage }: { stage: typeof aiStages[number] }) {
  const mark = stage.key === 'discover' ? <svg viewBox="0 0 24 24"><path d="M12 3c2.7 0 4.8 1.1 6.2 3.1M18.2 6.1c1.2 2.4.9 4.7-.6 6.8M17.6 12.9c-1.5 2.3-3.5 3.4-6 3.4M11.6 16.3c-2.7-.1-4.6-1.2-5.9-3.4M5.7 12.9C4.5 10.5 4.8 8.2 6.3 6.1M6.3 6.1C7.7 4 9.6 3 12 3" /><circle cx="12" cy="19.2" r="1.4" /></svg>
    : stage.key === 'explore' ? <svg viewBox="0 0 24 24"><path d="M12 2.8l1.9 6.9L20.8 12l-6.9 1.9L12 20.8l-1.9-6.9L3.2 12l6.9-2.3L12 2.8z" /></svg>
    : stage.key === 'design' ? <svg viewBox="0 0 24 24"><path d="M4 4h8v8H4zM12 4h4a4 4 0 010 8h-4zM4 12h8v4a4 4 0 01-8 0zM12 12h4a4 4 0 010 8h-4z" /></svg>
    : stage.key === 'build' ? <svg viewBox="0 0 24 24"><path d="M5 17.5c1.3-5.1 4-8.6 8.2-10.5 2.3-1 4.2-.6 5.8.8-1.2 4.5-3.5 7.6-6.8 9.2-2.5 1.2-4.9 1.4-7.2.5z" /><path d="M7.2 17.2c3.1-1.2 5.8-3.2 8.1-6.1" /></svg> : <span>{stage.icon}</span>
  return <span className={`ai-tool-icon ai-tool-icon-${stage.key}`} aria-hidden="true">{mark}</span>
}

function AIEcosystem() {
  const [host, setHost] = useState<HTMLElement | null>(null)
  const sliderRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const target = document.querySelector<HTMLElement>('.bento-ai')
    if (target) setHost(target)
  }, [])
  if (!host) return null
  return createPortal(<div className="ai-ecosystem" aria-labelledby="ai-ecosystem-heading">
    <div className="ai-ecosystem-intro">
      <span className="card-index">04 — AI-Powered Workflow</span>
      <h3 id="ai-ecosystem-heading">Human Creativity.<br /><i>AI-Powered Exploration.</i></h3>
      <p>Combining design expertise with AI-powered tools to explore ideas faster, validate concepts, and build meaningful digital experiences.</p>
      <div className="ai-slider-controls"><button type="button" aria-label="Previous AI tool" onClick={() => sliderRef.current?.scrollBy({ left: -260, behavior: 'smooth' })}>←</button><button type="button" aria-label="Next AI tool" onClick={() => sliderRef.current?.scrollBy({ left: 260, behavior: 'smooth' })}>→</button></div>
    </div>
    <div className="ai-workflow" role="list" aria-label="AI-powered design workflow">
      <svg className="ai-connections" viewBox="0 0 1000 220" preserveAspectRatio="none" aria-hidden="true">
        <path className="ai-path" d="M100 110 C240 40, 270 40, 390 110 S600 180, 610 110 S760 40, 900 110" />
        <circle className="ai-particle ai-particle-one" r="4" cx="100" cy="110" />
        <circle className="ai-particle ai-particle-two" r="4" cx="100" cy="110" />
      </svg>
      <div className="ai-stage-track" ref={sliderRef}>
      {aiStages.map((stage, index) => <div className={`ai-stage ai-stage-${stage.key}`} role="listitem" key={stage.key}>
        <div className="ai-stage-card">
          <div className="ai-stage-top"><span className="ai-stage-number">0{index + 1}</span><AiToolIcon stage={stage} /></div>
          <span className="ai-stage-label">{stage.label}</span>
          <strong>{stage.tool}</strong>
          <ul>{stage.points.map(point => <li key={point}>{point}</li>)}</ul>
        </div>
      </div>)}
      </div>
      <div className="ai-human-node"><span className="ai-human-mark">◎</span><strong>Human<br />Creativity</strong><small>Direction · judgment · empathy</small></div>
    </div>
  </div>, host)
}

const designCapabilities = [
  { number: '01', title: 'Product Strategy', description: 'Translating business objectives into actionable product opportunities.', icon: 'strategy', points: ['Business requirement analysis', 'Problem definition', 'Product discovery', 'Feature prioritization'] },
  { number: '02', title: 'UX Research & Strategy', description: 'Understanding user needs to inform meaningful design decisions.', icon: 'research', points: ['User journey mapping', 'User personas', 'Competitive analysis', 'Information architecture'] },
  { number: '03', title: 'UI & Interaction Design', description: 'Crafting intuitive, accessible and visually refined interfaces.', icon: 'interaction', points: ['High-fidelity interfaces', 'Responsive design', 'Micro-interactions', 'Accessibility'] },
  { number: '04', title: 'Design Systems', description: 'Building scalable, reusable and consistent design foundations.', icon: 'system', points: ['Reusable components', 'Design tokens and variables', 'Component documentation', 'Scalable visual consistency'] },
  { number: '05', title: 'Prototyping & Validation', description: 'Turning concepts into interactive experiences and validating solutions.', icon: 'prototype', points: ['Interactive Figma prototypes', 'Wireframing', 'Usability testing', 'Iterative improvements'] },
  { number: '06', title: 'Design-to-Development', description: 'Bridging design and engineering for seamless implementation.', icon: 'handoff', points: ['Developer handoff', 'Technical feasibility', 'Responsive frontend implementation', 'Design quality assurance'] },
]
function CapabilityIllustration({ type }: { type: string }) {
  if (type === 'strategy') return <svg viewBox="0 0 120 70" aria-hidden="true"><path d="M12 54h96M22 43l21-17 18 9 30-23" /><circle cx="22" cy="43" r="4" /><circle cx="43" cy="26" r="4" /><circle cx="61" cy="35" r="4" /><circle cx="91" cy="12" r="4" /></svg>
  if (type === 'research') return <svg viewBox="0 0 120 70" aria-hidden="true"><circle cx="42" cy="31" r="18" /><path d="M55 45l18 16M32 31h20M42 21v20" /><path d="M82 17h23v13H82zM82 39h16v13H82z" /></svg>
  if (type === 'interaction') return <svg viewBox="0 0 120 70" aria-hidden="true"><rect x="12" y="10" width="72" height="50" rx="5" /><path d="M12 22h72M23 33h20M23 43h34M98 17l8 10-7 1 4 10-4 2-4-10-5 5z" /></svg>
  if (type === 'system') return <svg viewBox="0 0 120 70" aria-hidden="true"><rect x="12" y="12" width="28" height="18" rx="3" /><rect x="46" y="12" width="28" height="18" rx="3" /><rect x="80" y="12" width="28" height="18" rx="3" /><rect x="29" y="40" width="28" height="18" rx="3" /><rect x="63" y="40" width="28" height="18" rx="3" /><path d="M26 30v7h68v-7M43 37v3M77 37v3" /></svg>
  if (type === 'prototype') return <svg viewBox="0 0 120 70" aria-hidden="true"><rect x="12" y="10" width="34" height="48" rx="4" /><rect x="74" y="10" width="34" height="48" rx="4" /><path d="M46 34h28M61 26l13 8-13 8" /><path d="M20 20h18M20 28h12M82 20h18M82 28h14" /></svg>
  return <svg viewBox="0 0 120 70" aria-hidden="true"><path d="M15 17h36v36H15zM69 17h36v36H69zM51 35h18" /><path d="M24 27h18M78 27h18M24 37h12M78 37h18" /><circle cx="60" cy="35" r="4" /></svg>
}

function ProductDesignSection() {
  const [host, setHost] = useState<HTMLElement | null>(null)
  useEffect(() => {
    const target = document.querySelector<HTMLElement>('.expertise-section')
    if (target) setHost(target)
  }, [])
  if (!host) return null
  return createPortal(<div className="product-design-redesign" aria-labelledby="product-design-heading">
    <div className="product-design-intro">
      <div><span className="kicker">03 / Product design expertise</span><h2 id="product-design-heading">Designing for People. <i>Solving for Business.</i></h2></div>
      <p>I transform complex business requirements into intuitive, scalable, and meaningful digital experiences. My approach combines user-centered design, strategic thinking, visual craftsmanship, and frontend development knowledge.</p>
    </div>
    <div className="capability-grid">
      {designCapabilities.map((capability) => <article className="capability-card" key={capability.number}><div className="capability-head"><span>{capability.number}</span><CapabilityIllustration type={capability.icon} /></div><div className="capability-copy"><h3>{capability.title}</h3><p className="capability-description">{capability.description}</p><ul>{capability.points.map(point => <li key={point}>{point}</li>)}</ul></div></article>)}
    </div>
    <div className="design-experience-block"><div className="subsection-heading"><span className="kicker">Product design experience</span><h3>Systems that make<br /><i>complex work legible.</i></h3></div><div className="experience-categories"><span>Enterprise SaaS platforms</span><span>Logistics and transportation</span><span>Fleet management systems</span><span>Complex enterprise dashboards</span><span>Mobile applications</span><span>Workshop management systems</span><span>Responsive web applications</span></div><div className="project-connections"><a href="#work">ALS Dispatch <small>High-stakes operations</small></a><a href="#work">ALS Smart Track <small>Fleet intelligence</small></a><a href="#work">ALS ELD <small>Compliance workflows</small></a><a href="#work">ALS Truck Repair Shop <small>Workshop management</small></a></div></div>
    <div className="design-highlights"><div><span className="highlight-value">8+</span><span>years of professional experience</span></div><div><span className="highlight-value">↔</span><span>end-to-end product design</span></div><div><span className="highlight-value">◫</span><span>design and frontend expertise</span></div><div><span className="highlight-value">∞</span><span>enterprise-grade digital products</span></div></div>
  </div>, host)
}
const projects: Project[] = [
  { slug: 'als-dispatch', name: 'ALS Dispatch', eyebrow: '01 / Enterprise SaaS', title: 'Making high-stakes dispatch feel calm.', description: 'A transportation management system that turns active loads, jobs and exceptions into one clear operational workspace.', tags: ['Product design', 'Information architecture', 'Data tables'], tone: 'dispatch', preview: 'LOADS / TODAY' },
  { slug: 'als-smart-track', name: 'ALS Smart Track', eyebrow: '02 / Fleet intelligence', title: 'A live view of every moving part.', description: 'Fleet monitoring and GPS tracking interfaces designed for fast decisions across routes, vehicles and drivers.', tags: ['Fleet tracking', 'Data visualisation', 'Responsive UI'], tone: 'track', preview: 'FLEET / LIVE' },
  { slug: 'als-eld', name: 'ALS ELD', eyebrow: '03 / Compliance platform', title: 'Clarity when the rules matter.', description: 'Electronic logging experiences that make driver activity, hours of service and compliance information easier to act on.', tags: ['Workflow design', 'Compliance UX', 'Mobile + web'], tone: 'eld', preview: 'DRIVER / 08:42' },
  { slug: 'als-truck-repair-shop', name: 'ALS Truck Repair Shop', eyebrow: '04 / Operations', title: 'From repair request to road-ready.', description: 'A maintenance management system for service teams, vehicle records and repair status tracking.', tags: ['Service design', 'Forms', 'Operational dashboards'], tone: 'repair', preview: 'BAY 04 / IN PROGRESS' },
]
const projectImageMap = {
  dispatch: { className: 'dispatch-preview-image', src: dispatch1280, srcSet: `${dispatch640} 640w, ${dispatch1280} 1280w, ${dispatch1920} 1920w`, alt: 'ALS Dispatch dashboard' },
  track: { className: 'track-preview-image', src: track1280, srcSet: `${track640} 640w, ${track1280} 1280w, ${track1920} 1920w`, alt: 'ALS Smart Track dashboard' },
  eld: { className: 'eld-preview-image', src: eld1280, srcSet: `${eld640} 640w, ${eld1280} 1280w, ${eld1920} 1920w`, alt: 'ALS ELD dashboard' },
  repair: { className: 'repair-preview-image', src: repair1280, srcSet: `${repair640} 640w, ${repair1280} 1280w, ${repair1920} 1920w`, alt: 'ALS Truck Repair Shop dashboard' },
}
const navItems = [['Work', 'work'], ['About', 'about'], ['Expertise', 'expertise'], ['Experience', 'experience'], ['Contact', 'contact']]
function Arrow() { return <span aria-hidden="true">↗</span> }
function ProductPreview({ project, large = false }: { project: Project; large?: boolean }) { return <div className={`product-preview ${project.tone} ${large ? 'large' : ''}`} aria-label={`${project.name} interface preview`}><div className="preview-top"><span className="window-dots"><i /><i /><i /></span><span>{project.preview}</span><span className="preview-menu">•••</span></div><div className="preview-body"><div className="preview-sidebar"><b>ALS</b><span>Overview</span><span className="selected">Operations</span><span>Reports</span><span>Settings</span></div><div className="preview-content"><div className="preview-heading"><span><small>Good morning, team</small><strong>{project.name}</strong></span><button>+ Create</button></div><div className="preview-metrics"><span><b>128</b><small>Active jobs</small></span><span><b>94%</b><small>On time</small></span><span><b>24</b><small>Exceptions</small></span></div><div className="preview-chart"><div className="chart-line" /><div className="chart-bars"><i /><i /><i /><i /><i /><i /><i /></div></div></div></div></div> }
function Header() { const [scrolled, setScrolled] = useState(false); const [menuOpen, setMenuOpen] = useState(false); useEffect(() => { const onScroll = () => setScrolled(window.scrollY > 16); window.addEventListener('scroll', onScroll, { passive: true }); return () => window.removeEventListener('scroll', onScroll) }, []); return <header className={scrolled ? 'scrolled' : ''}><div className="container nav-wrap"><a className="brand" href="/#home" aria-label="Manjodh Singh home"><span>MS</span><em>Manjodh Singh</em></a><nav className={menuOpen ? 'open' : ''} aria-label="Main navigation">{navItems.map(([label, id]) => <a href={`/#${id}`} key={id} onClick={() => setMenuOpen(false)}>{label}</a>)}</nav><div className="nav-actions"><ThemeToggle /><a className="text-link cv-link" href="/Manjodh_S.pdf" download="Manjodh_S.pdf">Download CV <Arrow /></a><a className="button button-dark nav-cta" href="mailto:manjodhs11@gmail.com">Hire me <Arrow /></a><button className="menu-toggle" type="button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><span /><span /></button></div></div><div className="scroll-line" /></header> }
function Home() { return <><Header /><main id="home"><section className="hero"><div className="hero-grid" /><div className="container hero-inner"><div className="hero-copy"><div className="eyebrow"><span className="status-dot" /> Available for new opportunities</div><h1>I design digital products that <i>make complex things simple.</i></h1><p className="hero-lede">Senior Product Designer & UI/UX Designer with 8+ years creating intuitive enterprise products, scalable design systems and seamless digital experiences.</p><div className="hero-actions"><a className="button button-dark" href="#work">Explore my work <Arrow /></a><a className="text-link" href="mailto:manjodhs11@gmail.com">Let’s talk <Arrow /></a></div><div className="hero-meta"><span>Based in Mohali, India</span><span className="meta-separator" /><span>Working worldwide</span></div></div><div className="hero-visual"><div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" /><div className="photo-wrap"><img src={profilePhoto} alt="Manjodh Singh, Senior Product Designer" /></div><div className="float-card float-top"><small>Currently designing</small><b>Enterprise SaaS</b><span>Product · UX · Systems</span></div><div className="float-card float-bottom"><strong>8<span>+</span></strong><small>years making<br />digital feel human</small></div><span className="visual-label">Scroll to explore ↓</span></div></div></section><section className="proof-strip"><div className="container proof-grid"><span className="proof-intro">A thoughtful partner for<br /><b>complex product problems.</b></span><div><b>8+</b><span>years experience</span></div><div><b>5</b><span>companies</span></div><div><b>01</b><span>design-to-code mindset</span></div><div><b>∞</b><span>curiosity</span></div></div></section><section id="work" className="section work-section"><div className="container"><div className="section-heading"><div><span className="kicker">Selected work / 2021—now</span><h2>Products built for<br /><i>real-world complexity.</i></h2></div><p>Enterprise tools rarely get to be simple. These are the systems I’ve helped make more legible, useful and human.</p></div><div className="project-list">{projects.map((project, index) => <article className={`project-row ${index % 2 ? 'reverse' : ''}`} key={project.slug}><div className="project-copy"><span className="project-number">0{index + 1}</span><span className="kicker">{project.eyebrow}</span><h3>{project.title}</h3><p>{project.description}</p><div className="tag-list">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div><Link className="text-link" to={`/case-studies/${project.slug}`}>View case study <Arrow /></Link></div><Link className="project-art-link" to={`/case-studies/${project.slug}`}><ProductPreview project={project} large /></Link></article>)}</div></div></section><section id="about" className="section about-section"><div className="container about-grid"><div><span className="kicker">A little about me</span><h2>More than a designer.<br /><i>A problem solver who<br />understands technology.</i></h2></div><div className="about-body"><p className="large-copy">I’m Manjodh, a product designer from Mohali who likes untangling the messy middle between user needs, business rules and frontend reality.</p><p>Over the last 8+ years, I’ve worked across enterprise SaaS, logistics and transportation — shaping products from the first flow to the last pixel. I care about the details, but I care more about whether the experience helps someone get their job done with confidence.</p><div className="about-notes"><span><b>2018</b><small>BCA completed</small></span><span><b>North India</b><small>Based in Mohali</small></span><span><b>Bridge builder</b><small>Design ↔ development</small></span></div></div></div></section><section id="expertise" className="section expertise-section"><div className="container"><div className="section-heading"><div><span className="kicker">What I bring</span><h2>Craft with a <i>point of view.</i></h2></div><p>The right level of detail for the problem at hand — from an information architecture map to a component in production.</p></div><div className="bento"><div className="bento-card bento-main"><span className="card-index">01</span><h3>Product design</h3><p>Turning ambiguous problems into clear, useful product experiences.</p><div className="token-demo"><span>Discover</span><i>→</i><span>Define</span><i>→</i><span>Design</span></div><div className="mini-tags">{['User flows', 'Information architecture', 'Wireframes', 'Prototyping', 'Enterprise UX'].map(x => <span key={x}>{x}</span>)}</div></div><div className="bento-card bento-system"><span className="card-index">02</span><h3>Design systems</h3><p>Patterns that help teams move faster — and stay coherent.</p><div className="component-demo"><div className="demo-toolbar"><span /><span /><span /></div><div className="demo-row"><i /><b /><em /></div><div className="demo-row"><i /><b /><em /></div><button>Primary action <Arrow /></button></div></div><div className="bento-card bento-code"><span className="card-index">03</span><h3>Design to code</h3><p>Frontend fluency that keeps the handoff honest.</p><code><span>&lt;Product</span><strong> clarity=</strong><em>“simple”</em><span> /&gt;</span></code><div className="code-foot"><span>HTML · CSS · React</span><span>↗ Live thinking</span></div></div><div className="bento-card bento-ai"><span className="card-index">04</span><h3>AI-assisted exploration</h3><p>Using new tools to explore more directions, faster — with judgment still in the driver’s seat.</p><div className="ai-orbit"><span>Figma<br />Make</span><span>Claude</span><span>ChatGPT</span><span>Gemini</span></div></div><div className="bento-card bento-learning"><span className="card-index">05</span><h3>Currently learning</h3><p>Next.js · Python · FastAPI · MongoDB · Playwright</p><span className="learning-note">Always a student of the craft ↗</span></div></div></div></section><section className="section process-section"><div className="container"><div className="process-intro"><span className="kicker">My approach</span><h2>From problem<br /><i>to product.</i></h2><p>A flexible process for finding signal in the noise. Not every project follows every step — but every project benefits from the thinking.</p></div><div className="process-track">{[['01','Discover','Find the signal.'],['02','Define','Name the real problem.'],['03','Explore','Make the invisible visible.'],['04','Design','Give the idea a shape.'],['05','Validate','Learn what holds up.'],['06','Deliver','Make it real.']].map(([num,title,desc], i) => <div className="process-step" key={num}><span>{num}</span><i className="process-dot" /><h3>{title}</h3><p>{desc}</p>{i < 5 && <b className="process-arrow">→</b>}</div>)}</div></div></section><Experience /><Education /><Contact /></main></> }
function Experience() { const jobs = [['2025—now', 'Arethos Ventures', 'UI/UX / Product Design', 'Enterprise application interfaces and operational workflows.'], ['2023—2025', 'Zero IT Solution', 'UI/UX / Web Design', 'Responsive web experiences and reusable UI patterns.'], ['2021—2023', 'Fortec Web Solution', 'Web / UI Design', 'Website layouts, interface improvements and responsive delivery.'], ['2020—2021', 'Crishion Solution', 'Web Design', 'Website design with attention to usability and frontend handoff.'], ['2017—2020', 'Baseline IT Development', 'Web Design', 'Foundational experience in websites, responsive layouts and production-ready interfaces.']]; return <section id="experience" className="section experience-section"><div className="container experience-grid"><div><span className="kicker">The road so far</span><h2>Experience<br /><i>that compounds.</i></h2></div><div className="timeline">{jobs.map(([date, company, role, desc], i) => <article className={i === 0 ? 'current' : ''} key={company}><span className="timeline-date">{date}</span><div><h3>{company} <small>{role}</small></h3><p>{desc}</p></div></article>)}</div></div></section> }
function Education() { return <section className="education-row"><div className="container education-grid"><span className="kicker">Outside the pixels</span><div><b>Bachelor of Computer Applications</b><span>IEC University · 2018</span></div><div><b>Languages</b><span>Punjabi · English · Hindi</span></div><div><b>Design playground</b><span>UI concepts · experiments · prototypes</span></div></div></section> }
function Contact() { const [copied, setCopied] = useState(false); const copyEmail = async () => { try { await navigator.clipboard.writeText('manjodhs11@gmail.com'); setCopied(true); setTimeout(() => setCopied(false), 1800) } catch {} }; return <section id="contact" className="contact-section"><div className="container contact-box"><div><span className="kicker">Let’s work together</span><h2>Have a complex problem?<br /><i>Let’s design a simple solution.</i></h2></div><div className="contact-side"><p>Open to Senior Product Designer, UI/UX Designer and Design Engineer opportunities.</p><div className="contact-links"><a className="button button-accent" href="mailto:manjodhs11@gmail.com">Email me <Arrow /></a><a className="button button-whatsapp" href="https://wa.me/917696749972" target="_blank" rel="noreferrer">WhatsApp <Arrow /></a><button className="text-link light" onClick={copyEmail}>{copied ? 'Email copied ✓' : 'Copy email'}</button></div><small>+91 7696749972<br />Remote: Worldwide<br />Hybrid: Chandigarh · Mohali · Noida · Gurugram · Delhi</small></div></div><footer className="container footer"><span>© 2026 Manjodh Singh</span><div><a href="https://www.linkedin.com/in/manjodh-singh521998/" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://www.behance.net/manjodhsingh" target="_blank" rel="noreferrer">Behance ↗</a><a href="https://www.instagram.com/manjodhcreates98" target="_blank" rel="noreferrer">Instagram ↗</a><a href="#home">Back to top ↑</a></div></footer></section> }
function CaseStudy() { const { pathname } = useLocation(); const slug = pathname.split('/').filter(Boolean).pop() ?? ''; const project = projects.find(item => item.slug === slug) ?? projects[0]; const next = projects[(projects.findIndex(item => item.slug === project.slug) + 1) % projects.length]; return <><Header /><main className="case-study"><div className="container case-hero"><Link className="back-link" to="/#work">← Back to selected work</Link><span className="kicker">{project.eyebrow}</span><h1>{project.title}</h1><p>{project.description}</p><div className="case-meta"><span><b>Role</b>Product design · UI/UX</span><span><b>Domain</b>Logistics & transportation</span><span><b>Scope</b>Web application experience</span></div></div><div className="container"><ProductPreview project={project} large /></div><div className="container case-content"><aside><span>On this page</span><a href="#overview">Overview</a><a href="#thinking">The thinking</a><a href="#outcome">Outcome</a></aside><div><section id="overview"><span className="kicker">01 / Overview</span><h2>Designing for the moments when <i>clarity is a feature.</i></h2><p>Project background, research notes and verified outcomes can be added here as the case study material is documented. This page is intentionally structured to make the story easy to complete without inventing claims.</p></section><section id="thinking"><span className="kicker">02 / The thinking</span><h2>From workflow complexity to a <i>clearer next step.</i></h2><div className="case-columns"><div><b>01 / Understand</b><p>Map the users, rules and moments that create friction.</p></div><div><b>02 / Shape</b><p>Turn the system into an information architecture people can scan.</p></div><div><b>03 / Resolve</b><p>Design the states, details and handoff needed for confidence.</p></div></div></section><section id="outcome"><span className="kicker">03 / Outcome</span><h2>A solid foundation for the <i>next iteration.</i></h2><p>Verified project outcomes and final interface galleries are ready to be placed here when the source material is available.</p><span className="content-note">Content requiring your input: documented research, exact responsibilities, final screenshots and measured outcomes.</span></section></div></div></main><section className="case-next"><div className="container"><span className="kicker">Next project</span><Link to={`/case-studies/${next.slug}`}><h2>{next.name} <Arrow /></h2></Link></div></section></> }
export default function App() {
  const { pathname } = useLocation()

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>('.section, .proof-strip, .education-row, .contact-section, .case-hero, .case-content, .case-next')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.14, rootMargin: '0px 0px -8% 0px' })

    sections.forEach((section) => {
      section.classList.add('reveal-on-scroll')
      observer.observe(section)
    })

    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting || !entry.target.id) return
        document.querySelectorAll<HTMLAnchorElement>('header nav a').forEach((link) => {
          link.classList.toggle('is-active', link.getAttribute('href') === `/#${entry.target.id}`)
        })
      })
    }, { rootMargin: '-20% 0px -65% 0px', threshold: 0 })
    document.querySelectorAll<HTMLElement>('main section[id]').forEach((section) => navObserver.observe(section))

    return () => {
      observer.disconnect()
      navObserver.disconnect()
    }
  }, [pathname])

  useEffect(() => {
    const updateReadingProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      const progress = scrollable > 0 ? window.scrollY / scrollable : 0
      document.documentElement.style.setProperty('--reading-progress', String(Math.min(1, Math.max(0, progress))))
    }
    updateReadingProgress()
    window.addEventListener('scroll', updateReadingProgress, { passive: true })
    window.addEventListener('resize', updateReadingProgress)
    return () => {
      window.removeEventListener('scroll', updateReadingProgress)
      window.removeEventListener('resize', updateReadingProgress)
    }
  }, [])

  useEffect(() => {
    const imageSets = Object.entries(projectImageMap).map(([tone, image]) => ({ selector: `.product-preview.${tone}`, ...image }))

    imageSets.forEach(({ selector, className, src, srcSet, alt }) => {
      document.querySelectorAll<HTMLElement>(selector).forEach((preview) => {
        const image = document.createElement('img')
        image.className = className
        image.src = src
        image.srcset = srcSet
        image.sizes = '(max-width: 900px) 100vw, 55vw'
        image.alt = alt
        image.loading = 'lazy'
        image.decoding = 'async'
        preview.replaceChildren(image)
      })
    })
  }, [pathname])

  return pathname.startsWith('/case-studies/') ? <CaseStudy /> : <><Home /><AIEcosystem /><ProductDesignSection /></>
}
