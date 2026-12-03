import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, BookOpen, Search } from 'lucide-react'
import { articles } from './catalog'
import Markdown, {headingId} from './Markdown'

const categories=['All',...new Set(articles.map(a=>a.category))]
const readTime=(body:string)=>Math.max(1,Math.ceil(body.trim().split(/\s+/).length/200))
const getSlug=()=>window.location.hash.slice(1).split('/')[0]
export default function Writeups(){
  const [query,setQuery]=useState('')
  const [category,setCategory]=useState('All')
  const [slug,setSlug]=useState(getSlug)
  const article=articles.find(a=>a.slug===slug)
  useEffect(()=>{const change=()=>{setSlug(getSlug());window.scrollTo(0,0)};window.addEventListener('hashchange',change);return()=>window.removeEventListener('hashchange',change)},[])
  useEffect(()=>{document.title=article?article.title+' — CYBRG.SEC':'Write-ups — CYBRG.SEC'},[article])
  const filtered=articles.filter(a=>(category==='All'||a.category===category)&&[a.title,a.description,a.category,...a.tags].join(' ').toLowerCase().includes(query.toLowerCase().trim()))
  const headings=article?.body.split(/\r?\n/).filter(x=>x.startsWith('## ')).map(x=>x.slice(3))||[]
  const index=article?articles.indexOf(article):-1
  return <><header className="site-nav"><nav className="nav-inner" aria-label="Main"><a href="/" className="font-mono font-bold text-green-400">CYBRG<span className="text-white">.SEC</span></a><div className="nav-links"><a href="/">Home</a><a href="/#projects">Projects</a><a href="/#resume">CV</a><a href="/writeups/" aria-current="page" className="text-green-400">Write-ups</a></div></nav></header><main className="writeup-shell">
  {article?<><a className="writeup-back" href="/writeups/"><ArrowLeft size={16}/> All write-ups</a><div className="section-label mt-8">{article.category} / {readTime(article.body)} min read</div><h1>{article.title}</h1><p className="writeup-lead">{article.description}</p><div className="writeup-layout"><aside aria-label="Table of contents"><h2>Contents</h2>{headings.map(h=><button type="button" key={h} onClick={()=>document.getElementById(headingId(h))?.scrollIntoView({block:'start'})}>{h}</button>)}</aside><article className="writeup-prose"><Markdown source={article.body}/><div className="writeup-pagination">{index>0&&<a href={'#'+articles[index-1].slug}><ArrowLeft size={16}/> Previous article</a>}{index<articles.length-1&&<a href={'#'+articles[index+1].slug}>Next article <ArrowRight size={16}/></a>}</div></article></div></>:<><div className="section-label">Knowledge base / Project notes</div><h1>Technical write-ups<span className="text-green-400">.</span></h1><p className="writeup-lead">Notes on cybersecurity, systems and the projects behind this portfolio.</p><label className="writeup-search"><Search size={19} aria-hidden="true"/><input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search write-ups" aria-label="Search write-ups"/></label><div className="writeup-filters" aria-label="Categories">{categories.map(c=><button type="button" aria-pressed={c===category} key={c} onClick={()=>setCategory(c)}>{c}</button>)}</div><p className="text-sm text-zinc-400 mb-5" aria-live="polite">{filtered.length} {filtered.length===1?'article':'articles'}</p><div className="project-grid">{filtered.map(a=><article className="project" key={a.slug}><div className="flex justify-between gap-3"><span className="section-label">{a.category}</span><BookOpen size={21} className="text-green-400"/></div><h2 className="text-xl font-bold">{a.title}</h2><p className="text-zinc-400">{a.description}</p><div className="writeup-tags">{a.tags.map(t=><span key={t}>{t}</span>)}</div><span className="text-xs text-zinc-500">{readTime(a.body)} min read · Project note</span><a href={'#'+a.slug}>Read write-up <ArrowRight className="inline" size={16}/></a></article>)}</div>{!filtered.length&&<p className="text-zinc-400">No matching write-ups.</p>}</>}
  </main><footer className="portfolio-content"><a href="/">CYBRG.SEC / Home</a></footer></>
}
