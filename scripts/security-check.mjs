import {execFileSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';

// Limited, local credential-pattern guard. Never output matched values.
const patterns = [
  ['private key', /-----BEGIN (?:RSA |EC |OPENSSH |DSA |ENCRYPTED )?PRIVATE KEY-----/],
  ['GitHub token', /\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{60,})\b/],
  ['AWS access key', /\b(?:AKIA|ASIA)[A-Z0-9]{16}\b/],
  ['Google API key', /\bAIza[A-Za-z0-9_-]{35}\b/]
];
let failures = 0;
const tracked = execFileSync('git',['ls-files','-z'],{encoding:'utf8'}).split('\0').filter(Boolean);
for (const path of tracked) {
  if (/(^|\/)\.env(?:\.|$)/.test(path) && !path.endsWith('.example')) {
    console.error('Unexpected tracked environment file: '+path); failures++;
  }
  if (path === 'scripts/security-check.mjs') continue;
  const data = readFileSync(path);
  if (data.includes(0)) continue;
  for (const [label,pattern] of patterns) if (pattern.test(data.toString('utf8'))) {
    console.error('Potential '+label+' in '+path+' (value withheld)'); failures++;
  }
}
if (process.argv.includes('--dist')) {
  for (const page of ['index.html','writeups/index.html','studio/index.html']) {
  const html = readFileSync(join('dist',page),'utf8');
  if (!html.includes("script-src 'self'") || !html.includes("object-src 'none'") || !html.includes("base-uri 'none'")) { console.error('Required CSP missing from build'); failures++; }
  if (/<script\b[^>]*\bsrc=["'](?:https?:)?\/\//i.test(html)) { console.error('Unexpected external script'); failures++; }
}
}
if (failures) process.exitCode=1;
else console.log('Credential-pattern and applicable build policy checks passed.');
