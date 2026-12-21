# Docker 教程：从入门到掌握

![Docker](./docs/public/Docker.png)

> **「Docker」 基础知识讲解和使用教程。**

在线阅读：[https://datawhalechina.github.io/docker-notes/](https://datawhalechina.github.io/docker-notes/)

通过体系化的 Docker 学习路径和动手实践项目，帮助开发者：
1. 深入理解容器化技术核心概念。
2. 掌握Docker全栈技能（从基础命令到生产环境部署）。
3. 构建可落地的容器化部署能力。

## 项目受众

- 需要容器化部署的开发者。
- 准备云原生转型的运维工程师。
- 希望提升 DevOps 能力的技术团队。

## 项目特点

- 渐进式学习：从概念了解 → 安装配置 → 镜像容器 → 网络数据 → 构建编排 → 排错实战
- 真实场景驱动：每个知识点配套可验证的实践任务（含示例代码）
- 排错附录：常见问题与排查思路，遇到问题随时查（附录 B）
- 实践导向：网络配置、数据持久化等常用方案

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
- 如果你对 Datawhale 很感兴趣并想要发起一个新的项目，请按照 [Datawhale开源项目指南](https://github.com/datawhalechina/DOPMC/blob/main/GUIDE.md) 进行操作即可~

## 关注我们

<div align=center>
<p>扫描下方二维码关注公众号：Datawhale</p>
<img src="https://raw.githubusercontent.com/datawhalechina/pumpkin-book/master/res/qrcode.jpeg" width = "180" height = "180">
</div>

## LICENSE

<a rel="license" href="http://creativecommons.org/licenses/by-nc-sa/4.0/"><img alt="知识共享许可协议" style="border-width:0" src="https://img.shields.io/badge/license-CC%20BY--NC--SA%204.0-lightgrey" /></a><br />本作品采用<a rel="license" href="http://creativecommons.org/licenses/by-nc-sa/4.0/">知识共享署名-非商业性使用-相同方式共享 4.0 国际许可协议</a>进行许可。

*注：默认使用CC 4.0协议，也可根据自身项目情况选用其他协议*
