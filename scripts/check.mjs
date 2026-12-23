import {chromium} from 'playwright'
import {preview} from 'astro'
import {JSDOM} from 'jsdom'
import {existsSync,readFileSync,readdirSync} from 'node:fs'
import assert from 'node:assert/strict'

const routes=[]
const errors=[]
for(const file of readdirSync('dist',{recursive:true}).filter(f=>f.endsWith('index.html'))){
  const route='/'+file.slice(0,-10)
  routes.push(route)
  const {window}=new JSDOM(readFileSync('dist/'+file,'utf8'))
  const doc=window.document
  doc.querySelectorAll('a[href],img[src],script[src],link[href]').forEach(el=>{
    const link=el.getAttribute('href')??el.getAttribute('src')
    if (/^https?:/.test(link) && !link.startsWith('https://cclouds.github.io/')) return
    const url=new URL(link,'https://cclouds.github.io'+route)
    if (url.hostname!=='cclouds.github.io') return
    const target=decodeURIComponent(url.pathname)
    if(!existsSync('dist'+target)) errors.push(route+' → '+target)
    if(target===route && url.hash && !doc.getElementById(decodeURIComponent(url.hash.slice(1)))) errors.push(route+' '+url.hash)
  })
  window.close()
}
console.log(routes.length+' pages')
const server=await preview({server:{host:'127.0.0.1',port:4358}})
let browser
try{
  browser=await chromium.launch()
  const page=await browser.newPage({baseURL:'http://127.0.0.1:'+server.port,colorScheme:'light'})
  page.setDefaultTimeout(4000)
  page.on('pageerror',e=>errors.push(e.message))
  for(const [width,paths] of [[360,routes],[1280,['/','/works/dawn/','/2019/04/26/HashMap扩容机制/']]]){
    await page.setViewportSize({width,height:800})
    for(const path of paths){
      const response=await page.goto(path)
      if(!response.ok()) errors.push(path+' '+response.status())
      if(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth)) errors.push(path+' overflow '+width)
    }
  }
  await page.goto('/')
  await page.click('#theme')
  await page.reload()
  assert.equal(await page.getAttribute('html','data-theme'),'dark')
  assert.equal(await page.locator('#posts, a[href$="#notes"]').count(),0)
  await page.click('footer a:text-is("历史归档")')
  await page.waitForURL('**/archives/')
  assert.ok(await page.locator('#posts a:visible').count()>=23)
  await page.click('#filters button:text-is("Java")')
  assert.equal(await page.locator('#posts a:visible:not([data-topic="Java"])').count(),0)
  await page.click('nav .logo')
  await page.waitForURL('**/')
  await page.keyboard.press('Control+k')
  await page.fill('#finder input','二次元')
  await page.waitForSelector('#results a[href="/#about"]')
  await page.fill('#finder input','HashMap扩容机制')
  await page.waitForSelector('#results a')
  await page.keyboard.press('Enter')
  await page.waitForSelector('.article-content')
  assert.match(await page.textContent('.age-note'),/2019 年.*可能已过时/)
  await page.click('.mast a[href="/archives/"]')
  await page.waitForURL('**/archives/')
  await page.click('#search')
  await page.fill('#finder input','PlayLearn')
  await page.click('#results a')
  await page.waitForURL('**/works/playlearn/')
  assert.deepEqual([...new Set(errors)],[])
} finally {
  await browser?.close()
  await server.stop()
}
