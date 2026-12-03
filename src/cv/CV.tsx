import {useState} from 'react'
import data from './data.json'
import {Download} from 'lucide-react'
export default function CV(){
 const [lang,setLang]=useState<keyof typeof data.languages>('en')
 const cv=data.languages[lang]
 return <div className="mb-10"><div className="flex flex-wrap gap-3 mb-6" role="group" aria-label="CV language">{(Object.keys(data.languages) as (keyof typeof data.languages)[]).map(key=><button key={key} type="button" aria-pressed={lang===key} onClick={()=>setLang(key)} className={'rounded-lg border px-4 py-2 '+(lang===key?'border-green-400 bg-green-400/10 text-green-300':'border-zinc-700 text-zinc-300')}>{data.languages[key].label}</button>)}</div><div lang={lang} className="project"><h3>{cv.headline}</h3><a className="inline-flex items-center gap-2 self-start rounded-lg border border-green-400/50 px-4 py-3" href={'/cv/CYBRG_CV_'+lang.toUpperCase()+'.pdf'} download><Download size={18}/>{cv.download}</a>{cv.sections.map(([heading,items])=><div key={String(heading)}><h3 className="mb-3">{heading}</h3>{(items as string[]).map(item=><p className="mb-2" key={item}>{item}</p>)}</div>)}<div><h3 className="mb-3">{cv.certTitle}</h3>{data.certs.map(cert=><p key={cert}>{cert}</p>)}</div></div></div>
}
