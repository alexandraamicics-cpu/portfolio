import Profile from './Profile'
import {useRef,useState} from 'react'
import {ArrowDown,ArrowUpRight,Github,Moon,Sun,X,ChartNoAxesCombined} from 'lucide-react'
import Computer from './Computer'
import Typewriter from './components/TypewriterCarousel'
import {useDarkMode} from './contexts/DarkModeContext'
import shoe from './soles.png'
import emergency from './damayan.png'

const github='https://github.com/alexandraamicics-cpu'
const roles=['Software development','Data analytics','Business intelligence']
const projects=[
 {name:'PESLC',category:'Decision support',summary:'Helps collections teams decide which business accounts to follow up with first.',detail:'The system turns invoices and collection records into a priority list. It weighs how recently and how often customers transact, the value of those transactions and their settlement history. A separate model estimates future transactions.',stack:['Next.js','FastAPI','Supabase','CatBoost','Power BI'],url:github+'/peslc-ami-dev'},
 {name:'1800Soles',category:'Inventory management',summary:'Tracks individual pairs of shoes from stock intake to final sale.',detail:'Staff can look up a shoe by SKU and size, check which pairs are available and record sales. Managers can review sales trends and control staff access from the same system.',stack:['JavaScript','Express','TiDB'],url:'https://soles-stock-management-5a2ro285e-alexandraamicics-cpu.vercel.app/',repo:github+'/SE2_StockManagementSystem/tree/vercel-1800soles',image:shoe},
 {name:'DAMAYAN',category:'Emergency response',summary:'Connects citizen incident reports with dispatchers and evacuation centers in the Philippines.',detail:'Citizens can report incidents while dispatchers coordinate the response. Site managers track center capacity and relief supplies. Each role, including the administrator, has its own workspace.',stack:['Next.js','NestJS','Supabase','PostGIS'],url:'https://damayan-a6znsjew2-alexandraamicics-cpu.vercel.app/login',image:emergency}
]
export default function App(){
 const {isDarkMode,toggleDarkMode}=useDarkMode()
 const modal=useRef<HTMLDialogElement>(null)
 const [index,select]=useState(0)
 const p=projects[index]
 return <>
 <header><nav><a href="#home" className="brand">ami<span>✦</span></a><a href="#projects">Projects</a><a href="#about">About</a><a href="#experience">Experience</a><a href="#skills">Skills</a><a href={github} aria-label="GitHub"><Github size={21}/></a><button aria-label="Toggle dark mode" onClick={toggleDarkMode}>{isDarkMode?<Sun/>:<Moon/>}</button></nav></header>
 <main id="home">
 <section className="hero"><div><div className="hello">Hello, I’m</div><h1>Alexandra <i>Ami</i></h1>
 <div className="typing"><b>✦</b> <Typewriter roles={roles} typingSpeed={70}/></div>
 <p>My work spans software development and data analytics. I build web apps to track inventory and dashboards that help teams prioritize client follow-ups.</p>
 <a className="cta" href="#projects">Explore projects <ArrowDown size={18}/></a></div>
 <Computer/></section>
 <section id="projects"><h2>Selected <i>projects</i> <b>✧</b></h2>
 <div className="cards">{projects.map((item,i)=><button className="card" key={item.name} onClick={()=>{select(i);modal.current?.showModal()}}>
 <div className={'cover c'+i}><small>0{i+1}</small>{item.image?<img src={item.image} alt=""/>:<><ChartNoAxesCombined size={48}/>PESLC</>}</div>
 <div className="info"><small>{item.category}</small><h3>{item.name}<ArrowUpRight/></h3><p>{item.summary}</p></div></button>)}</div>
 </section>
 <section id="about"><div><h2>About <i>me</i></h2>
 <p>I’m studying <strong>BS in Information Systems</strong> at the <strong>University of Santo Tomas</strong> in Manila, majoring in <strong>Business Analytics</strong>.</p>
 <p>I like starting with a question someone needs answered. Which account needs attention today? How many places are left at an evacuation center? I design apps and dashboards that make those answers easy to find.</p>
 <a className="email" href="mailto:amialexandra1@gmail.com">amialexandra1@gmail.com <ArrowUpRight size={17}/></a>
 </div><div className="stack"><h3>My tech stack</h3>
 {Object.entries({'Software development':['JavaScript','TypeScript','React','Next.js','Node.js','FastAPI'],'Data analytics & BI':['Python','R','Power BI','Looker Studio','Excel','KNIME'],'Databases & warehousing':['SQL','MySQL','PostgreSQL','Supabase','BigQuery']}).map(([title,tools])=><div key={title}><small>{title}</small><div className="tags">{tools.map(tool=><span key={tool}>{tool}</span>)}</div></div>)}
 <a href={github}>Find me on GitHub ↗</a></div></section><Profile/><footer>Alexandra Ami ✦ <a href="https://github.com/cupidbity/portfolio-template">Template by cupidbity</a><a href="#home">Back to top ↑</a></footer>
 </main>
 <dialog aria-label={p.name} ref={modal} onClick={e=>{if(e.target===modal.current)modal.current.close()}}><article>
 <button className="close" aria-label="Close" onClick={()=>modal.current?.close()}><X/></button>
 <small>{p.category}</small><h2>{p.name}</h2><p>{p.detail}</p>
 <div className="tags">{p.stack.map(t=><span key={t}>{t}</span>)}</div>
 <p>{index?'Protected preview · Vercel sign-in required':'Private GitHub repository · Access required'}</p>
 <a className="cta" href={p.url} target="_blank" rel="noreferrer">Open {index?'preview':'GitHub repository'} <ArrowUpRight size={17}/></a> {p.repo&&<a href={p.repo}>GitHub ↗</a>}</article></dialog></>
}