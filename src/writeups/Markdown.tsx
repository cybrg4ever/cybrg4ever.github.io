import { Fragment } from 'react'

export function headingId(s:string){return s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}
function inline(s:string){
  const pieces=s.split(/(\x60[^\x60]+\x60|\[[^\]]+\]\(https:\/\/[^\s)]+\))/g);
  return pieces.map((p,i)=>{
    if(p.startsWith('\x60')&&p.endsWith('\x60'))return <code key={i}>{p.slice(1,-1)}</code>;
    const link=p.match(/^\[([^\]]+)\]\((https:\/\/[^\s)]+)\)$/);
    if(link){try{const url=new URL(link[2]);if(url.protocol==='https:'&&!url.username&&!url.password)return <a key={i} href={url.href} rel="noreferrer">{link[1]}</a>}catch{/* render as text */}}
    return <Fragment key={i}>{p}</Fragment>
  })
}
export default function Markdown({source}:{source:string}){
  const blocks=source.trim().split(/\r?\n/); const out:React.ReactNode[]=[];
  for(let i=0;i<blocks.length;i++){
    const line=blocks[i]; if(!line.trim())continue;
    if(line.startsWith('\x60\x60\x60')){
      const lang=line.slice(3).trim();const body:string[]=[];
      while(i+1<blocks.length&&!blocks[i+1].startsWith('\x60\x60\x60'))body.push(blocks[++i]);
      if(i+1<blocks.length)i++;
      out.push(<div className="writeup-code" key={i}><span>{lang||'text'}</span><pre><code>{body.join('\n')}</code></pre></div>);continue
    }
    if(line.startsWith('# '))continue;
    if(line.startsWith('## ')){const h=line.slice(3);out.push(<h2 id={headingId(h)} key={i}>{h}</h2>);continue}
    if(line.startsWith('### ')){const h=line.slice(4);out.push(<h3 id={headingId(h)} key={i}>{h}</h3>);continue}
    if(line.startsWith('> ')){out.push(<blockquote key={i} className="border-l-2 pl-4 italic">{inline(line.slice(2))}</blockquote>);continue}
    if(line.startsWith('|')&&blocks[i+1]?.match(/^\|[\s:|\-]+\|$/)){
      const cells=(s:string)=>s.replace(/^\||\|$/g,'').split('|').map(x=>x.trim())
      const head=cells(line);const rows:string[][]=[];i++;
      while(i+1<blocks.length&&blocks[i+1].startsWith('|'))rows.push(cells(blocks[++i]))
      out.push(<div key={i} className="overflow-x-auto mb-5"><table className="w-full text-sm border-collapse"><thead><tr>{head.map((x,j)=><th className="border border-zinc-600 p-2 text-left" key={j}>{inline(x)}</th>)}</tr></thead><tbody>{rows.map((r,j)=><tr key={j}>{r.map((x,k)=><td className="border border-zinc-600 p-2" key={k}>{inline(x)}</td>)}</tr>)}</tbody></table></div>);continue
    }
    if(line.startsWith('- ')){const items=[line.slice(2)];while(i+1<blocks.length&&blocks[i+1].startsWith('- '))items.push(blocks[++i].slice(2));out.push(<ul key={i}>{items.map((x,j)=><li key={j}>{inline(x)}</li>)}</ul>);continue}
    out.push(<p key={i}>{inline(line)}</p>)
  }
  return <>{out}</>
}
