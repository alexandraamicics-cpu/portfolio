import {useRef,useState} from 'react'
import {Pause,Play} from 'lucide-react'
const icons=import.meta.glob('./degree/*.svg',{eager:true,query:'?url',import:'default'}) as Record<string,string>
const logos=Object.entries(icons).sort(([a],[b])=>a.localeCompare(b)).map(([path,url])=>({name:path.split('/').pop()!.replace(/(-Light)?\.svg$/,''),url}))
const skills={
 'Build':'React|Next.js|JavaScript|TypeScript|HTML|CSS|PHP|Tailwind CSS|Flutter|Android development|Firebase|React Native|Java|C++|Node.js|Express|FastAPI|Spring Boot',
 'Data & reporting':'Python|R|SQL|PostgreSQL|MySQL|MariaDB|Supabase|Power BI|Power Query|Excel|Google Sheets|KNIME|Looker Studio|BigQuery|Databricks',
 'Tools & design':'Playwright CLI|GitHub CLI|Visual Studio Code|Git|XAMPP|Figma|Canva|Postman|Jira|Android Studio|GitHub',
 'Deployment':'Vercel|Railway|GitHub Pages|Netlify|GitHub Actions|Render|Azure',
 'AI & automation':'Claude Code|Codex|ChatGPT|Claude|Excel macros|Bash|PowerShell',
 'Analysis & testing':'Requirements gathering|Process analysis|Technical documentation|Agile & Scrum|System testing|User acceptance testing'
}
const history=[
 ['May 2024 – Jan 2026','Mia Bella PH · Shopee','Online Sales and Marketing Manager','I tracked sales, inventory and expenses for daily reporting. I also managed listings and pricing, answered customer questions and coordinated orders, deliveries and returns.'],
 ['2026 – Present','AWS UST','General Member',''],
 ['2024 – 2025','Red Cross Youth Council','Finance Committee Member','I kept financial records and organized supporting documents for events and initiatives.'],
 ['2022 – 2023','Information Systems Society','Academic and Documentation Committee Member','I prepared review materials, tracked attendance and helped document events.']
]
export default function Profile(){
 const [paused,pause]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches)
 const [angle,turn]=useState(0)
 const drag=useRef<number|null>(null)
 return <>
 <section id="experience"><h2>Work &amp; <i>organizations</i></h2>
 {history.map(([date,org,role,description],i)=><div className="job" key={org}><div><small>{i?'Organization':'Work'}</small><div>{date}</div></div><div><h3>{role}</h3><strong>{org}</strong>{description&&<p>{description}</p>}</div></div>)}</section>
 <section id="skills"><h2>My <i>skills</i> ✧</h2>
 <p className="degreeNote">Tools from my Information Systems studies at UST, with a focus on Business Analytics.</p><div className="dome" aria-hidden="true" onPointerDown={e=>{drag.current=e.clientX;e.currentTarget.setPointerCapture(e.pointerId)}} onLostPointerCapture={()=>drag.current=null} onPointerMove={e=>{if(drag.current!==null){const dx=e.clientX-drag.current;drag.current=e.clientX;turn(a=>a+dx*.3)}}}>
 <div className="axis" style={{transform:'rotateY('+angle+'deg)'}}><div className="wheel" style={{animationPlayState:paused?'paused':'running'}}>
 {Array.from({length:100},(_,i)=>{
 const row=i%5-2,col=Math.floor(i/5),icon=logos[(col+row*7+20)%logos.length]
 return <img key={i} draggable={false} alt="" data-tool={icon.name.slice(3)} src={icon.url} style={{transform:`rotateY(${col*18+row*2}deg) rotateX(${-row*15}deg) translateZ(3.45em)`}}/>
 })}</div></div></div>
 <button className="motion" onClick={()=>pause(!paused)}>{paused?<Play size={15}/>:<Pause size={15}/>}{paused?'Play':'Pause'} rotation</button>
 <div className="groups">{Object.entries(skills).map(([title,list])=><div key={title}><h3>{title}</h3><div className="tags">{list.split('|').map(s=><span key={s}>{s}</span>)}</div></div>)}</div>
 </section></>
}