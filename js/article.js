const content = document.querySelector('.article-content');
const headings = [...content.querySelectorAll('h1[id],h2[id],h3[id],h4[id],h5[id],h6[id]')];
if (headings.length) {
  const aside = document.createElement('aside');
  const details = document.createElement('details');
  const summary = document.createElement('summary');
  summary.textContent = '文章目录';
  details.append(summary);
  details.open = matchMedia('(min-width: 901px)').matches;
  const topLevel = Math.min(...headings.map(h => Number(h.tagName[1])));
  const links = headings.map(h => {
    const link = document.createElement('a');
    link.textContent = h.textContent;
    link.href = '#' + encodeURIComponent(h.id);
    if (Number(h.tagName[1]) > topLevel) link.className = 'sub';
    details.append(link);
    return link;
  });
  aside.append(details);
  document.querySelector('main').append(aside);
  let current;
  function highlight() {
    const index = headings.findLastIndex(h => h.getBoundingClientRect().top <= 80);
    const next = links[Math.max(index, 0)];
    if (next === current) return;
    current?.removeAttribute('aria-current');
    current = next;
    current.setAttribute('aria-current', 'location');
    if (details.open && getComputedStyle(aside).position === 'sticky') {
      aside.scrollTop = current.offsetTop - aside.clientHeight / 2;
    }
  }
  addEventListener('scroll', highlight, { passive: true });
  highlight();
}

function enableCopy(button, getText) {
  const label = button.textContent;
  let timer;
  button.onclick = async () => {
    try {
      await navigator.clipboard.writeText(getText());
      button.textContent = '已复制';
    } catch {
      button.textContent = '请手动复制';
    }
    clearTimeout(timer);
    timer = setTimeout(() => button.textContent = label, 1800);
  };
}
enableCopy(document.querySelector('#share'), () => location.href);
for (const block of content.querySelectorAll(':scope > pre > code')) {
  const figure = document.createElement('figure');
  figure.className = 'highlight';
  const pre = block.parentElement;
  pre.replaceWith(figure);
  figure.append(pre);
}
for (const figure of content.querySelectorAll('figure.highlight')) {
  const code = figure.querySelector('.code pre, :scope > pre');
  if (!code) continue;
  const bar = document.createElement('div');
  bar.className = 'codebar';
  bar.textContent = (figure.classList[1] || 'code').toUpperCase();
  const button = document.createElement('button');
  button.textContent = '复制代码';
  enableCopy(button, () => code.innerText);
  bar.append(button);
  figure.prepend(bar);
}

for (const img of content.querySelectorAll('img')) {
  function unavailable() {
    img.replaceWith(document.createTextNode('〔原文配图暂不可用〕'));
  }
  img.onerror = unavailable;
  if (img.complete && !img.naturalWidth) unavailable();
  if (img.closest('a')) continue;
  img.tabIndex = 0;
  img.setAttribute('role', 'button');
  img.setAttribute('aria-label', '放大配图');
  img.onclick = () => {
    const dialog = document.createElement('dialog');
    const preview = new Image();
    preview.src = img.src;
    preview.alt = img.alt;
    dialog.append(preview);
    document.body.append(dialog);
    dialog.onclick = () => dialog.close();
    dialog.onclose = () => dialog.remove();
    dialog.showModal();
  };
  img.onkeydown = event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      img.click();
    }
  };
}

const comments = document.querySelector('#comments');
comments.onclick = () => {
  const script = document.createElement('script');
  script.src = 'https://cclouds.disqus.com/embed.js';
  comments.disabled = true;
  comments.textContent = '正在加载评论…';
  script.onload = () => comments.remove();
  script.onerror = () => {
    comments.disabled = false;
    comments.textContent = '重试加载评论';
  };
  document.head.append(script);
};
