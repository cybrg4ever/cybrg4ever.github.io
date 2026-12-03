import CV from './cv/CV'
import CyberMatrixHero from './components/ui/cyber-matrix-hero'
import { ArrowUpRight, Award } from 'lucide-react'
const projects = [{"title":"Active Directory Privilege Change Investigator","coverLines":["DIRECTORY","AUDIT"],"topics":["Active Directory","Event logs"],"art":"days","colors":{"cover":"#d3e6f1","type":"#171412","spine":"#557c91"},"text":"Investigate privileged group membership changes and Windows security events.","url":"https://github.com/cybrg4ever/ad-privilege-change-investigator"},{"title":"File Integrity Checker","coverLines":["FILE","INTEGRITY"],"topics":["Python","SHA-256"],"art":"path","colors":{"cover":"#e2daf0","type":"#171412","spine":"#78699f"},"text":"Detect file modifications, additions and deletions with hash-based monitoring.","url":"https://github.com/cybrg4ever/A-File-Integrity-Checker-for-Local-Folders"},{"title":"Versioned Backup & Recovery","coverLines":["BACKUP","RECOVERY"],"topics":["Python","Data protection"],"art":"lamp","colors":{"cover":"#d3e3d2","type":"#171412","spine":"#557c68"},"text":"Explore versioned backups, integrity verification and file restoration.","url":"https://github.com/cybrg4ever/versioned-backup-recovery"}]
const certifications = [
  [
    "Certified Cyber Security Analyst (C3SA)",
    "CyberWarFare Labs",
    "October 2026",
    "Network and web security, vulnerability analysis, cloud fundamentals and SOC operations."
  ],
  [
    "Blue Team Fundamentals (BTF)",
    "CyberWarFare Labs",
    "October 2026",
    "Security monitoring, threat hunting, threat intelligence, incident response and digital forensics."
  ],
  [
    "Certified Multi-Cloud Red Team Analyst (MCRTA)",
    "CyberWarFare Labs",
    "October 2026",
    "Cloud security assessment and MITRE Cloud ATT&CK."
  ],
  [
    "Red Team Infrastructure Developer (CRT-ID)",
    "CyberWarFare Labs",
    "August 2026",
    "Red team infrastructure and security operations."
  ],
  [
    "Foundation Level Threat intelligence Analyst",
    "arcX",
    "August 2026",
    "Threat intelligence foundations."
  ],
  [
    "Ethical Hacker",
    "Cisco",
    "August 2026",
    "Ethical hacking training."
  ],
  [
    "Certified Ethical Hacker",
    "Cisco Networking Academy",
    "August 2026",
    "Ethical hacking coursework and application security fundamentals."
  ],
  [
    "HPTC",
    "Haad TC",
    "August 2025",
    "Ethical hacking and penetration testing."
  ]
]
export default function App(){return <><header className="site-nav"><nav className="nav-inner" aria-label="Main"><a href="#top" className="font-mono font-bold tracking-tight text-green-400">CYBRG<span className="text-white">.SEC</span></a><div className="nav-links"><a href="#projects">Projects</a><a href="#about">About</a><a href="#skills">Skills</a><a href="#resume">CV</a><a href="/writeups/">Silk Rootkit</a><a href="https://github.com/cybrg4ever">GitHub ↗</a></div></nav></header><CyberMatrixHero/><section className="portfolio-content" id="projects"><span className="section-label">01 / Selected work</span><h2>Projects.</h2><div className="project-grid">{projects.map((p,i)=><article className="project" key={p.title}><span className="section-label">0{i+1} / {p.topics.join(' · ')}</span><h3>{p.title}</h3><p>{p.text}</p><a href={p.url}>View repository <ArrowUpRight size={16} className="inline"/></a></article>)}</div></section><section className="portfolio-content" id="about"><span className="section-label">02 / About</span><h2>Learning by building.</h2><div className="mb-8 space-y-4"><p>Final-year Cybersecurity student with hands-on Linux systems administration and a self-built Active Directory and penetration-testing lab.</p><p>Completed a seven-month structured Active Directory and network security programme at Haad Training Centre, delivered under an official OffSec partnership and aligned with PEN-100 and PEN-200.</p><p>Using generative AI for requirements, prompt refinement, application development, code review and iterative debugging. Currently working toward CompTIA Security+ and developing practical SOC analyst skills. Experienced in daily Arch Linux administration and troubleshooting boot failures, package-manager corruption and firmware-level device issues.</p><p className="font-semibold text-green-300">Open to IT Support, Junior Cybersecurity, Systems Administration, AI-Assisted Development and AI Automation roles.</p></div></section><section className="portfolio-content" id="skills"><span className="section-label">03 / Technical focus</span><h2>Skills.</h2><div className="project-grid">{['Python & Bash','Arch Linux administration','Windows & Active Directory','Network security','SOC fundamentals','Threat intelligence','System troubleshooting','Security auditing','File integrity','Backup & recovery','AI-assisted development','Prompt engineering','CI/CD & security validation'].map(s=><div className="project" key={s}>{s}</div>)}</div></section><section className="portfolio-content" id="resume"><span className="section-label">04 / Professional profile</span><h2>CV &amp; certifications.</h2><CV/><p className="mb-8">Cybersecurity student with practical Linux administration, Active Directory lab experience, and training in network security, cloud security and security operations.</p><div className="mb-10 flex flex-wrap gap-3"><a className="rounded-lg bg-green-400 px-5 py-3 font-bold text-black hover:bg-green-300" href="https://www.linkedin.com/in/ogabek-sobirjonov">LinkedIn <ArrowUpRight size={16} className="inline"/></a><a className="rounded-lg border border-green-400/30 px-5 py-3 font-semibold text-green-300" href="https://github.com/cybrg4ever">GitHub <ArrowUpRight size={16} className="inline"/></a></div><h3 className="mb-6">Education &amp; professional training</h3><div className="mb-10 grid gap-4 md:grid-cols-2"><article className="project"><span className="section-label">Higher education</span><h3>Cybersecurity — Final year</h3><p>University of Wolverhampton partnership programme, IDU Tashkent.</p><span className="font-mono text-xs text-zinc-400">Expected graduation: Summer 2027</span></article><article className="project"><span className="section-label">Professional training</span><h3>Active Directory &amp; Network Security</h3><p>Haad Training Centre — seven-month structured programme, OffSec partnership, aligned with PEN-100/PEN-200.</p><span className="font-mono text-xs text-zinc-400">Completed</span></article></div><h3 className="mb-6">Licenses &amp; certifications</h3><div className="grid gap-4 md:grid-cols-2">{certifications.map(([title,issuer,date,description])=><article className="project" key={title}><div className="flex items-center justify-between gap-3"><span className="section-label">{issuer}</span><Award size={24} className="shrink-0 text-green-400" aria-hidden="true"/></div><h3>{title}</h3><span className="font-mono text-xs text-zinc-400">{date}</span><p>{description}</p></article>)}</div><h3 className="mb-4 mt-10">Previous membership &amp; training</h3><article className="project"><div className="section-label">ISC2</div><h3>ISC2 Candidate</h3><span className="font-mono text-xs text-zinc-400">June 2025 – June 2026 · Expired</span><p>Completed the Certified in Cybersecurity (CC) training course. Training completion is not a claim of CC certification.</p></article></section><section className="portfolio-content" id="writeups"><span className="section-label">05 / Knowledge base</span><h2>Silk Rootkit.</h2><p className="mb-6">My cybersecurity research and write-ups brand. Technical notes, project documentation and practical systems lessons — beyond the surface.</p><a className="inline-flex items-center gap-2 rounded-lg bg-green-400 px-5 py-3 font-bold text-black hover:bg-green-300" href="/writeups/">Explore Silk Rootkit <ArrowUpRight size={18}/></a><a className="ml-4 inline-flex items-center gap-2 px-3 py-3 text-green-300" href="https://t.me/silkrootkit" rel="noreferrer">Telegram <ArrowUpRight size={16}/></a></section><footer className="portfolio-content"><a href="https://github.com/cybrg4ever">CYBRG / GitHub ↗</a></footer></>}