---
layout: home

hero:
  name: Docker 教程：从入门到掌握
  tagline: 写给零基础读者的 Docker 入门教程。从跑起第一个容器，到用 Dockerfile 与 Compose 完整部署一个「博客 + 数据库」。
  image:
    src: /Docker.png
    alt: Docker 教程：从入门到掌握
    width: 980
    height: 620
  actions:
    - theme: brand
      text: 开始阅读
      link: /ch0/
    - theme: alt
      text: GitHub
      link: https://github.com/datawhalechina/docker-notes

features:
  - title: 导读 开始之前
    details: 这份教程怎么学，以及先认识五个最常用的词
    link: /ch0/
  - title: 第 1 章 Docker 是什么
    details: 从「在我机器上好好的」说起，讲清四个核心概念
    link: /ch1/
  - title: 第 2 章 装好 Docker
    details: 按平台安装、验证安装、配置国内镜像源
    link: /ch2/
  - title: 第 3 章 跑起来看看
    details: 先跑起第一个容器和一个真网站，再看命令
    link: /ch3/
  - title: 第 4 章 镜像：软件的「安装包」
    details: 找镜像、拉镜像、贴标签、存镜像与删镜像
    link: /ch4/
  - title: 第 5 章 容器：跑起来的程序
    details: 创建、查看、进入、启停、导出导入与删除容器
    link: /ch5/
  - title: 第 6 章 数据与网络：数据不丢，容器互通
    details: 数据卷、绑定挂载、端口映射、容器互访与 MySQL 实战
    link: /ch6/
  - title: 第 7 章 自己做镜像：Dockerfile
    details: 从零写 Dockerfile，入门与进阶指令，三种构建实战
    link: /ch7/
  - title: 第 8 章 Compose：一条命令启动一整套应用
    details: compose.yaml、.env 与 env_file、常用命令与实战
    link: /ch8/
  - title: 第 9 章 实战项目
    details: 用 Docker Compose 部署 Ghost + MySQL，验证数据不丢
    link: /ch9/
  - title: 附录 A–B
    details: 常用命令速查表，以及按现象查原因的排错指南
    link: /others/a-commands
  - title: 附录 C–E
    details: 私有镜像仓库、术语对照表与延伸参考资料
    link: /others/c-registry
---

<div class="home-about">
<h2 class="home-about-title">这本教程讲什么</h2>
<div class="home-about-body">
<p>讲清三件事：Docker 是什么、日常怎么用、怎么用它把一整套应用跑起来。Docker 把程序和它运行需要的环境打包在一起，解决「在我机器上好好的，换台机器就跑不起来」的问题。教程面向零基础读者，不需要先懂 Linux。</p>
<p>全书 9 章按「<strong>先跑起来 → 弄懂原理 → 自己构建镜像 → 部署多服务项目</strong>」四步走：前 3 章装好 Docker，跑起第一个容器和一个真网站；第 4～6 章讲镜像、容器、数据卷、绑定挂载和网络；第 7～9 章自己写 Dockerfile 做镜像，再用 Compose 部署一个「Ghost 博客 + MySQL」项目。每个知识点都配了能直接照敲的命令和至少 5 幅手绘示意图；遇到报错，可以翻附录 B 按现象查原因。</p>
</div>
<div class="home-about-facts">
<h3>这套教程的特点</h3>
<ul class="home-points">
<li>零基础友好，不需要先懂 Linux 或命令行</li>
<li>命令可直接照敲，输出结果都标了示意</li>
<li>每章至少 5 幅手绘示意图，图题紧跟内容</li>
<li>附命令速查、排错指南与术语表</li>
</ul>
</div>
</div>

<div class="home-cards">
<div class="home-card">
<h3>适合谁读</h3>
<ul>
<li><strong>刚开始接触 Docker 的开发者</strong>：想弄懂容器到底是怎么回事，而不是只会复制命令。</li>
<li><strong>需要部署服务的后端 / 运维同学</strong>：想把应用和数据库用 Compose 稳定地跑起来。</li>
<li><strong>想补容器化基础的学生和转行同学</strong>：按章节顺序读，跟着敲一遍就能上手。</li>
</ul>
</div>
<div class="home-card">
<h3>读完你能做到</h3>
<ul>
<li>在自己的电脑或 Linux 服务器上装好 Docker，并配置国内镜像源。</li>
<li>熟练使用镜像、容器、数据卷、网络这些日常命令，知道数据放在哪里不会丢。</li>
<li>看懂并自己写 Dockerfile，把一个小应用构建成镜像。</li>
<li>用 Docker Compose 编排「应用 + 数据库」项目，会备份、升级和排查常见故障。</li>
</ul>
</div>
</div>

<div class="home-route">
<h2 class="home-title">学习路线</h2>
<ol class="home-steps">
<li><span class="home-step-num">01</span><h3>先跑起来</h3><p class="home-step-chapter">导读、第 1～3 章</p><p class="home-step-desc">Docker 是什么、怎么装、跑起第一个容器和网站</p></li>
<li><span class="home-step-num">02</span><h3>打基础</h3><p class="home-step-chapter">第 4～6 章</p><p class="home-step-desc">镜像、容器、数据卷、绑定挂载、端口映射、容器网络</p></li>
<li><span class="home-step-num">03</span><h3>自己做镜像</h3><p class="home-step-chapter">第 7 章</p><p class="home-step-desc">Dockerfile 常用指令、构建缓存、多阶段构建</p></li>
<li><span class="home-step-num">04</span><h3>编排多服务</h3><p class="home-step-chapter">第 8～9 章</p><p class="home-step-desc">compose.yaml、.env、常用命令，部署 Ghost + MySQL</p></li>
<li><span class="home-step-num">05</span><h3>随时查</h3><p class="home-step-chapter">附录 A～E</p><p class="home-step-desc">命令速查、排错、私有仓库、术语表、参考资料</p></li>
</ol>
</div>
