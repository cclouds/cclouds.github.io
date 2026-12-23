const root = document.documentElement
const themeButton = document.querySelector('#theme')
function updateTheme() {
  const dark = root.dataset.theme === 'dark'
  themeButton.setAttribute('aria-label', dark ? '切换到浅色' : '切换到深色')
  themeButton.querySelector('path').setAttribute('d', dark
    ? 'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1 1m14 14 1 1M4 20l1-1M19 5l1-1'
    : 'M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z')
}
updateTheme()
themeButton.onclick = () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'
  try { localStorage.theme = root.dataset.theme } catch {}
  updateTheme()
}

const filters = document.querySelector('#filters')
if (filters) {
  function select(topic) {
    for (const row of document.querySelectorAll('#posts a')) {
      row.hidden = topic !== '全部' && row.dataset.topic !== topic
    }
    for (const b of filters.children) b.setAttribute('aria-pressed', b.textContent === topic)
  }
  for (const b of filters.children) b.onclick = () => select(b.textContent)
  select('全部')
}

const finder = document.querySelector('#finder')
const input = finder.querySelector('input')
const results = finder.querySelector('#results')
let entries
function renderMatches() {
  if (!entries) return
  const terms = input.value.trim().toLowerCase().split(/\s+/)
  results.replaceChildren()
  for (const {title, text, path} of entries) {
    const full = (title+' '+text).toLowerCase()
    if (!terms.every(term=>full.includes(term))) continue
    const a = document.createElement('a')
    a.href = path
    a.textContent = title
    const start = Math.max(0,text.toLowerCase().indexOf(terms[0])-25)
    const snippet = document.createElement('small')
    snippet.textContent = (start ? '…' : '') + text.slice(start,start+90)
    a.append(snippet)
    a.onclick = () => finder.close()
    results.append(a)
  }
  if (!results.children.length) results.textContent = '没有匹配的内容，试试其他关键词。'
}
async function openSearch() {
  finder.showModal()
  input.select()
  if (!entries) {
    results.textContent = '正在加载…'
    try {
      const response = await fetch('/search.json')
      if (!response.ok) throw Error()
      entries = await response.json()
    } catch {
      results.textContent = '索引加载失败，请重新打开搜索。'
      return
    }
  }
  renderMatches()
}
document.querySelector('#search').onclick = openSearch
finder.querySelector('button').onclick = () => finder.close()
input.oninput = renderMatches
document.addEventListener('keydown', e => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase()==='k') {
    e.preventDefault()
    openSearch()
  } else if (finder.open) {
    const links = [...results.children]
    const index = links.indexOf(document.activeElement)
    if (e.key==='Enter' && e.target===input) links[0]?.click()
    if (['ArrowDown','ArrowUp'].includes(e.key)) {
      e.preventDefault()
      const next = index + (e.key==='ArrowDown'?1:-1)
      ;(links[next] || input).focus()
    }
  }
})
