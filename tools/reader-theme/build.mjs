import './build-guide.mjs'
import { build as bundle } from 'esbuild'
import { build } from 'vitepress'
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
await build('.')
const dest='../../书库/theme', dist='.vitepress/dist', dir=dist+'/assets'
mkdirSync(dest,{recursive:true})
const site=readFileSync(dist+'/index.html','utf8')
// Old hashes can survive an interrupted build. Use only this page's entry.
const asset=kind=>{
 const name=kind==='app'?site.match(/<script\b[^>]*\bsrc="\/assets\/(app\.[\w-]+\.js)"/)?.[1]:
   site.match(/<link\b[^>]*\bhref="\/assets\/(style\.[\w-]+\.css)"/)?.[1]
 if(!name)throw Error('Missing VitePress '+kind+' entry in index.html')
 return path.join(dir,name)
}
const siteData=site.match(/window\.__VP_SITE_DATA__\s*=\s*(.*?);?\s*<\/script>/)?.[1]
if(!siteData)throw Error('site configuration not found')
await bundle({absWorkingDir:process.cwd(),entryPoints:[asset('app')],format:'iife',bundle:true,minify:true,
 platform:'browser',outfile:dest+'/book.js',legalComments:'eof',
 banner:{js:'window.__VP_HASH_MAP__={};window.__VP_SITE_DATA__='+siteData+';'},
 define:{'import.meta.url':'document.baseURI'}})
let css=readFileSync(asset('style'),'utf8')
if(existsSync(dist+'/vp-icons.css'))css+='\n'+readFileSync(dist+'/vp-icons.css','utf8')
css=css.replace(/url\((["']?)\/assets\/([^"')]+)\1\)/g,(m,q,file)=>{
 copyFileSync(path.join(dir,file),path.join(dest,file))
 return 'url('+q+'./'+file+q+')'
})
writeFileSync(dest+'/book.css',css)
const code=readFileSync(dest+'/book.js','utf8')
if(!code.includes('reader-theme-trigger') || !code.includes('data-reader-spotlight') || !code.includes('epower:teek:') || !code.includes('https://github.com/EPower233/discrete-math-8e'))
  throw Error('Incomplete reader build')
console.log('Built VitePress + Teek in', dest)
if(!process.argv.includes('--theme-only'))await import('./static.mjs')
