import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useInView, animate, useMotionValue, useSpring, useTransform, useScroll } from 'framer-motion'
import { FaGithub, FaLinkedin, FaCode, FaBars, FaTimes, FaTrophy, FaEnvelope, FaPhone, FaMapMarkerAlt, FaEye, FaBolt, FaChartLine, FaRobot, FaCheck } from 'react-icons/fa'
import { SiCodechef } from 'react-icons/si'
import profile from './assets/profile.jpg'
import { LINKS, projects, skills, achievements, education } from './data'

const GOLD = '#D4AF37', BLUE = '#2563EB'
const NAV = ['Home','About','Skills','Coding Profiles','Projects','Achievements','Education','Contact']
const id = (s) => s.toLowerCase().replace(' ', '-')
const ICONS = { eye: FaEye, bolt: FaBolt, chart: FaChartLine, bot: FaRobot }

const Reveal = ({ children, delay = 0, className = '' }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-80px' }} transition={{ duration: .7, delay, ease: [.22, 1, .36, 1] }}>{children}</motion.div>
)
const Section = ({ name, title, children }) => (
  <section id={id(name)} className="relative mx-auto max-w-6xl px-5 py-20 sm:py-28">
    <Reveal><h2 className="text-3xl sm:text-4xl font-bold text-[#0F172A]">{title || name}</h2>
      <motion.div initial={{ width: 0 }} whileInView={{ width: 72 }} viewport={{ once: true }} transition={{ duration: .8 }} className="mt-3 mb-10 h-1 rounded bg-gradient-to-r from-[#D4AF37] to-[#F7E7A9]" /></Reveal>
    {children}
  </section>
)

function Magnetic({ children, ...p }) {
  const x = useMotionValue(0), y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 200, damping: 15 }), sy = useSpring(y, { stiffness: 200, damping: 15 })
  return <motion.a {...p} style={{ x: sx, y: sy }} whileTap={{ scale: .96 }}
    onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); x.set((e.clientX - r.left - r.width / 2) * .25); y.set((e.clientY - r.top - r.height / 2) * .25) }}
    onMouseLeave={() => { x.set(0); y.set(0) }}>{children}</motion.a>
}

function Splash({ onDone }) {
  useEffect(() => { const t = setTimeout(onDone, 2900); return () => clearTimeout(t) }, [onDone])
  const line = (d, t) => <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: d, duration: .6 }} className={t}>{}</motion.p>
  return (
    <motion.div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0B1120] text-center px-4" exit={{ opacity: 0, scale: 1.04 }} transition={{ duration: .8 }}>
      <motion.div initial={{ width: 0 }} animate={{ width: 160 }} transition={{ duration: .8 }} className="h-[2px] bg-[#D4AF37] mb-6" />
      <motion.div initial={{ opacity: 0, scale: .7 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: .6, duration: .7 }} className="text-6xl font-bold tracking-widest text-[#D4AF37]">SK</motion.div>
      <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1 }} className="mt-5 text-2xl text-white">Sanjay Kumar S</motion.h1>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }} className="mt-2 text-[#F7E7A9]">Full Stack Developer</motion.p>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.1 }} className="mt-1 text-sm text-slate-400">Building Intelligent Digital Solutions</motion.p>
    </motion.div>
  )
}

function Background() {
  const items = ['{ }','< />','01101','( )','const','=>','[ ]','</>','0110','fn()','git','SQL']
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden>
      <div className="absolute inset-0 grid-bg" />
      <div className="absolute -top-40 -left-40 h-[32rem] w-[32rem] rounded-full bg-[#F7E7A9]/40 blur-3xl" />
      <div className="absolute top-1/3 -right-40 h-[30rem] w-[30rem] rounded-full bg-[#60A5FA]/20 blur-3xl" />
      {items.map((t, i) => (
        <motion.span key={i} className="absolute font-mono text-[#0F172A] select-none" style={{ left: `${(i * 83) % 96}%`, top: `${(i * 47) % 92}%`, opacity: .06, fontSize: 18 + (i % 4) * 8, filter: i % 3 ? 'none' : 'blur(1.5px)' }}
          animate={{ y: [0, -24, 0] }} transition={{ duration: 7 + i % 5, repeat: Infinity, ease: 'easeInOut' }}>{t}<span className="blink">|</span></motion.span>
      ))}
    </div>
  )
}

function Navbar() {
  const [open, setOpen] = useState(false), [scrolled, setScrolled] = useState(false), [active, setActive] = useState('home')
  useEffect(() => {
    const onS = () => setScrolled(window.scrollY > 20); onS(); window.addEventListener('scroll', onS)
    const io = new IntersectionObserver((es) => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    NAV.forEach(n => { const el = document.getElementById(id(n)); el && io.observe(el) })
    return () => { window.removeEventListener('scroll', onS); io.disconnect() }
  }, [])
  return (
    <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-2' : 'py-4'}`}>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5">
        <a href="#home" className="text-xl font-bold text-[#0F172A]">SK<span className="text-[#D4AF37]">.</span></a>
        <ul className="hidden lg:flex gap-6 text-sm">
          {NAV.map(n => <li key={n}><a href={`#${id(n)}`} className={`relative py-1 transition-colors ${active === id(n) ? 'text-[#2563EB]' : 'text-[#475569] hover:text-[#0F172A]'}`}>{n}
            {active === id(n) && <motion.span layoutId="ind" className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[#D4AF37]" />}</a></li>)}
        </ul>
        <button className="lg:hidden text-xl" aria-label="Menu" onClick={() => setOpen(!open)}>{open ? <FaTimes /> : <FaBars />}</button>
      </div>
      <AnimatePresence>{open && <motion.ul initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="lg:hidden overflow-hidden bg-white/95 backdrop-blur px-5">
        {NAV.map(n => <li key={n}><a onClick={() => setOpen(false)} href={`#${id(n)}`} className="block py-3 border-b border-slate-100 text-[#475569]">{n}</a></li>)}</motion.ul>}</AnimatePresence>
    </nav>
  )
}

function Typewriter({ words }) {
  const [i, setI] = useState(0), [txt, setTxt] = useState(''), [del, setDel] = useState(false)
  useEffect(() => {
    const w = words[i]
    const t = setTimeout(() => {
      if (!del) { setTxt(w.slice(0, txt.length + 1)); if (txt.length + 1 === w.length) setTimeout(() => setDel(true), 1200) }
      else { setTxt(w.slice(0, txt.length - 1)); if (txt.length - 1 === 0) { setDel(false); setI((i + 1) % words.length) } }
    }, del ? 40 : 85)
    return () => clearTimeout(t)
  }, [txt, del, i, words])
  return <span className="text-[#2563EB]">{txt}<span className="blink text-[#D4AF37]">|</span></span>
}

function Hero() {
  const mx = useMotionValue(0), my = useMotionValue(0)
  const px = useSpring(useTransform(mx, [-1, 1], [-18, 18]), { stiffness: 80, damping: 15 }), py = useSpring(useTransform(my, [-1, 1], [-14, 14]), { stiffness: 80, damping: 15 })
  const { scrollY } = useScroll(); const ky = useTransform(scrollY, [0, 600], [0, -80])
  const words = ['Java','JavaScript','SQL','REST API','GitHub','DSA']
  return (
    <section id="home" className="relative mx-auto grid min-h-screen max-w-6xl items-center gap-8 px-5 pt-28 pb-12 lg:grid-cols-2"
      onMouseMove={(e) => { mx.set(e.clientX / window.innerWidth * 2 - 1); my.set(e.clientY / window.innerHeight * 2 - 1) }}>
      <motion.div style={{ y: ky }} className="absolute inset-0 -z-0 pointer-events-none">
        {words.map((w, i) => <motion.span key={w} className="absolute font-mono font-bold text-[#0F172A]" style={{ opacity: .07, left: `${5 + i * 15}%`, top: `${12 + (i % 3) * 30}%`, fontSize: 28 + (i % 3) * 10 }} animate={{ y: [0, -18, 0] }} transition={{ duration: 6 + i, repeat: Infinity }}>{w}</motion.span>)}
      </motion.div>
      <div className="relative z-10">
        <Reveal><p className="text-lg text-[#475569]">Hello, I'm</p></Reveal>
        <Reveal delay={.1}><h1 className="mt-1 text-5xl font-extrabold leading-tight sm:text-6xl text-[#0F172A]">Sanjay Kumar S</h1></Reveal>
        <Reveal delay={.2}><p className="mt-3 text-xl font-semibold h-8 sm:text-2xl"><Typewriter words={['Full Stack Developer','React Developer','Problem Solver','Software Engineer','Tech Enthusiast']} /></p></Reveal>
        <Reveal delay={.3}><p className="mt-4 font-medium text-[#0F172A]">Third-Year Computer Science and Engineering Student</p>
          <p className="text-sm text-[#475569]">Full Stack Developer | Problem Solver | Tech Enthusiast</p></Reveal>
        <Reveal delay={.4}><p className="mt-4 max-w-lg text-[#475569]">Passionate about building scalable web applications, intelligent software solutions, and impactful digital products using modern technologies.</p></Reveal>
        <Reveal delay={.5} className="mt-8 flex flex-wrap gap-3">
          <Magnetic href="#projects" className="rounded-full bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/25">View Projects</Magnetic>
          <Magnetic href={LINKS.resume} download className="rounded-full bg-[#D4AF37] px-6 py-3 text-sm font-semibold text-[#0F172A]">Download Resume</Magnetic>
          <Magnetic href="#contact" className="rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-[#0F172A]">Contact Me</Magnetic>
        </Reveal>
      </div>
      <div className="relative z-10 mx-auto flex w-full max-w-md items-center justify-center">
        <div className="absolute h-[85%] w-[85%] rounded-full bg-[#D4AF37]/35 blur-3xl" />
        <div className="absolute -left-6 bottom-0 h-56 w-56 rounded-full bg-[#2563EB]/25 blur-3xl" />
        {[...Array(8)].map((_, i) => <motion.span key={i} className="absolute h-2 w-2 rounded-full bg-[#E57373]/60" style={{ left: `${(i * 37) % 95}%`, top: `${(i * 23) % 90}%` }} animate={{ y: [0, -20, 0], opacity: [.3, .9, .3] }} transition={{ duration: 3 + i % 3, repeat: Infinity, delay: i * .3 }} />)}
        <motion.div style={{ x: px, y: py }} className="relative w-full">
          <motion.img src={profile} alt="Sanjay Kumar S" className="w-full select-none" animate={{ y: [0, -12, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            style={{ WebkitMaskImage: 'radial-gradient(ellipse 70% 72% at 50% 46%, #000 55%, transparent 100%)', maskImage: 'radial-gradient(ellipse 70% 72% at 50% 46%, #000 55%, transparent 100%)' }} />
        </motion.div>
      </div>
    </section>
  )
}

function Counter({ to, label, dec = 0 }) {
  const ref = useRef(null), inView = useInView(ref, { once: true }), [v, setV] = useState(0)
  useEffect(() => { if (inView) { const c = animate(0, to, { duration: 1.8, onUpdate: (x) => setV(x) }); return c.stop } }, [inView, to])
  return <div ref={ref} className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm"><div className="text-4xl font-bold text-[#D4AF37]">{v.toFixed(dec)}{dec ? '' : '+'}</div><div className="mt-1 text-sm text-[#475569]">{label}</div></div>
}

const Card = ({ children, className = '' }) => (
  <motion.div whileHover={{ y: -6 }} className={`shine rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-xl hover:shadow-[#D4AF37]/20 ${className}`}>{children}</motion.div>
)

function About() {
  const rows = [['Name','Sanjay Kumar S'],['Role','Third-Year B.E Computer Science and Engineering Student'],['College','KPR Institute of Engineering and Technology'],['CGPA','8.52']]
  return <Section name="About">
    <div className="grid gap-8 lg:grid-cols-2">
      <Reveal><Card>{rows.map(([k, v]) => <div key={k} className="flex flex-col gap-1 border-b border-slate-100 py-3 last:border-0 sm:flex-row sm:gap-6"><span className="w-24 shrink-0 text-sm font-semibold text-[#2563EB]">{k}</span><span className="text-[#0F172A]">{v}</span></div>)}</Card></Reveal>
      <Reveal delay={.15}><p className="leading-relaxed text-[#475569]">Passionate Full Stack Developer with strong foundations in Data Structures, Algorithms and Database Management Systems. Experienced in building scalable web applications, AI-powered solutions, and IoT-based systems. Dedicated to solving real-world problems through clean architecture, modern technologies, and user-centric development.</p></Reveal>
    </div>
    <div className="mt-10 grid gap-4 sm:grid-cols-3"><Counter to={3} label="Major Projects" /><Counter to={2} label="Major Achievements" /><Counter to={8.52} dec={2} label="CGPA" /></div>
  </Section>
}

const Skills = () => <Section name="Skills">
  <motion.div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" initial="h" whileInView="s" viewport={{ once: true }} transition={{ staggerChildren: .1 }}>
    {Object.entries(skills).map(([cat, list]) => <motion.div key={cat} variants={{ h: { opacity: 0, y: 24 }, s: { opacity: 1, y: 0 } }}><Card className="h-full"><h3 className="mb-4 font-semibold text-[#0F172A]">{cat}</h3><div className="flex flex-wrap gap-2">{list.map(s => <span key={s} className="rounded-full bg-[#F7E7A9]/50 px-3 py-1 text-sm text-[#0F172A] ring-1 ring-[#D4AF37]/40">{s}</span>)}</div></Card></motion.div>)}
  </motion.div></Section>

const Profiles = () => {
  const p = [[FaGithub,'GitHub','Source code, repositories and open projects.','Projects across web, AI/ML and IoT, with clean commit history.',LINKS.github],
    [FaCode,'LeetCode','Data structures and algorithm practice.','Consistent problem solving in Java and Python.',LINKS.leetcode],
    [SiCodechef,'CodeChef','Competitive programming contests and ratings.','Regular practice on algorithms and problem solving.',LINKS.codechef],
    [FaLinkedin,'LinkedIn','Professional network and experience.','Education, achievements and ways to connect.',LINKS.linkedin]]
  return <Section name="Coding Profiles"><div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">{p.map(([I, n, d, s, u], i) => <Reveal key={n} delay={i * .1}><motion.div whileHover={{ scale: 1.03 }}><Card className="h-full"><I className="text-4xl text-[#2563EB]" /><h3 className="mt-4 text-lg font-semibold">{n}</h3><p className="mt-1 text-sm text-[#475569]">{d}</p><p className="mt-2 text-sm text-[#0F172A]">{s}</p><a href={u} target="_blank" rel="noreferrer" className="mt-5 inline-block rounded-full bg-[#2563EB] px-5 py-2 text-sm font-semibold text-white">Visit {n}</a></Card></motion.div></Reveal>)}</div></Section>
}

const Projects = () => <Section name="Projects">
  <div className="grid gap-6 md:grid-cols-2">{projects.map((p, i) => { const I = ICONS[p.icon]; return <Reveal key={p.title} delay={(i % 2) * .12}>
    <Card className="flex h-full flex-col !p-0">
      <div className="flex h-36 items-center justify-center bg-gradient-to-br from-[#F7E7A9]/70 via-white to-[#60A5FA]/30"><I className="text-5xl text-[#2563EB]" /></div>
      <div className="flex flex-1 flex-col p-6"><h3 className="text-lg font-semibold">{p.title}</h3><p className="mt-2 text-sm text-[#475569]">{p.desc}</p>
        <div className="mt-4 flex flex-wrap gap-2">{p.tech.map(t => <span key={t} className="rounded-md bg-slate-100 px-2 py-1 text-xs text-[#475569]">{t}</span>)}</div>
        <div className="mt-auto flex gap-3 pt-5"><a href={p.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full bg-[#0F172A] px-4 py-2 text-sm text-white"><FaGithub />GitHub</a>
          {p.demo && <a href={p.demo} target="_blank" rel="noreferrer" className="rounded-full border border-[#2563EB] px-4 py-2 text-sm text-[#2563EB]">Live Demo</a>}</div></div>
    </Card></Reveal> })}</div></Section>

const Timeline = ({ items, icon }) => <div className="relative ml-3 border-l-2 border-[#D4AF37]/50 pl-8 space-y-8">
  {items.map((a, i) => <Reveal key={a.t + i} delay={i * .1}><div className="relative"><span className="absolute -left-[3.15rem] flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#B22222] ring-2 ring-[#D4AF37]">{icon}</span>
    <Card><h3 className="font-semibold">{a.t}</h3><p className="text-sm text-[#475569]">{a.d}</p>{a.s && <p className="mt-1 text-sm font-semibold text-[#2563EB]">{a.s}</p>}</Card></div></Reveal>)}</div>

function Contact() {
  const [sent, setSent] = useState(false)
  const field = 'w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#2563EB] focus:ring-4 focus:ring-blue-100'
  const info = [[FaEnvelope, LINKS.email, `mailto:${LINKS.email}`],[FaPhone, LINKS.phone, `tel:${LINKS.phone}`],[FaLinkedin,'LinkedIn',LINKS.linkedin],[FaGithub,'GitHub',LINKS.github],[FaMapMarkerAlt,'Chennai, Tamil Nadu, India',null]]
  return <Section name="Contact" title="Get in touch"><div className="grid gap-8 lg:grid-cols-2">
    <div className="space-y-4">{info.map(([I, t, h]) => <Reveal key={t}><a href={h || undefined} target="_blank" rel="noreferrer" className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 transition hover:-translate-y-1 hover:shadow-lg"><I className="text-xl text-[#D4AF37]" /><span className="break-all text-sm">{t}</span></a></Reveal>)}</div>
    <Reveal delay={.15}><form className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm" onSubmit={(e) => { e.preventDefault(); setSent(true); e.target.reset(); setTimeout(() => setSent(false), 4000) }}>
      <input className={field} placeholder="Your name" required /><input className={field} type="email" placeholder="Your email" required /><textarea className={field} rows={4} placeholder="Your message" required />
      <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: .97 }} className="w-full rounded-xl bg-[#2563EB] py-3 font-semibold text-white">Send message</motion.button>
      <AnimatePresence>{sent && <motion.p initial={{ opacity: 0, scale: .8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="flex items-center justify-center gap-2 text-sm text-green-600"><FaCheck />Message sent. Thank you!</motion.p>}</AnimatePresence>
    </form></Reveal></div></Section>
}

const Footer = () => <footer className="px-5 pb-10">
  <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.2 }} className="mx-auto mb-8 h-px max-w-6xl bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
  <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 text-sm text-[#475569] md:flex-row">
    <div><p className="font-semibold text-[#0F172A]">Sanjay Kumar S</p><p>Full Stack Developer</p></div>
    <div className="flex flex-wrap justify-center gap-4">{['About','Projects','Achievements','Contact'].map(n => <a key={n} href={`#${id(n)}`} className="hover:text-[#2563EB]">{n}</a>)}</div>
    <div className="flex gap-4 text-xl text-[#0F172A]"><a href={LINKS.github} aria-label="GitHub"><FaGithub /></a><a href={LINKS.linkedin} aria-label="LinkedIn"><FaLinkedin /></a></div>
  </div><p className="mt-6 text-center text-xs text-[#475569]">© {new Date().getFullYear()} Sanjay Kumar S. All rights reserved.</p></footer>

export default function App() {
  const [splash, setSplash] = useState(true)
  return <>
    <AnimatePresence>{splash && <Splash onDone={() => setSplash(false)} />}</AnimatePresence>
    <Background /><Navbar />
    <main><Hero /><About /><Skills /><Profiles /><Projects />
      <Section name="Achievements"><Timeline icon={<FaTrophy />} items={achievements} /></Section>
      <Section name="Education"><Timeline icon={<span>🎓</span>} items={education} /></Section>
      <Contact /></main><Footer />
  </>
}
