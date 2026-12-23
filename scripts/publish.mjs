import {cpSync,readdirSync,mkdirSync,writeFileSync} from 'node:fs'
import {dirname} from 'node:path'
const routes=[]
for(const file of readdirSync('dist',{recursive:true})){
  if(file==='index.html'||file.endsWith('/index.html')){
    routes.push('/'+file.slice(0,-10))
    mkdirSync(dirname(file),{recursive:true})
    cpSync('dist/'+file,file)
  }
}
const urls=routes.sort().map(r=>'<url><loc>https://cclouds.github.io'+encodeURI(r).replaceAll('&','&amp;')+'</loc></url>')
writeFileSync('sitemap.xml','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.join('\n')+'\n</urlset>\n')
cpSync('dist/search.json','search.json')
for(const path of readdirSync('.')){
  if(['css','js','img','font'].includes(path)||/^(baidu_verify_|google).*\.html$|\.xml$/.test(path))
    cpSync(path,'dist/'+path,{recursive:true})
}
