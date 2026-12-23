---
legacy: true
title: "hexo同时托管到github和coding"
date: "2017-05-19"
path: "/2017/05/19/hexo同时托管到github和coding/"
topic: "工具"
tags: ["hexo系列"]
---

<p>我们把hexo托管在github，但是毕竟github是国外的，访问速度上还是有点慢,所以就决定部署到coding，同时更新到github以及coding。</p>
<h3 id="config-yml配置"><a href="#config-yml配置" class="headerlink" title="_config.yml配置"></a>_config.yml配置</h3><figure class="highlight xml"><table><tr><td class="gutter"><pre><span class="line">1</span><br><span class="line">2</span><br><span class="line">3</span><br><span class="line">4</span><br><span class="line">5</span><br></pre></td><td class="code"><pre><span class="line">deploy:</span><br><span class="line">  type: git</span><br><span class="line">  repository:</span><br><span class="line">            github: git@github.com:cclouds/cclouds.github.io.git,master</span><br><span class="line">            coding: git@git.coding.net:cclouds/hexoblog.git,master</span><br></pre></td></tr></table></figure>
<h3 id="coding创建项目"><a href="#coding创建项目" class="headerlink" title="coding创建项目"></a>coding创建项目</h3><p>这里只介绍coding上面如何创建项目，以及把本地hexo部署到coding上面，，创建后进入项目的代码模块，获取到这个项目的ssh地址，我的是<a href="https://coding.net/u/cclouds/p/hexoblog" target="_blank" rel="noopener">https://coding.net/u/cclouds/p/hexoblog</a></p>
<p><img loading="lazy" src="http://or5xsfurn.bkt.clouddn.com/18-1-26/614737.jpg" alt="文章配图"></p>
<h3 id="同步本地hexo到coding"><a href="#同步本地hexo到coding" class="headerlink" title="同步本地hexo到coding"></a>同步本地hexo到coding</h3><p>把获取到了ssh配置在上面的<code>_config.yml</code>文件中的<code>deploy</code>下，如果是第一次使用coding的话，需要设置SSH公钥，我这里直接使用之前部署github时已经生成的公钥。</p>
<p> <img loading="lazy" src="http://or5xsfurn.bkt.clouddn.com/18-1-26/9865467.jpg" alt="文章配图"></p>
<p>本地打开 <code>id_rsa.pub</code> 文件，复制其中全部内容，填写到<code>SSH_RSA公钥</code>key下的一栏，公钥名称可以随意起名字。完成后点击“添加”，然后输入密码或动态码即可添加完成。</p>
<p><img loading="lazy" src="http://or5xsfurn.bkt.clouddn.com/18-1-26/99173852.jpg" alt="文章配图"></p>
<p>添加后，在<code>git bash</code>命令输入：</p>
<figure class="highlight shell"><table><tr><td class="gutter"><pre><span class="line">1</span><br></pre></td><td class="code"><pre><span class="line">ssh -T git@git.coding.net</span><br></pre></td></tr></table></figure>
<p>如果得到下面提示就表示公钥添加成功了：</p>
<figure class="highlight shell"><table><tr><td class="gutter"><pre><span class="line">1</span><br></pre></td><td class="code"><pre><span class="line">Coding.net Tips : [Hello ! You've conected to Coding.net by SSH successfully! ]</span><br></pre></td></tr></table></figure>
<p>最后使用部署命令就能把博客同步到coding上面：</p>
<figure class="highlight shell"><table><tr><td class="gutter"><pre><span class="line">1</span><br></pre></td><td class="code"><pre><span class="line">hexo  -g</span><br></pre></td></tr></table></figure>
<p> <img loading="lazy" src="http://or5xsfurn.bkt.clouddn.com/18-1-26/22609951.jpg" alt="文章配图"></p>
<h3 id="pages服务部署"><a href="#pages服务部署" class="headerlink" title="pages服务部署"></a>pages服务部署</h3><p>在source/需要创建一个空白文件，至于原因，是因为 coding.net需要这个文件来作为以静态文件部署的标志。就是说看到这个Staticfile就知道按照静态文件来发布。</p>
<figure class="highlight plain"><table><tr><td class="gutter"><pre><span class="line">1</span><br><span class="line">2</span><br></pre></td><td class="code"><pre><span class="line">cd source/</span><br><span class="line">touch Staticfile  #名字必须是Staticfile</span><br></pre></td></tr></table></figure>
<p>分支选择master，因为前面配置的分支是master,因此开启之后，也需要是master。然后看起之后就可访问了。</p>
<p><img loading="lazy" src="http://or5xsfurn.bkt.clouddn.com/18-1-26/90449041.jpg" alt="文章配图"></p>
<h3 id="个人域名绑定"><a href="#个人域名绑定" class="headerlink" title="个人域名绑定"></a>个人域名绑定</h3><p>现在要实现国内的走coding，海外的走github，只要配置2个CNAME就行。域名解析如下：</p>
<p> <img loading="lazy" src="http://or5xsfurn.bkt.clouddn.com/18-1-26/92670470.jpg" alt="文章配图"></p>
