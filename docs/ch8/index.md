# 第 8 章  Compose：一条命令启动一整套应用

> **Docker Compose**：用一个 YAML 文件描述一整套容器（镜像、端口、卷、网络、环境变量），再用一条命令把它们一起启动、一起停掉的工具。

到第 7 章为止，你已经可以自己造镜像了。但一个能用的应用通常不止一个容器：第 6 章那个 MySQL 是一个，第 7 章的网页程序是另一个，正式项目里可能还有缓存、后台任务。如果每个容器都手写一条 `docker run`，就得记住一串参数：镜像名、端口、卷、网络、环境变量、启动顺序。起的时候一条条敲，停的时候再一条条删，换台机器又要重来一遍。

Compose 解决的就是这一点重复劳动。把那条条 `docker run` 里写的东西集中放进一个 `compose.yaml` 文件，然后 `docker compose up -d` 一次全起；改完配置重新来一次；不用了 `docker compose down` 全清。这个文件还能放进代码仓库，团队里谁拉下来都能用同一条命令得到一模一样的环境。

这一章按「为什么 → 装好 → 写文件 → 挪出密码 → 用命令 → 跑一个」的顺序来。8.1 先看清 Compose 替我省了哪些事；8.2 确认手里的 Compose 是 v2（老教程里的 v1 已经停止维护，命令写法也不一样）；8.3 用 WordPress + MySQL 这份完整配置，把 `compose.yaml` 的三块结构和常用配置项讲清；8.4 用 `.env` 和 `env_file` 把密码、端口这些值从配置文件里挪出去；8.5 把常用命令列表配上适用场景；8.6 回到第 7 章的 Flask 应用，加一个 Redis，用 Compose 把它俩一起跑起来。

**本章小节：**

- [8.1 Compose 解决什么问题](ch8_1.md) —— 多个容器、一条条 `docker run` 的麻烦
- [8.2 安装 Compose v2](ch8_2.md) —— `docker compose` 和旧的 `docker-compose` 有什么区别
- [8.3 写一个 compose.yaml](ch8_3.md) —— services、volumes、networks 三块，以及常用配置项
- [8.4 把密码挪出配置文件：.env 与 env_file](ch8_4.md) —— 变量替换、整份注入变量，以及别把密码提交上去
- [8.5 常用命令](ch8_5.md) —— `up`、`down`、`ps`、`logs`、`build`、`restart`
- [8.6 实战](ch8_6.md) —— 用 Compose 把 Flask + Redis 一起跑起来

**建议用时**：50 分钟。8.3 的文件最长，建议边看边照着敲一遍，再用 `docker compose up -d` 看看输出；8.5 可以当手册，用到再翻。

**开始前确认**：第 7 章写过 Dockerfile、构建过镜像；8.6 的实战会复用 7.5.1 的 Flask 例子，并需要拉取 `redis` 镜像（很小）。
