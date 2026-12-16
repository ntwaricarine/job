"use client";

import { useMemo, useState } from "react";
import { Search, Menu, X, ArrowUpRight, PlayCircle, Clock3, Eye, ChevronRight, Facebook, Instagram, Youtube } from "lucide-react";

type Story = { id:number; category:string; title:string; summary:string; time:string; image:string; views:string; featured?:boolean };

const categories = ["Byose","Amakuru","Politiki","Ubukungu","Imikino","Imyidagaduro","Ikoranabuhanga","Ubuzima","Hanze"];
const stories: Story[] = [
 {id:1,category:"Amakuru",title:"U Rwanda rukomeje kwihutisha gahunda z'iterambere n'ibikorwa remezo",summary:"Incamake y'ibikorwa n'imishinga igamije guteza imbere imibereho y'abaturage.",time:"Hashize iminota 18",image:"https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1200&q=85",views:"2.4K",featured:true},
 {id:2,category:"Ubukungu",title:"Abikorera baganiriye ku mahirwe mashya yo guteza imbere ubucuruzi",summary:"Ibiganiro byibanze ku guhanga imirimo no kongera ishoramari.",time:"Hashize isaha 1",image:"https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=85",views:"1.8K"},
 {id:3,category:"Imikino",title:"Imikino: amakipe aritegura imikino ikomeye ya shampiyona",summary:"Abafana bategereje imikino izakurikiraho mu mpera z'icyumweru.",time:"Hashize amasaha 2",image:"https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=900&q=85",views:"980"},
 {id:4,category:"Ikoranabuhanga",title:"Ikoranabuhanga rikomeje guhindura uburyo abantu bakoramo ubucuruzi",summary:"Abahanga bagaragaza uruhare rw'ikoranabuhanga mu iterambere.",time:"Hashize amasaha 3",image:"https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=85",views:"760"},
 {id:5,category:"Imyidagaduro",title:"Abahanzi nyarwanda bakomeje kuzana udushya mu muziki",summary:"Indirimbo nshya n'ibitaramo biri mu byitezwe n'abakunzi b'umuziki.",time:"Hashize amasaha 4",image:"https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=900&q=85",views:"1.2K"},
 {id:6,category:"Hanze",title:"Ibihugu byo mu karere byaganiriye ku bufatanye mu iterambere",summary:"Ibiganiro byibanze ku bucuruzi, umutekano n'imikoranire.",time:"Hashize amasaha 5",image:"https://images.unsplash.com/photo-1529108541514-1c6d3f6a8b7a?auto=format&fit=crop&w=900&q=85",views:"640"},
 {id:7,category:"Ubuzima",title:"Inama z'ingenzi zo kwita ku buzima no kubaho neza buri munsi",summary:"Abaturage baributswa akamaro ko kwirinda no kwisuzumisha.",time:"Hashize amasaha 6",image:"https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=900&q=85",views:"530"}
];

export default function Home() {
 const [active,setActive] = useState("Byose");
 const [query,setQuery] = useState("");
 const [searchOpen,setSearchOpen] = useState(false);
 const [menuOpen,setMenuOpen] = useState(false);
 const [selected,setSelected] = useState<Story|null>(null);
 const filtered = useMemo(()=>stories.filter(s=>(active==="Byose"||s.category===active) && (s.title.toLowerCase().includes(query.toLowerCase())||s.summary.toLowerCase().includes(query.toLowerCase()))),[active,query]);
 const lead = stories[0];
 return <main>
  <div className="topline"><div className="wrap topinner"><span>Amakuru agezweho • U Rwanda n'Isi</span><span className="date">Ku wa 16 Ukuboza 2026</span></div></div>
  <header className="header wrap">
   <button className="iconbtn mobilemenu" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Fungura menu">{menuOpen?<X/>:<Menu/>}</button>
   <a className="brand" href="#"><span className="brandmark">I</span><span>IGIHE<small>AMAKURU • U RWANDA • ISI</small></span></a>
   <div className="header-right"><span className="header-tag">Amakuru ku gihe</span><button className="iconbtn" onClick={()=>setSearchOpen(!searchOpen)} aria-label="Shakisha"><Search/></button></div>
  </header>
  {searchOpen&&<div className="searchbar wrap"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Shakisha inkuru..." autoFocus/><button onClick={()=>{setQuery("");setSearchOpen(false)}}>Funga</button></div>}
  <nav className={`nav ${menuOpen?"navopen":""}`}><div className="wrap navinner">{categories.map(c=><button key={c} className={active===c?"navactive":""} onClick={()=>{setActive(c);setMenuOpen(false)}}>{c}</button>)}</div></nav>
  <div className="breaking"><div className="wrap breakinginner"><b>AMAKURU AGEZWEHO</b><span>Uru rubuga rugenewe gutangaza amakuru n'ibitekerezo byizewe.</span><ArrowUpRight size={16}/></div></div>
  <section className="wrap hero-section">
   <div className="section-heading"><div><span className="eyebrow">IBIGEZEHO</span><h1>Amakuru y'ingenzi</h1></div><span className="updated"><span className="live-dot"/> Bigezweho</span></div>
   <div className="hero-grid">
    <button className="lead-story" onClick={()=>setSelected(lead)}><img src={lead.image} alt="Ifoto y'inkuru nyamukuru"/><span className="image-shade"/><span className="lead-content"><span className="pill">{lead.category}</span><strong>{lead.title}</strong><span className="lead-summary">{lead.summary}</span><span className="story-meta"><Clock3 size={14}/>{lead.time}<span>•</span><Eye size={14}/>{lead.views}</span></span></button>
    <div className="side-feature"><div className="side-title">INKURU ZIKUNZWE</div>{stories.slice(1,4).map((s,i)=><button className="side-story" key={s.id} onClick={()=>setSelected(s)}><span className="side-number">0{i+1}</span><span><small>{s.category}</small><b>{s.title}</b><em>{s.time}</em></span></button>)}</div>
   </div>
  </section>
  <section className="wrap latest-section">
   <div className="section-heading"><div><span className="eyebrow">NTUZACIKWE</span><h2>{active==="Byose"?"Inkuru ziheruka":active}</h2></div><div className="filter-search"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Shakisha inkuru"/></div></div>
   <div className="content-grid"><div className="news-grid">{filtered.map(s=><button className="news-card" key={s.id} onClick={()=>setSelected(s)}><div className="card-image"><img src={s.image} alt=""/><span className="pill">{s.category}</span></div><div className="card-copy"><h3>{s.title}</h3><p>{s.summary}</p><div className="story-meta"><Clock3 size={13}/>{s.time}<span>•</span><Eye size={13}/>{s.views}</div></div></button>)}{filtered.length===0&&<div className="empty">Nta nkuru ibonetse. Gerageza irindi jambo.</div>}</div>
    <aside className="sidebar"><div className="side-title">KURI IGIHE</div><div className="newsletter"><span className="eyebrow">KURIHA AMAKURU</span><h3>Menya amakuru mashya</h3><p>Garuka hano buri munsi ukurikire inkuru z'ingenzi.</p><button onClick={()=>setSearchOpen(true)}>Shakisha inkuru <ArrowUpRight size={15}/></button></div><div className="side-title popular-title">IBINDI BYO GUSOMA</div>{stories.slice(4,7).map(s=><button className="mini-story" key={s.id} onClick={()=>setSelected(s)}><img src={s.image} alt=""/><span><small>{s.category}</small><b>{s.title}</b></span></button>)}</aside>
   </div>
  </section>
  <footer><div className="wrap footer-main"><a className="brand footer-brand" href="#"><span className="brandmark">I</span><span>IGIHE<small>AMAKURU • U RWANDA • ISI</small></span></a><p>Amakuru, inkuru n'isesengura ku Rwanda no ku Isi.</p><div className="socials"><a href="#" aria-label="Facebook"><Facebook/></a><a href="#" aria-label="Instagram"><Instagram/></a><a href="#" aria-label="Youtube"><Youtube/></a></div></div><div className="wrap footer-bottom"><span>© 2026 IGIHE. Uburenganzira bwose burarinzwe.</span><span>Iyi ni demo y'urubuga. Inkuru zigaragara ni iz'icyitegererezo.</span></div></footer>
  {selected&&<div className="modal-backdrop" onClick={()=>setSelected(null)}><article className="article-modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setSelected(null)}><X/></button><img src={selected.image} alt=""/><div className="modal-copy"><span className="pill">{selected.category}</span><h2>{selected.title}</h2><div className="story-meta"><Clock3 size={14}/>{selected.time}<span>•</span><Eye size={14}/>{selected.views}</div><p>{selected.summary}</p><p>Iyi nkuru ni urugero rukoreshwa mu kwerekana uko inkuru izajya itangazwa kuri uru rubuga. Shyiraho amakuru yagenzuwe, ibisobanuro n'amafoto bifite uburenganzira bwo gukoreshwa mbere yo kuyitangaza.</p></div></article></div>}
 </main>;
}
