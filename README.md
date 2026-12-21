# Docker 教程：从入门到掌握

![Docker](./docs/public/Docker.png)

> **「Docker」 基础知识讲解和使用教程。**

在线阅读：<https://datawhalechina.github.io/docker-notes/>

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

- 导读  [开始之前](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch0/index.md)
    - [0.1 这份教程怎么学](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch0/ch0_1.md)
    - [0.2 先认识几个词](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch0/ch0_2.md)
- 第 1 章  [Docker 是什么](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch1/index.md)
    - [1.1 从「在我机器上好好的」说起](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch1/ch1_1.md)
    - [1.2 Docker 能帮你做什么](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch1/ch1_2.md)
    - [1.3 四个核心概念](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch1/ch1_3.md)
    - [1.4 Docker 和虚拟机有什么不同](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch1/ch1_4.md)
    - [1.5 Docker 的架构](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch1/ch1_5.md)
- 第 2 章  [装好 Docker](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch2/index.md)
    - [2.1 先选对版本](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch2/ch2_1.md)
    - [2.2 Linux 安装](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch2/ch2_2.md)
    - [2.3 macOS 安装](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch2/ch2_3.md)
    - [2.4 Windows 安装](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch2/ch2_4.md)
    - [2.5 验证安装](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch2/ch2_5.md)
    - [2.6 配置国内镜像源](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch2/ch2_6.md)
- 第 3 章  [跑起来看看](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch3/index.md)
    - [3.1 你的第一个容器](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch3/ch3_1.md)
    - [3.2 跑一个真网站](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch3/ch3_2.md)
    - [3.3 容器的「一生」](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch3/ch3_3.md)
    - [3.4 常用容器命令速查](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch3/ch3_4.md)
- 第 4 章  [镜像：软件的「安装包」](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch4/index.md)
    - [4.1 镜像是什么](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch4/ch4_1.md)
    - [4.2 找镜像](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch4/ch4_2.md)
    - [4.3 拉镜像](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch4/ch4_3.md)
    - [4.4 看镜像](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch4/ch4_4.md)
    - [4.5 贴标签](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch4/ch4_5.md)
    - [4.6 存镜像、搬镜像](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch4/ch4_6.md)
    - [4.7 删镜像、清缓存](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch4/ch4_7.md)
- 第 5 章  [容器：跑起来的程序](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch5/index.md)
    - [5.1 创建容器](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch5/ch5_1.md)
    - [5.2 看容器](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch5/ch5_2.md)
    - [5.3 进容器](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch5/ch5_3.md)
    - [5.4 启停容器](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch5/ch5_4.md)
    - [5.5 导出导入](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch5/ch5_5.md)
    - [5.6 删容器](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch5/ch5_6.md)
- 第 6 章  [数据与网络：数据不丢，容器互通](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch6/index.md)
    - [6.1 为什么需要数据卷](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch6/ch6_1.md)
    - [6.2 数据卷 volume](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch6/ch6_2.md)
    - [6.3 绑定挂载 bind mount](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch6/ch6_3.md)
    - [6.4 端口映射](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch6/ch6_4.md)
    - [6.5 容器之间怎么互访](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch6/ch6_5.md)
    - [6.6 网络模式简介](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch6/ch6_6.md)
    - [6.7 实战：数据不丢的 MySQL](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch6/ch6_7.md)
- 第 7 章  [自己做镜像：Dockerfile](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch7/index.md)
    - [7.1 从零写一个 Dockerfile](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch7/ch7_1.md)
    - [7.2 构建镜像](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch7/ch7_2.md)
    - [7.3 常用指令：入门必会](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch7/ch7_3.md)
    - [7.4 常用指令：进阶了解](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch7/ch7_4.md)
    - [7.5 三种实战](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch7/ch7_5.md)
    - [7.6 写好 Dockerfile 的几个建议](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch7/ch7_6.md)
- 第 8 章  [Compose：一条命令启动一整套应用](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch8/index.md)
    - [8.1 Compose 解决什么问题](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch8/ch8_1.md)
    - [8.2 安装 Compose v2](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch8/ch8_2.md)
    - [8.3 写一个 compose.yaml](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch8/ch8_3.md)
    - [8.4 把密码挪出配置文件：.env 与 env_file](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch8/ch8_4.md)
    - [8.5 常用命令](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch8/ch8_5.md)
    - [8.6 实战](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch8/ch8_6.md)
- 第 9 章  [实战项目](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch9/index.md)
    - [9.1 部署一个「博客 + 数据库」](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch9/ch9_1.md)
    - [9.2 数据不丢，出了问题能查](https://github.com/datawhalechina/docker-notes/blob/main/docs/ch9/ch9_2.md)
- [附录 A 命令速查表](https://github.com/datawhalechina/docker-notes/blob/main/docs/others/a-commands.md)
- [附录 B 常见问题与排错](https://github.com/datawhalechina/docker-notes/blob/main/docs/others/b-troubleshooting.md)
- [附录 C 私有镜像仓库](https://github.com/datawhalechina/docker-notes/blob/main/docs/others/c-registry.md)
- [附录 D 术语对照表](https://github.com/datawhalechina/docker-notes/blob/main/docs/others/d-glossary.md)
- [附录 E 参考资料](https://github.com/datawhalechina/docker-notes/blob/main/docs/others/e-reference.md)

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
