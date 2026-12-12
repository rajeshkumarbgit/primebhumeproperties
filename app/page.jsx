'use client'
import {useRef,useState} from 'react'
import {MapPin,Building2,Wallet,Search,ArrowUpRight,ChevronLeft,ChevronRight,Heart,X,MessageCircle,Phone,Menu} from 'lucide-react'
import listings from './listings'

const base=process.env.NEXT_PUBLIC_BASE_PATH || ''
const number=process.env.NEXT_PUBLIC_WHATSAPP
const fields=[
 [MapPin,'Location','All locations',...listings.map(p=>p.location)],
 [Building2,'Property type','All types','Villa','Apartment'],
 [Wallet,'Budget','Any budget','Under ₹1 Cr','₹1–2 Cr','Above ₹2 Cr']
]
export default function Home(){
 const rail=useRef(),dialog=useRef()
 const [slide,setSlide]=useState(0),[filters,setFilters]=useState([0,0,0]),[saved,setSaved]=useState([]),[only,setOnly]=useState(false),[detail,setDetail]=useState(null),[project,setProject]=useState('General enquiry'),[status,setStatus]=useState(''),[menu,setMenu]=useState(false)
 const [l,t,b]=filters
 const visible=listings.filter(p=>(!only||saved.includes(p))&&(!l||p.location===fields[0][l+2])&&(!t||p.type===fields[1][t+2])&&(!b||[true,p.min<100,p.min>=100&&p.min<=200,p.min>200][b]))
 function go(i){rail.current.scrollTo({left:((i+3)%3)*rail.current.clientWidth,behavior:'smooth'})}
 async function send(e){
 e.preventDefault()
 const form=e.currentTarget
 setStatus('Saving…')
 try{
 const res=await fetch(base ? base+'/enquiry.php' : '/api/enquiry',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(form)))})
 if(res.status!==201)throw Error()
 form.reset();setProject('General enquiry');setStatus('Thank you. Your enquiry has been recorded.')
 }catch{setStatus('Could not save your enquiry. Please try again.')}
 }
 return <main id="home">
 <header><div className="wrap row">
 <a className="brand" href="#home"><svg width="47" height="48" viewBox="0 0 48 48" fill="none" stroke="#b68a46" strokeWidth="2.6"><path d="M3 40V18L19 5l16 13v22H24V24L35 14l10 9v17H3M12 40V22l7-6v24"/></svg><span>Prime Bhume<small>PROPERTIES</small></span></a>
 <nav className={menu?'open':''} onClick={()=>setMenu(false)}><a href="#home">Home</a><a href="#properties">Properties</a><a href="#about">About us</a><a href="#contact">Contact us</a></nav>
 <a className="btn" href="#contact">Enquire now <ArrowUpRight/></a>
 <button className="toggle" aria-label="Toggle menu" onClick={()=>setMenu(!menu)}><Menu/></button>
 </div></header>
 <section className="hero">
 <div className="rail" ref={rail} onScroll={e=>setSlide(Math.round(e.target.scrollLeft/e.target.clientWidth))}>{[0,3,6].map(i=><img key={i} src={base+'/'+i+'.jpg'} alt="Illustrative residential property"/>)}</div>
 <div className="wrap copy">
 <strong>PRIME BHUME PROPERTIES</strong>
 <h1>Find your home in<br/><i>Coimbatore.</i></h1>
 <p>Explore villas and apartments in and around Coimbatore.</p>
 <div className="row controls"><div>{[0,1,2].map(i=><button key={i} aria-label={'Slide '+(i+1)} onClick={()=>go(i)} className={slide===i?'active':''}/>)}</div>
 <div><button aria-label="Previous" onClick={()=>go(slide-1)}><ChevronLeft/></button><button aria-label="Next" onClick={()=>go(slide+1)}><ChevronRight/></button></div></div></div>
 </section>
 <div className="wrap row filters">{fields.map(([Icon,label,...opts],i)=><label key={label}><Icon/><span>{label}<select value={filters[i]} onChange={e=>setFilters(filters.map((x,j)=>j===i?+e.target.value:x))}>{opts.map((o,j)=><option key={o} value={j}>{o}</option>)}</select></span></label>)}<a href="#properties" className="btn"><Search/>Search</a></div>
 <section id="properties" className="wrap">
 <div className="row"><h2>{only?'Saved properties':filters.some(Boolean)?visible.length+' matching properties':'Featured properties'}</h2>
 <button className="saved" onClick={()=>setOnly(!only)}><Heart fill={only?'currentColor':'none'}/> {only?'View all':'Saved ('+saved.length+')'}</button></div>
 {(only||filters.some(Boolean))&&<button onClick={()=>{setFilters([0,0,0]);setOnly(false)}}>Show all properties</button>}
 {!visible.length&&<p>No properties here yet. Try another filter or save a home with the heart.</p>}
 <div className="grid">{visible.map(p=><article key={p.name}>
 <button className="card" onClick={()=>{setDetail(p);dialog.current.showModal()}}><img src={base+p.img} alt="Illustrative stock photo"/><b>{p.type}</b><div><h3>{p.name}</h3><span><MapPin/>{p.location}</span><div className="row"><em>{p.price}</em>{p.bhk} BHK <ArrowUpRight/></div></div></button>
 <button className="heart" aria-label={'Save '+p.name} aria-pressed={saved.includes(p)} onClick={()=>setSaved(saved.includes(p)?saved.filter(x=>x!==p):[...saved,p])}><Heart fill={saved.includes(p)?'currentColor':'none'}/></button>
 </article>)}</div>
 <p className="note">Photos are illustrative. Budget filters use starting prices. Confirm current rates and availability with the developer.</p>
 </section>
 <footer><div className="wrap" id="contact"><section id="about"><strong>ABOUT US</strong><h2>Prime Bhume Properties</h2><p>We manage properties in and around Coimbatore. Tell us your preferred neighbourhood, budget and home type so we can help you narrow your search.</p>
 {number&&<><a className="btn" href={'https://wa.me/'+number+'?text='+encodeURIComponent('Hello Prime Bhume, I am interested in '+project)}><MessageCircle/>WhatsApp us</a> <a href={'tel:+'+number}>+{number}</a></>}
 </section>
 <form onSubmit={send} onChange={()=>setStatus('')}><h2>Contact us</h2><input required name="name" placeholder="Your name" aria-label="Your name" maxLength={100}/><input required type="tel" name="phone" placeholder="10-digit mobile number" aria-label="Indian mobile number" pattern="([+]91)?[6-9][0-9]{9}"/><select name="project" aria-label="Property" value={project} onChange={e=>setProject(e.target.value)}>{['General enquiry',...listings.map(p=>p.name)].map(n=><option key={n}>{n}</option>)}</select><textarea name="message" aria-label="Message" placeholder="What are you looking for?" maxLength={1000}/><button className="btn" disabled={status==='Saving…'}>Send enquiry <ArrowUpRight/></button><p role="status">{status}</p></form></div></footer>
 <dialog ref={dialog} aria-label="Property details">{detail&&<>
 <button className="heart" aria-label="Close" onClick={()=>dialog.current.close()}><X/></button><img src={base+detail.img} alt="Illustrative stock photo"/><section><small>Illustrative photo · {detail.status}</small><h2>{detail.name}</h2>
 <p>{detail.location} · {detail.bhk} BHK {detail.type}</p><em>{detail.price}</em><p>{detail.size}</p>
 <p>Developer · {detail.developer}</p><a href={'tel:'+detail.phone}><Phone/> {detail.phone}</a> · <a href={detail.url} target="_blank" rel="noreferrer">Source & project photos ↗</a>
 <p><a className="btn" href="#contact" onClick={()=>{setProject(detail.name);setStatus('');dialog.current.close()}}>Enquire with Prime Bhume <ArrowUpRight/></a></p></section></>}</dialog>
 </main>
}
