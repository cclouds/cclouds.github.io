import {works,notes} from '../data'
import archives from '../archives.json'
import {JSDOM} from 'jsdom'
export function GET(){
 return Response.json([
   ...works.map(w=>({title:w.name,path:w.path,text:[w.platform,w.intro,...w.features.flat()].join(' ')})),
   ...notes.map(p=>({title:p.title,path:p.path,text:[p.topic,...p.tags,p.text].join(' ')})),
   ...archives.map(({title,path,html})=>{
     const elements = JSDOM.fragment(html).querySelectorAll('h2, #about p, #about a')
     return {
       title,
       path: path==='/about/' ? '/#about' : path,
       text: Array.from(elements, el=>el.textContent).join('')
     }
   })
 ])
}
