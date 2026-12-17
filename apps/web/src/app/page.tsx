'use client'
import {useState,useEffect,useRef} from 'react'
import d from '../../content/pt-BR.json'
const media='/play-car-taubate/media/'
function Arrow({angle=0}:{angle?:number}){
 return <svg aria-hidden width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><g transform={`rotate(${angle} 12 12)`}><path d="M2 12h19M13 4l8 8-8 8"/></g></svg>
}
function Brand(){return <a className="flex items-center gap-2 font-display text-lg font-bold uppercase tracking-[-.07em] md:text-2xl" href="#inicio" aria-label="Play Car, início">
<svg aria-hidden width="43" height="32" viewBox="0 0 45 32" fill="#dc2626"><path d="M0 30 10 2h5L5 30zm9 0L19 2h6L15 30zM29 2l16 14-26 14z"/></svg>Play Car</a>}
function Whats(){return <a className="action" href={d.chat}>Falar no WhatsApp <Arrow angle={-45}/></a>}
export default function Home(){
 const [index,change]=useState(0),[light,switchLight]=useState(true),[open,menu]=useState(false)
 const canvas=useRef<HTMLCanvasElement>(null)
 useEffect(()=>{
  const layer=canvas.current!
  const draw=(window as Window & {playIgnition?:(c:HTMLCanvasElement,t:number)=>void}).playIgnition
  if(!draw||matchMedia('(prefers-reduced-motion: reduce)').matches)return
  layer.width=Math.min(1600,layer.clientWidth);layer.height=Math.round(layer.width*layer.clientHeight/layer.clientWidth)
  let id=0;const start=performance.now()
  function frame(now:number){const t=(now-start)/1000;draw!(layer,t);if(t<1.65)id=requestAnimationFrame(frame)}
  id=requestAnimationFrame(frame);return()=>{cancelAnimationFrame(id);layer.getContext('2d')?.clearRect(0,0,layer.width,layer.height)}
 },[index,light])
 useEffect(()=>{const close=(e:KeyboardEvent)=>{if(e.key==='Escape')menu(false)};window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close)},[])
 const nav=[['atendimento','Serviços'],['oficina','A oficina'],['contato','Localização']]
 return <main>
 <section id="inicio" className="relative isolate flex min-h-[max(660px,100svh)] flex-col justify-between overflow-hidden bg-ink text-white">
 <img key={index} src={media+d.views[index][0]+'.webp'} alt="" fetchPriority="high" className="scene absolute inset-0 -z-30 h-full w-full object-cover object-center"/>
 <div className="absolute inset-0 -z-20 transition-colors duration-500" style={{backgroundColor:light?'#070e1d82':'#040914cf',backgroundImage:'linear-gradient(180deg,#030810bb,transparent 28%,#03081042 54%,#030810d9)'}}/>
 <canvas ref={canvas} aria-hidden className="pointer-events-none absolute inset-0 -z-10 h-full w-full"/>
 <header className="shell relative z-10 flex h-24 items-center justify-between border-b border-white/25">
 <Brand/><nav className="hidden items-center gap-10 text-sm lg:flex">{nav.map(([id,label])=><a key={id} className="hover:underline hover:underline-offset-8" href={'#'+id}>{label}</a>)}</nav>
 <a className="hidden items-center gap-3 rounded-full border border-white/60 px-5 py-3 text-sm transition hover:bg-white hover:text-ink lg:flex" href={d.maps}>Como chegar <Arrow angle={-45}/></a>
 <button aria-label="Menu" aria-expanded={open} className="round lg:hidden" onClick={()=>menu(!open)}>{open?'✕':<svg width="20" height="20" stroke="currentColor" aria-hidden><path d="M0 6h20M0 14h20"/></svg>}</button>
 {open&&<nav className="absolute inset-x-0 top-full bg-ink p-6 shadow-xl lg:hidden">{nav.map(([id,label])=><a key={id} className="flex justify-between border-b border-white/20 py-4" href={'#'+id} onClick={()=>menu(false)}>{label}<Arrow angle={45}/></a>)}</nav>}
 </header>
 <div className="flex flex-col items-center py-16 text-center">
 <p className="eyebrow text-[10px] sm:text-sm">Oficina mecânica <span className="text-white/80">/</span> {d.city}</p>
 <h1 className="word my-6 pr-[.055em] font-display text-[14.4vw] font-bold uppercase leading-[.92] tracking-[-.065em] sm:my-8 sm:text-[13.65vw]"><span className="inline-block -skew-x-[9deg]">Play Car</span></h1>
 <p className="mb-8 max-w-[85%] text-sm sm:text-lg">Manutenção e reparos no Jardim Julieta.</p>
 <Whats/></div>
 <div className="shell relative flex min-h-28 items-center justify-between border-t border-white/25">
 <div className="flex items-center gap-2"><button className="round" aria-label="Cena anterior" onClick={()=>change((index+2)%3)}><Arrow angle={180}/></button><button className="round" aria-label="Próxima cena" onClick={()=>change((index+1)%3)}><Arrow/></button>
 <span className="ml-2 text-xs md:ml-5" aria-live="polite">0{index+1} <span className="text-white/70">/ 03</span><span className="ml-5 hidden uppercase tracking-widest xl:inline">{d.views[index][1]}</span></span></div>
 <a className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-3 text-xs uppercase tracking-widest md:flex" href="#atendimento">Explorar <Arrow angle={90}/></a>
 <button aria-label="Luzes da oficina" aria-pressed={light} className="flex min-h-12 items-center gap-3 text-xs uppercase tracking-widest" onClick={()=>switchLight(!light)}>Luzes <span className={'rounded-full p-1 transition '+(light?'bg-accent':'bg-slate')}><span className={'block h-4 w-4 rounded-full bg-white transition '+(light?'ml-5':'mr-5')}/></span></button>
 </div></section>
 <section id="atendimento" className="shell grid gap-12 py-20 md:py-32 lg:grid-cols-2">
 <div><p className="eyebrow mb-7">Serviços</p><h2 className="title">O que seu<br/>carro precisa?</h2></div>
 <div>{d.steps.map(([title,text],i)=><details key={title} open={i===0} className="group border-t border-ink/30 last:border-b"><summary className="flex min-h-20 cursor-pointer list-none items-center gap-4 py-4 text-sm font-bold sm:text-lg"><span className="text-xs text-accent">0{i+1}</span>{title}<span className="ml-auto text-2xl font-normal transition group-open:rotate-45">+</span></summary><p className="pb-8 pl-8 text-sm leading-7 text-muted">{text}</p></details>)}</div></section>
 <section id="oficina" className="grid bg-steel text-white lg:grid-cols-2">
 <figure className="relative min-h-[360px]"><img loading="lazy" className="absolute inset-0 h-full w-full object-cover" src={media+'reparo.webp'} alt="Mecânico trabalhando no motor de um veículo"/><figcaption className="absolute bottom-4 left-5 bg-ink/80 px-3 py-2 text-[11px]">Fotos ilustrativas</figcaption></figure>
 <div className="px-[5vw] py-20 lg:py-28"><p className="eyebrow mb-7">A oficina</p><h2 className="title">Play Car<br/>Taubaté</h2><p className="my-7 max-w-lg leading-7">A Play Car é uma oficina de manutenção e reparação mecânica no Jardim Julieta. Antes de trazer o carro, fale com a equipe para combinar a visita.</p>
 <a className="inline-flex flex-wrap items-center gap-3 border-b border-white/50 pb-3 text-sm" href={d.maps}><b>4,9 / 5</b> · 350 avaliações no Google <Arrow angle={-45}/></a><p className="mt-3 text-xs text-line">Consulta em 17/12/2026</p></div>
 </section>
 <section id="contato" className="shell grid gap-12 py-20 md:py-28 lg:grid-cols-2"><div><p className="eyebrow mb-7">Localização</p><h2 className="title mb-8">Venha até<br/>a oficina</h2><Whats/></div>
 <div className="space-y-7 leading-7"><p><b>{d.address}</b><br/>{d.district} · Taubaté, SP<br/>CEP 12090-710</p><a className="inline-flex items-center gap-3 border-b border-accent pb-1 font-bold" href={d.maps}>Traçar rota <Arrow angle={-45}/></a><p>{d.hours}<br/><a className="text-xl font-bold" href="tel:+5512974029427">{d.phone}</a></p></div></section>
 <footer className="bg-ink text-white"><div className="shell flex flex-wrap items-center justify-between gap-5 py-9"><Brand/><small className="text-xs text-line">Prévia independente · Imagens ilustrativas</small><a className="round" href="#inicio" aria-label="Voltar ao topo"><Arrow angle={-90}/></a></div></footer>
 </main>
}
