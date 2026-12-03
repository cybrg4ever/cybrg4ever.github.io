import mcrta from './articles/mcrta.md?raw'
import integrity from './articles/file-integrity.md?raw'
import backups from './articles/versioned-backups.md?raw'
import portfolio from './articles/secure-portfolio.md?raw'

export const articles = [
  {slug:'mcrta', title:'MCRTA — Multi-Cloud Red Teaming Assessment', category:'Cloud Security', tags:['AWS','Azure','GCP','IAM'], description:'Cross-cloud assessment findings, identity risks and defensive lessons from MCRTA training.', body:mcrta},
  {slug:'secure-portfolio', title:'Securing a GitHub Pages portfolio', category:'DevSecOps', tags:['CI/CD','AppSec','STRIDE'], description:'Browser security controls, automated checks and deployment trust boundaries.', body:portfolio},
  {slug:'file-integrity', title:'File integrity monitoring with SHA-256', category:'Research', tags:['Python','SHA-256','Integrity'], description:'Comparing file contents against a trusted baseline.', body:integrity},
  {slug:'versioned-backups', title:'Versioned backups and recovery', category:'Systems', tags:['Python','Recovery','SHA-256'], description:'Verifying backups and restoring an earlier version safely.', body:backups},
]
