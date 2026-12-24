# Docker 教程：从入门到掌握

<p align="center">
  <img src="./docs/public/Docker.png" alt="Docker 教程：从入门到掌握" width="720">
</p>

<p align="center">
  <a href="https://datawhalechina.github.io/docker-notes/"><img src="https://img.shields.io/badge/%E5%9C%A8%E7%BA%BF%E9%98%85%E8%AF%BB-GitHub%20Pages-1f6feb?style=flat-square" alt="在线阅读"></a>
  <img src="https://img.shields.io/badge/%E5%86%85%E5%AE%B9-9%20%E7%AB%A0%20%2B%20%E9%99%84%E5%BD%95%20A%E2%80%93E-2da44e?style=flat-square" alt="内容规模：9 章 + 附录 A–E">
  <img src="https://img.shields.io/badge/%E9%85%8D%E5%9B%BE-66%20%E5%B9%85%E6%89%8B%E7%BB%98%E7%A4%BA%E6%84%8F%E5%9B%BE-8250df?style=flat-square" alt="配图：66 幅手绘示意图">
  <a href="http://creativecommons.org/licenses/by-nc-sa/4.0/"><img src="https://img.shields.io/badge/license-CC%20BY--NC--SA%204.0-lightgrey?style=flat-square" alt="License: CC BY-NC-SA 4.0"></a>
</p>

> 写给零基础读者的 Docker 入门教程。从跑起第一个容器，到用 Dockerfile 与 Compose 完整部署一个「博客 + 数据库」。

**在线阅读**：[https://datawhalechina.github.io/docker-notes/](https://datawhalechina.github.io/docker-notes/)（带侧边栏目录和全文搜索，配图可以点击放大）

代码在自己电脑上跑得好好的，换一台机器就起不来——少了个依赖、版本对不上、配置文件没带过去。Docker 把程序和它运行需要的环境打包在一起，要解决的就是这个问题。这本教程不需要你先懂 Linux，按四步走：**先跑起来 → 弄懂原理 → 自己构建镜像 → 部署多服务项目**，讲清三件事：Docker 是什么、日常怎么用、怎么用它把一整套应用跑起来。

每个知识点都配了可以直接照敲的命令和手绘示意图，全书共 66 幅；遇到报错时，翻附录 B 按现象查原因就行。

## 学习路线

<p align="center">
  <img src="./docs/images/fig0-1-roadmap.svg" alt="图0-1 学习路线：四个阶段贯穿导读与第 1～9 章" width="880">
</p>

## 适合谁读

- **刚开始接触 Docker 的开发者**：想弄懂容器到底是怎么回事，而不是只会复制命令。
- **需要部署服务的后端 / 运维同学**：想把应用和数据库用 Compose 稳定地跑起来。
- **想补容器化基础的学生和转行同学**：按章节顺序读，跟着敲一遍就能上手。

## 读完你能做到

- 在自己的电脑或 Linux 服务器上装好 Docker，并配置好国内镜像源。
- 熟练使用镜像、容器、数据卷、网络这些日常命令，知道数据放在哪里不会丢。
- 看懂并自己写 Dockerfile，把一个小应用构建成镜像。
- 用 Docker Compose 编排「应用 + 数据库」项目，会备份、升级和排查常见故障。

## 教程特点

- **零基础友好**：不需要先懂 Linux 或命令行，新词先给一句话和一个比方。
- **命令可直接照敲**：关键输出都标了示意，不用猜。
- **66 幅手绘示意图**：每章至少 5 幅，把流程、结构和对比画清楚。
- **附录随时查**：命令速查（A）、按现象查原因的排错指南（B）、私有镜像仓库（C）、术语表（D）、参考资料（E）。

## 最后你会做出什么

第 9 章会用一条 `docker compose up -d` 起一套 Ghost 博客 + MySQL：两个容器、两个数据卷，删容器、删网络都不丢数据，还会演练备份、升级和出问题时的排查步骤。

<p align="center">
  <img src="./docs/images/fig9-1-project-arch.svg" alt="图9-1 Ghost + MySQL 部署架构：浏览器、Ghost 容器、MySQL 容器与两个数据卷" width="880">
</p>

## 章节目录

| 章节 | 关键内容 | 状态 |
| :--- | :--- | :---: |
| [导读 开始之前](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch0/index.md) | 这份教程怎么学，先认识五个最常用的词 | ✅ |
| [第 1 章 Docker 是什么](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch1/index.md) | Docker 解决什么问题，四个核心概念、与虚拟机的区别、整体架构 | ✅ |
| [第 2 章 装好 Docker](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch2/index.md) | Linux / macOS / Windows 安装步骤，验证安装与配置国内镜像源 | ✅ |
| [第 3 章 跑起来看看](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch3/index.md) | 跑起第一个容器和一个真网站，看懂容器状态与常用命令 | ✅ |
| [第 4 章 镜像：软件的「安装包」](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch4/index.md) | 找镜像、拉镜像、看镜像、贴标签、存镜像与删镜像 | ✅ |
| [第 5 章 容器：跑起来的程序](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch5/index.md) | 创建、查看、进入、启停、导出导入、删除容器与 docker cp | ✅ |
| [第 6 章 数据与网络：数据不丢，容器互通](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch6/index.md) | 数据卷、绑定挂载、端口映射、容器互访、网络模式与 MySQL 实战 | ✅ |
| [第 7 章 自己做镜像：Dockerfile](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch7/index.md) | 写 Dockerfile、构建镜像、入门与进阶指令、三种构建实战 | ✅ |
| [第 8 章 Compose：一条命令启动一整套应用](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch8/index.md) | compose.yaml、.env 与 env_file、常用命令与 Flask + Redis 实战 | ✅ |
| [第 9 章 实战项目](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch9/index.md) | 用 Compose 部署 Ghost + MySQL，验证持久化、备份、升级与排错 | ✅ |
| [附录 A–E](https://github.com/datawhalechina/docker-notes/blob/main/docs/others/index.md) | 命令速查、常见问题排错、私有镜像仓库、术语对照表与参考资料 | ✅ |

## 贡献者名单

| 姓名 | 职责 | 简介 |
| :----| :---- | :---- |
| 杨世超 | 项目负责人，第 1 ~ 9 章及附录内容 | [https://github.com/itcharge](https://github.com/itcharge) |

## 参与贡献

- 如果你发现了一些问题，可以提 Issue 进行反馈，如果提完没有人回复你可以联系 [保姆团队](https://github.com/datawhalechina/DOPMC/blob/main/OP.md) 的同学进行反馈跟进~
- 如果你想参与贡献本项目，可以提 Pull request，如果提完没有人回复你可以联系 [保姆团队](https://github.com/datawhalechina/DOPMC/blob/main/OP.md) 的同学进行反馈跟进~
- 想改教程内容：执行 `npm install` 再 `npm run docs:dev`，可以在本地预览站点。
- 如果你对 Datawhale 很感兴趣并想要发起一个新的项目，请按照 [Datawhale开源项目指南](https://github.com/datawhalechina/DOPMC/blob/main/GUIDE.md) 进行操作即可~

## 关注我们

<div align=center>
<p>扫描下方二维码关注公众号：Datawhale</p>
<img src="https://raw.githubusercontent.com/datawhalechina/pumpkin-book/master/res/qrcode.jpeg" width = "180" height = "180">
</div>
## LICENSE

<a rel="license" href="http://creativecommons.org/licenses/by-nc-sa/4.0/"><img alt="知识共享许可协议" style="border-width:0" src="https://img.shields.io/badge/license-CC%20BY--NC--SA%204.0-lightgrey" /></a>

本作品采用 <a rel="license" href="http://creativecommons.org/licenses/by-nc-sa/4.0/">知识共享署名-非商业性使用-相同方式共享 4.0 国际许可协议</a> 进行许可。
