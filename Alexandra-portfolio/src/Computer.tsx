import { useState } from 'react'
export default function Computer(){
 const [happy,set]=useState(false)
 return <button className="computer" aria-label="Pet the pixel cat" aria-pressed={happy} onClick={()=>set(!happy)}>
 <svg viewBox="0 0 510 390" aria-hidden="true">
 <defs><pattern id="grid" width="5" height="5" patternUnits="userSpaceOnUse"><path stroke="#ffffff18" d="M0 1H5"/></pattern>
 <linearGradient id="case" x2="0.3" y2="1"><stop stopColor="#fff2ee"/><stop offset="1" stopColor="#ffacc6"/></linearGradient></defs>
 <ellipse fill="#c2568e33" cx="252" cy="346" rx="211" ry="20"/>
 <g stroke="#532e49" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
 <path d="M318 269Q477 238 455 284T418 324" fill="none"/>
 <g transform="rotate(-5 250 192)">
 <rect x="135" y="242" width="233" height="58" rx="12" fill="#dc709e"/>
 <rect x="96" y="44" width="289" height="232" rx="28" fill="#ee85a9"/>
 <path stroke="#9c456f" d="M360 189v46m8-50v46m8-50v46"/>
 <rect x="90" y="44" width="256" height="232" rx="26" fill="url(#case)"/>
 <path d="M99 103V73q0-21 22-21h190" fill="none" stroke="#fff"/>
 <rect x="109" y="64" width="217" height="161" rx="24" fill="#cb6c93"/>
 <rect x="117" y="73" width="208" height="151" rx="22" fill="#41283f"/>
 <rect x="119" y="76" width="204" height="146" rx="21" fill="url(#grid)" stroke="none"/>
 <g fill="#fff7e6" stroke="none">
 <path d="M163 209v-25h7v-60h8v7h8v7h8v7h15v-6h28v6h13v-7h8v-7h8v-7h8v60h7v25z"/>
 <path fill="#ffa2bd" d="M177 141v18h16zm90 0v18h-16zM180 188h15v7h-15zm69 0h15v7h-15z"/>
 <path fill="#41283f" d={happy?'M188 183v-8h7v-7h8v7h7v8h-7v-7h-8v7zm46 0v-8h7v-7h8v7h7v8h-7v-7h-8v7z':'M193 169h10v15h-10zm48 0h10v15h-10z'}/>
 <path fill="#41283f" d="M210 187h8v-6h8v6h8v6h-9v-5h-6v5h-9z"/>
 <path fill="#ff91b4" transform={happy?'translate(-111 -52) scale(1.5)':''} d="M207 99h6v-5h6v5h6v-5h6v5h6v9h-6v6h-6v6h-6v-6h-6v-6h-6z"/>
 </g>
 <path stroke="#ffe5a9" d="M148 105v14m-7-7h14m135 19v12m-6-6h12M144 171v6m-3-3h6"/>
 <circle cx="121" cy="249" r="7" fill="#fff099"/><path d="M234 247h78" strokeWidth="8"/>
 </g>
 <path d="M88 298h229l31 46v11H47v-11z" fill="#e682aa"/>
 <path d="M88 298h229l31 46H47z" fill="#ffe0e5"/>
 <path stroke="#a95b80" strokeWidth="6" strokeDasharray="10 9" strokeLinecap="butt" d="M92 309h221m-231 11h241M73 332h50m144 0h60"/>
 <path d="M138 332h113"/>
 <path fill="url(#case)" d="M375 345q0-33 30-33t30 33q-27 13-60 0z"/><path d="M405 313v10"/>
 {[[64,93,1],[418,190,.85],[40,246,.65],[392,48,.6],[451,145,.42]].map(([x,y,s])=><path key={x} transform={`translate(${x} ${y}) scale(${s})`} fill="#ffdf85" d="M0-28Q3-3 21 0Q3 4 0 28Q-3 4-21 0Q-3-3 0-28Z"/>)}
 </g></svg><span>pet me! ↝</span></button>
}