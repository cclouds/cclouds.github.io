import { readdirSync, readFileSync } from 'node:fs'
import matter from 'gray-matter'
import MarkdownIt from 'markdown-it'
import {JSDOM} from 'jsdom'

const md = new MarkdownIt()
export const posts = readdirSync('content').filter(f=>f.endsWith('.md')).map(f=>{
  const {data,content} = matter(readFileSync('content/'+f,'utf8'))
  const {path,title,topic,date,tags} = data
  if(!/^\/\d{4}\/\d\d\/\d\d\/[^/]+\/$/.test(path) || typeof date!=='string' || !title || !topic)
    throw Error('请检查文章元数据 '+f)
  const fragment = JSDOM.fragment(data.legacy ? content : md.render(content))
  const body = fragment.ownerDocument.createElement('div')
  body.append(fragment)
  if (!data.legacy) {
    body.querySelectorAll('h1,h2,h3,h4,h5,h6').forEach((h,i)=>{ h.id = 'section-'+(i+1) })
  }
  const html = data.legacy ? content : body.innerHTML
  body.querySelectorAll('.gutter').forEach(el=>el.remove())
  return {path,title,topic,date,tags:tags??[],html,text:body.textContent.replace(/\s+/g,' ').trim()}
}).sort((a,b)=>b.date.localeCompare(a.date))
if(new Set(posts.map(p=>p.path)).size!==posts.length) throw Error('文章路径重复')
export const notes = posts.filter(p=>p.path!='/2018/01/26/test/' && p.path!='/2018/05/04/mydumper与loader安装与使用/')
export const works = [
  {slug:'dawn',name:'Dawn Community',platform:'macOS',intro:'把零散的想法、提醒和代码任务放在一起。',caption:'待办列表 · 示例任务',features:[
    ['随手记下待办','把临时的想法记成一件事，加上提醒，在待办列表里跟进。'],
    ['保留对话上下文','选择不同的 AI 模型，用长期记忆保留常用信息。'],
    ['检查代码改动','在独立的 Git 工作目录里执行任务，查看差异再决定是否接受。']]},
  {slug:'dusk',name:'Dusk Community',platform:'macOS',intro:'为常用 AI 应用分别选线路，随时查看网络状态。',caption:'网络概览 · V1.4 示例节点',features:[
    ['按应用分流','给不同的 AI 应用指定网络线路，保留其他应用原来的连接方式。'],
    ['验证连通性','通过服务预设和连接测试，确认应用能否访问目标服务。'],
    ['观察线路变化','查看延迟和流量，在线路异常时切换到备用节点。']]},
  {slug:'playlearn',name:'PlayLearn',platform:'Web',intro:'把小学练习变成能和孩子一起玩的冒险游戏。',caption:'游戏大厅 · 两种冒险模式',features:[
    ['方块学园','在 5 个章节、25 个夜晚里，一起做策略选择。'],
    ['精灵岛冒险','通过四门学科的问答，收集岛上的 16 只精灵。'],
    ['在浏览器里玩','练习和游戏都在本机进行，无需单独搭建服务。']]}
].map(w=>({...w,path:'/works/'+w.slug+'/',image:'/img/works/'+w.slug+'.png'}))
