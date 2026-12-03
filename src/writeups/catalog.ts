import mcrta from './articles/mcrta.md?raw'
import integrity from './articles/file-integrity.md?raw'
import backups from './articles/versioned-backups.md?raw'
import portfolio from './articles/secure-portfolio.md?raw'

const builtIn = [
  {slug:'mcrta', title:'MCRTA — Multi-Cloud Red Teaming Assessment', category:'Cloud Security', tags:['AWS','Azure','GCP','IAM'], description:'Cross-cloud assessment findings, identity risks and defensive lessons from MCRTA training.', body:mcrta},
  {slug:'secure-portfolio', title:'Securing a GitHub Pages portfolio', category:'DevSecOps', tags:['CI/CD','AppSec','STRIDE'], description:'Browser security controls, automated checks and deployment trust boundaries.', body:portfolio},
  {slug:'file-integrity', title:'File integrity monitoring with SHA-256', category:'Research', tags:['Python','SHA-256','Integrity'], description:'Comparing file contents against a trusted baseline.', body:integrity},
  {slug:'versioned-backups', title:'Versioned backups and recovery', category:'Systems', tags:['Python','Recovery','SHA-256'], description:'Verifying backups and restoring an earlier version safely.', body:backups},
]

type Article=typeof builtIn[number]
const published=import.meta.glob('./published/*.json',{eager:true,import:'default'})
const merged=new Map<string,Article>(builtIn.map(a=>[a.slug,a]))
for(const [path,value] of Object.entries(published)){
 const a=value as Article
 if(!a||typeof a.slug!=='string'||!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(a.slug)||!path.endsWith('/'+a.slug+'.json')||typeof a.title!=='string'||typeof a.category!=='string'||typeof a.description!=='string'||typeof a.body!=='string'||!Array.isArray(a.tags)||!a.tags.every(t=>typeof t==='string'))throw new Error('Invalid article: '+path)
 merged.set(a.slug,a)
}
export const articles=[...merged.values()]
