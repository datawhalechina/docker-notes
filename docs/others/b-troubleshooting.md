# 附录 B  常见问题与排错

> 装不上、拉不到、起不来、访问不到——零基础最常遇到的坑，都在这里。
> 这一部分按「查手册」的写法组织，不用从头读；遇到问题按目录跳到对应小节即可。

前面几章里遇到的报错，其实大多有一个共同点：**Docker 已经把原因写出来了，只是它写得短、写得技术化**。`Cannot connect to the Docker daemon` 直译过来是「连不上 Docker 的后台服务」；`Exited (137)` 的意思是「这个容器被强行杀掉了」；`pull access denied` 是「仓库不让你拉，要么没这个镜像，要么你没登录」。排错的第一步，不是改配置，而是先把这句话读明白。

这本附录先把常见现象铺成一张地图，再按「安装与启动」「拉镜像」「起不来与访问不到」「通用三板斧」四块展开。你现在看到的报错如果能在表里找到，直接翻到对应小节；找不到，就从 B.4 开始，用三个命令把情况看清楚。

![图B-1 排错总览：六种常见现象分别对应哪一节，以及拿到报错后先查什么。](../images/figB-1-triage-map.svg)

看这张图时记住两条原则。第一条：**一次只改一处**。同时换镜像源、改端口、重装 Docker，就算问题解决了，你也不知道是哪一步起的作用，下次还得重来一遍。第二条：**先看，再改**。`docker ps -a`、`docker logs`、`docker info` 这些命令不会改动任何东西，把它们的输出看完，再动手。

---

## B.1 安装 / 启动失败

这一节解决「还没开始跑容器」时的问题：`docker` 命令敲不出来，或者敲出来了，它说连不上守护进程。

要先分清两层东西。你敲的 `docker` 是**客户端**，一个传话的；真正干活的是后台的**守护进程**（daemon）。客户端装好了不代表守护进程起来了，反过来也一样——第 2 章反复强调「两件事分开验证」，原因就在这里。

![图B-2 安装与启动失败的三条分支：先敲 docker version 看 Server 段在不在，再按 Linux 服务、Linux 权限、桌面版三种情况对号入座。](../images/figB-2-install-fail.svg)

### 先敲 docker version，看两段都在不在

```shell
$ docker version
Client: Docker Engine - Community
 Version:           28.0.4
 ...
Server: Docker Engine - Community
 Engine:
  Version:          28.0.4
 ...
```

`Client` 那一段出现，说明命令装上了、终端也认识它；`Server` 那一段出现，说明守护进程在跑、两边连上了。如果输出里只有 `Client`，或者直接报 `Cannot connect to the Docker daemon at unix:///var/run/docker.sock`，那就往下看对应的系统。

顺带说一句 `docker: command not found`：这说明连客户端都没装好，或者装完没重开终端。先去重看第 2 章对应系统的安装步骤，别急着往下查。

### Linux：服务没启动

```shell
$ sudo systemctl status docker
```

看 `Active:` 那一行：

- `Active: inactive (dead)`：服务没在跑。执行 `sudo systemctl enable --now docker`，`--now` 是现在立刻启动，`enable` 是设为开机自启。
- `Active: failed`：服务试着启动但失败了。这时候要看它报了什么：`journalctl -u docker -n 50 --no-pager`，输出最后几行通常就是原因，最常见的是 `/etc/docker/daemon.json` 写坏了（见本节末尾）。

### Linux：当前用户没权限

另一种很常见的报错长这样：

```text
permission denied while trying to connect to the Docker daemon socket at unix:///var/run/docker.sock: ... connect: permission denied
```

这不是 Docker 坏了。守护进程默认只让 `root` 和 `docker` 组的用户通过这个套接字和它说话，普通用户被挡在了门外。把自己加进 `docker` 组就行：

```shell
$ sudo usermod -aG docker $USER
```

敲完之后**要退出终端重新登录**（或者执行 `newgrp docker`），新组才会生效——很多人卡在「明明加了组还是不行」，就是因为当前这个终端还是老身份。重新登录后用 `groups` 看到列表里有 `docker`，就对了。

有一点需要知道：进了 `docker` 组，就相当于拿到了这台机器上接近 root 的权限（你可以运行一个把 `/` 挂进去的容器）。个人学习的电脑没问题，多人共用的服务器上，别把不相干的账号随手加进去。

### macOS / Windows：Docker Desktop 没启动

桌面版把守护进程藏在了 Docker Desktop 里，所以查法不一样。先看屏幕右上角（Windows 是右下角托盘）的鲸鱼图标：灰色、转圈、显示 `Docker Engine starting...`，都说明引擎还没准备好，等它稳定下来再敲命令。

如果 Windows 上报的是这样一句：

```text
error during connect: ... open //./pipe/docker_engine: The system cannot find the file specified.
```

意思也是「找不到守护进程」，就是 Docker Desktop 没启动。启动它之后如果还是起不来，按顺序检查三件事：一是 Windows 的虚拟化有没有在 BIOS 里打开（任务管理器 → 性能 → CPU → 虚拟化：已启用）；二是 WSL 2 有没有更新，`wsl --update`，`wsl --status` 看默认版本是不是 2；三是 Docker Desktop 的 Troubleshoot 里点一下 Restart，或者干脆重装（2.4）。

### 改完配置就起不来：daemon.json 写坏了

这是「本来好好的，改完重启就挂了」的头号原因。日志里通常长这样：

```text
failed to start daemon: error loading configuration file /etc/docker/daemon.json: invalid character '}' looking for beginning of object key string
```

JSON 这个格式很较真：最后一个字段后面不能有逗号，引号必须是英文的 `"`，整个文件外层要有一对花括号。改完以后，让配置生效要做两步：

```shell
$ sudo systemctl daemon-reload
$ sudo systemctl restart docker
```

起不来就看 `journalctl -u docker -n 50 --no-pager`，报错一般会指出是哪一行；把 `daemon.json` 改回合法的 JSON 再重启。Docker Desktop 是在 Settings → Docker Engine 里改这段 JSON，点 Apply & Restart 时如果格式不对，它会直接弹错误提示，比 Linux 上温和一些。

### 实在不行：回到第 2 章重来

如果折腾了很久还是不通，最省时间的办法往往是干净地重来一遍：按 2.2 / 2.3 / 2.4 里的卸载步骤把 Docker 卸掉，删掉 `/etc/docker/daemon.json` 里自己加的配置，再重新装一次。注意**不要**随手删 `/var/lib/docker` 目录——本机所有的镜像、容器、数据卷都在里面，除非你确定里面没有要留的东西。

---

## B.2 拉不到镜像

「拉不到」大概是新手提问里占比最高的一类，但它其实是三类不同的问题：网络不通、名字或权限不对、镜像源失效或被限流。三类的报错长得完全不一样，先分清属于哪一类，能省掉一半时间。

![图B-3 拉不到镜像的三种情况：从报错里分出超时、名字与权限、镜像源失效三类，各给一条最直接的检查命令。](../images/figB-3-pull-fail.svg)

### 第一类：超时、连不上

报错里带 `TLS handshake timeout`、`i/o timeout`、`connection reset by peer`、`Client.Timeout exceeded` 这些词，意思是请求发出去半天没有回音，包根本没到仓库。先确认镜像源是不是真的生效了：

```shell
$ docker info
```

在输出里找 `Registry Mirrors:` 这一段，下面列着你的镜像源地址。没有这一段，就是没配上，或者配在了 Docker Desktop 里却没点 Apply & Restart。配好之后顺手看一眼源本身通不通：

```shell
$ curl -I https://docker.1ms.run
```

返回 `HTTP/2 200` 之类，说明这个源现在是活的；超时或连不上，就换一个源（2.6 节列了几个）。公共镜像源是社区在维护，**失效和限速是常态**，不是你的操作问题。

如果是在公司网络里，那可能要先过代理。Linux 上给守护进程配代理，写在 systemd 的 drop-in 文件里：

```shell
$ sudo mkdir -p /etc/systemd/system/docker.service.d
$ sudo tee /etc/systemd/system/docker.service.d/proxy.conf <<-'EOF'
[Service]
Environment="HTTP_PROXY=http://proxy.example.com:8080"
Environment="HTTPS_PROXY=http://proxy.example.com:8080"
Environment="NO_PROXY=localhost,127.0.0.1"
EOF
$ sudo systemctl daemon-reload
$ sudo systemctl restart docker
```

Docker Desktop 则在 Settings → Resources → Proxies 里填代理地址。

报错里如果出现 `lookup registry-1.docker.io: ... no such host`，那是 DNS 解析不到，和镜像源无关，检查一下系统的 DNS 设置。

### 第二类：名字写错，或者没有权限

```text
Error response from daemon: pull access denied for nginc, repository does not exist or may require 'docker login'
```

注意它的措辞：「不存在，或者需要登录」。仓库出于安全考虑不会告诉你到底是哪一种——否则谁都能拿它探测私有镜像存不存在。所以你要自己把两种可能都排查掉：名字是不是拼错了（上面这个例子里 `nginc` 就是 `nginx` 打错了）；标签是不是写错了，标签不对的报错通常是 `manifest for nginx:1.99 not found: manifest unknown`；拉的是不是别人的私有镜像，那要先 `docker login`（附录 C.1）。

官方镜像的写法是直接写名字，比如 `docker pull nginx`、`docker pull mysql:8.0`，前面**不带**用户名，也不带 `library/`。写成 `docker pull nginx/nginx` 是错的，这是新手很容易顺手打出来的一种。

### 第三类：镜像源失效或被限流

如果报错里出现了镜像源自己的域名，或者带 `429`、`toomanyrequests`、`You have reached your pull rate limit`，那是源的问题：要么这个源挂了、同步延迟了，要么是撞上了限流。Docker Hub 对拉取次数有额度限制，匿名用户额度最低，登录账号更高一些；具体数字官方会调整，看到这句话就是撞上了。办法是登录一下自己的账号，或者换一个源，两个都试试。

还有一条容易忽略：**镜像源只加速 Docker Hub（docker.io）的镜像**。拉私有仓库或者其他地址的镜像时，镜像源不参与，走的还是直连——这正是附录 C 要处理的问题。

### 顺带一提：架构不匹配

Mac 用 Apple Silicon 芯片时，偶尔会看到这样一句：

```text
no matching manifest for linux/arm64/v8 in the manifest list entries
```

意思是这个镜像只发布了 x86 版本的构建，没有 arm64 版本。多数常用镜像已经有双架构，换个版本或换官方镜像就好；实在要用，可以加 `--platform linux/amd64` 让它在模拟层里跑，能用，但会慢一些。

---

## B.3 容器起不来 / 端口访问不到

这两件事经常被混在一起说，其实完全是两个问题：一个是**容器没跑起来**，一个是**跑起来了，但从外面进不去**。查法不一样，先从 `docker ps -a` 的 `STATUS` 一列开始分。

![图B-4 两类问题分开查：左边按退出码判断容器为什么起不来，右边按顺序检查端口为什么访问不到。](../images/figB-4-exit-and-port.svg)

### 左边：容器起不来，先看 STATUS 和退出码

```shell
$ docker ps -a
CONTAINER ID   IMAGE     STATUS                     NAMES
a1b2c3d4e5f6   web       Exited (1) 2 minutes ago   web
```

`STATUS` 里的退出码，是程序退出时自己留下的「遗言」：

| 状态 | 含义 | 下一步 |
|------|------|--------|
| `Exited (0)` | 程序自己正常跑完了 | 前台命令本来就会退（比如 hello-world）；想让它常驻要加 `-d`，或者服务本身得是前台运行的 |
| `Exited (1)` | 程序报错退出了 | `docker logs 容器名` 看它说了什么 |
| `Exited (137)` | 被强行杀掉（SIGKILL） | 多半是内存不够被 OOM 了：<span v-pre><span v-pre>`docker inspect -f '{{.State.OOMKilled}}' 容器名`</span></span>，是 `true` 就给容器加内存（`-m 256m` 之类） |
| `Exited (143)` | 收到停止信号（SIGTERM），正常停下 | 通常是你敲了 `docker stop` 或 `docker compose down`，不是故障 |
| `Restarting` | 起来又退，退了又起 | `docker logs` 看每次退出的原因，多半是配置错了 |
| `Created` / `Paused` | 建好了还没启动，或者被暂停了 | `docker start` / `docker unpause` |

### 看日志：docker logs

大多数「起不来」的答案都在日志里：

```shell
$ docker logs --tail 50 web
```

`--tail 50` 是只看最后 50 行；想盯着滚动输出就加 `-f`，想只看最近十分钟就加 `--since 10m`。程序打到标准输出和标准错误的内容，都会被 `logs` 收进来。

如果 `logs` 里什么都没有：先确认程序是不是把日志写进了文件而不是打印到终端，这种情况要进容器去看（B.4 的 `exec`），或者用 `docker cp 容器名:/var/log/app.log .` 把文件拷出来（写法见 5.3）。另一种可能是程序在打印第一行之前就崩了，这时回到 `inspect` 看退出码和 `State`。

### 右边：容器在跑，端口却打不开

先确认容器真的是 `Up` 状态，再按下面的顺序一项项排查：

第一项，看 `docker ps` 的 `PORTS` 列。空着，说明启动时忘了写 `-p`，或者写在了镜像名后面（`-p` 要写在镜像名前面）；写的是 `127.0.0.1:8080->80/tcp`，那只有本机能访问。正确写法是 `0.0.0.0:8080->80/tcp`，`0.0.0.0` 代表主机所有网卡。`docker port web` 也能单独查映射。

第二项，看容器里服务监听在哪个地址。进容器执行：

```shell
$ docker exec -it web sh
# netstat -tlnp
```

（镜像里没有 `netstat` 就换 `ss -tlnp`）。如果程序监听的是 `127.0.0.1:80` 而不是 `0.0.0.0:80`，那外面开什么映射都进不来——问题在程序自己的启动参数里，不在 Docker。也可以先在容器里自测一下：`docker exec -it web wget -qO- http://localhost:80`，容器内能通、容器外不通，才说明是映射的问题。

第三项，主机端口是不是被别的程序占了。启动时如果报 `Bind for 0.0.0.0:8080 failed: port is already allocated`，就是它；换一个主机端口（`-p 8081:80`），或者 `lsof -i :8080` 看是谁占着。还要留意 `-p` 两侧的端口有没有写反——`-p 80:8080` 是把主机的 80 转给容器的 8080，写反了不会报错，只是怎么访问都不对。

第四项，防火墙和安全组。本机 `curl localhost:8080` 通、别的机器打不开，基本是这一项：Linux 主机的防火墙（`firewall-cmd --list-ports` 或 `ufw status`）和云服务器的安全组规则，都要放行你用的那个端口。

### 还有一种「假起来」

容器是 `Up`，日志里也没报错，但服务就是不好使。常见于把命令包了一层的启动方式，比如 `sh -c "..."`：最外层的主进程（比如那个 shell）还活着，里面真正该提供服务的进程已经退出了。遇到这种情况，`docker logs` 里一般能看到它的报错，`docker exec` 进去 `ps aux` 一看，那个服务的进程根本不在了。

---

## B.4 通用三板斧

前面三节是按症状对号入座。如果症状不典型，或者你想学的是「拿到一个陌生报错怎么自己查」，那就记住三个命令：`docker logs`、`docker inspect`、`docker exec`。它们不只是排错用的，也是理解容器最顺手的三扇窗户。

![图B-5 通用三板斧：logs 看程序说了什么，inspect 看 Docker 记下的状态与配置，exec 进去亲手验证。](../images/figB-5-three-tools.svg)

### ① docker logs：程序自己说的话

这是最先该看的，因为报错原文常常直接点出原因。

```shell
$ docker logs --tail 50 web      # 最后 50 行
$ docker logs -f web             # 实时跟着看
$ docker logs --since 10m web    # 只看最近 10 分钟
$ docker logs -t web             # 每行前面加上时间戳
```

要记住它只收**主进程**打到标准输出和标准错误的内容。程序如果把日志写进了文件，这里就是空的，得进去看（或者用 `docker cp` 拷出来，见 5.3）。

### ② docker inspect：Docker 记下的状态和配置

程序没说的，Docker 都记着。`docker inspect 容器名` 会输出一大段 JSON，一开始不用全看，按四段找：

- `State`：`Status`（running / exited）、`ExitCode`、`OOMKilled`、`StartedAt`、`FinishedAt`、`RestartCount`
- `Config`：`Image`、`Cmd`、`Env`（启动时给了哪些环境变量）、`User`
- `Mounts`：挂了哪些卷、挂到了容器里的哪里
- `NetworkSettings`：`Ports`（端口映射）、各个网络里的 `IPAddress`

直接敲 `docker inspect web` 翻起来累，可以用 `-f` 只取一个字段：

```shell
$ docker inspect -f '{{.State.Status}} exit={{.State.ExitCode}}' web
running exit=0
$ docker inspect -f '{{json .State}}' web
{"OOMKilled":false,"ExitCode":0,"Status":"running", ...}
```

排查「挂载对不对」「环境变量有没有传进去」「容器 IP 是多少」这类问题，比进容器里翻要快。

### ③ docker exec：进去亲手试

前两步还看不明白，就进容器里复现一遍：

```shell
$ docker exec -it web sh
# ls -l /etc/nginx/conf.d      # 配置文件挂进来了吗
# env                           # 环境变量对不对
# wget -qO- http://localhost    # 服务在不在听
# exit
```

这条命令有两个前提。一是容器得在**运行中**，退出了就 `docker start` 再进去，或者用下一条命令起一个新的临时容器；二是镜像里得有 shell，精简镜像（比如 distroless）进去会直接报 `executable file not found`。遇到没 shell 的镜像，可以换一个入口，用同一个镜像起一个临时容器：

```shell
$ docker run --rm -it --entrypoint sh nginx:alpine
```

`--entrypoint sh` 是把镜像原来的启动命令换成 shell，`--rm` 是退出就删掉这个临时容器。它进去的**不是你原来那个容器**，原来的挂载和环境变量当然也不在——这一点心里要有数。

从交互 shell 里 `exit` 出来不会影响原来的容器，它只是关掉了你临时开的那扇门。

### 什么时候用哪个

| 你想知道 | 先敲 |
|---------|------|
| 程序报错了吗、报了什么 | `docker logs` |
| 容器为什么没起来 | `docker ps -a` + `docker inspect`（看 `State`） |
| 端口映射成功了吗 | `docker ps`、`docker port`、`docker inspect`（看 `Ports`） |
| 环境变量、启动命令对不对 | `docker inspect`（看 `Config`） |
| 配置文件、数据文件在不在 | `docker exec` + `ls` |
| 资源占用、磁盘被谁吃了 | `docker stats --no-stream`、`docker system df` |

### 三板斧之后

看完三板斧还是没头绪，有三条路可以走。一是把报错原文整段复制出来搜索，这种问题大概率有人遇到过；二是换官方镜像做一次最小复现，比如 `docker run --rm -it nginx:alpine sh` 是不是正常，以此排除「是我自己的镜像有问题」；三是把 `docker version` 和 `docker info` 的输出看一遍，确认环境本身没问题。

最后说一个很多人忍不住的做法：**删掉重来**。`docker rm -f web` 再重新 `run`，或者 `docker compose down` 再 `up`，确实能解决一部分「状态被改乱了」的问题，而且数据在数据卷里不会丢（除非你用了 `down -v`）。但删之前最好先把 `logs` 和 `inspect` 看一眼，把原因记下来——不然下次换一台机器，同一个坑还会踩一遍。

---

到这里，这本附录的四个小节就走完了。常见的问题逃不出「没起来」「拉不到」「进不去」这三类，再加上三板斧，绝大多数报错都能自己定位。真正遇到查不动的，把报错原文、`docker version` 和 `docker info` 的输出放到一起看，答案往往就在里面。
