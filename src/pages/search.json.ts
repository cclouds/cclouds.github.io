import {works,notes} from '../data'
import archives from '../archives.json'
import {load} from 'cheerio'
export function GET(){
 return Response.json([
   ...works.map(w=>({title:w.name,path:w.path,text:[w.platform,w.intro,...w.features.flat()].join(' ')})),
   ...notes.map(p=>({title:p.title,path:p.path,text:[p.topic,...p.tags,p.text].join(' ')})),
   ...archives.map(a=>({title:a.title,path:a.path==='/about/' ? '/#about' : a.path,text:load(a.html)('h2, #about p, #about a').text()}))
 ])
}
