require('node:fs').mkdirSync('.shared',{recursive:true})
const fs = require('node:fs')
const {execFileSync} = require('node:child_process')
const dir = fs.mkdtempSync('.shared/build-')
for (const file of ['app','public','package.json','next.config.js']) {
  fs.cpSync(file, dir+'/'+file, {recursive:true, filter: p=>!/^app[\\/]api$/.test(p)})
}
execFileSync(process.execPath,[require.resolve('next/dist/bin/next'),'build','--webpack'],{
  cwd:dir, stdio:'inherit', env:{...process.env,SHARED_HOST:'1'}
})
const html = fs.readFileSync(dir+'/out/index.html','utf8')
if (html.includes('/primebhumeproperties.com/')) throw Error('Unexpected subdirectory')
for (const path of ['_next/', '0.jpg', '6.jpg']) {
  if (!html.includes('/'+path)) throw Error('Missing asset '+path)
}
fs.copyFileSync('hosting/enquiry.php',dir+'/out/enquiry.php')
// Allow only the generated inline Next.js scripts under the portfolio's Apache CSP.
const crypto = require('node:crypto')
const hashes = new Set()
for (const file of fs.readdirSync(dir+'/out',{recursive:true}).filter(f=>f.endsWith('.html'))) {
  const page = fs.readFileSync(dir+'/out/'+file,'utf8')
  for (const match of page.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)) {
    if (match[1]) hashes.add("'sha256-"+crypto.createHash('sha256').update(match[1]).digest('base64')+"'")
  }
}
fs.writeFileSync(dir+'/out/.htaccess',`Options -Indexes
<IfModule mod_headers.c>
  Header always set Content-Security-Policy "default-src 'self'; script-src 'self' ${[...hashes].join(' ')}; style-src 'self' 'unsafe-inline'; img-src 'self' data:; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'"
</IfModule>
`)
console.log('Export: '+dir+'/out')
if(process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT,'folder='+dir+'/out/\n')
