# 附录 A  命令速查表

正文里出现过的命令都收在这里，按「想做的事」分组，忘了哪条翻到对应小节看一眼就行。每条命令的来龙去脉在正文里，这里只留格式、常用写法和容易踩的点；查不到的用法，在命令后面加 `--help` 让它自己列出来，比如 `docker run --help`、`docker compose up --help`。

几个统一约定：

- 示例沿用正文里的名字：nginx 用 `nginx:1.27`，MySQL 用 `mysql:8.0`，容器名用 `web`、`db`，自定义网络用 `mynet`，数据卷用 `mydata`。
- `docker` 开头的命令假设当前用户已经在 `docker` 组里（2.2 节）；`systemctl` 开头的系统命令需要加 `sudo`。
- `docker images` 和 `docker image ls`、`docker rmi` 和 `docker image rm`、`docker ps` 和 `docker container ls`、`docker rm` 和 `docker container rm` 是等价的两种写法。正文统一用短的那种，别处看到长的知道是一回事。

## A.1 服务与整体信息

Linux 上 Docker 是 systemd 管理的一个服务；macOS 和 Windows 上由 Docker Desktop 负责启停，没有下面这些 `systemctl` 命令。

| 想做什么 | 命令 | 说明 |
|---------|------|------|
| 看客户端和守护进程版本 | `docker version` | `Client`、`Server` 两段都在才算正常 |
| 看 Docker 整体信息 | `docker info` | 镜像源、存储位置、容器数量等 |
| 确认装好能跑 | `docker run --rm hello-world` | 第 2 章的安装验证 |
| 启动服务 | `sudo systemctl start docker` | |
| 停止服务 | `sudo systemctl stop docker` | 停掉后 `docker ps` 会连不上守护进程 |
| 重启服务 | `sudo systemctl restart docker` | 改完 `daemon.json` 后用它生效 |
| 设置开机自启 | `sudo systemctl enable docker` | |
| 看服务状态 | `sudo systemctl status docker` | 起不来时看 `Active` 一行 |

`docker version` 只有 `Client` 没有 `Server`，或者服务启动失败时，按附录 B.1 往下查。

## A.2 镜像

| 想做什么 | 命令 | 说明 |
|---------|------|------|
| 搜镜像 | `docker search mysql` | 优先带 `[OK]` 的官方镜像，再看 STARS |
| 拉镜像 | `docker pull nginx:1.27` | 不写标签默认 `latest` |
| 看本地镜像 | `docker images` | 等价于 `docker image ls` |
| 看镜像详情 | `docker inspect nginx:1.27` | 返回一段 JSON |
| 看镜像的分层历史 | `docker history nginx:1.27` | 每一行对应 Dockerfile 里的一层 |
| 给镜像起别名 | `docker tag nginx:1.27 my-nginx:v1` | 只多一个名字，不复制镜像 |
| 删镜像或标签 | `docker rmi my-nginx:v1` | 有容器在用会拒绝；标签全摘掉才删数据 |
| 存成 tar 文件 | `docker save -o nginx.tar nginx:1.27` | 保留分层和标签，搬镜像常用 |
| 从 tar 文件装回 | `docker load -i nginx.tar` | |
| 看各类资源占用 | `docker system df` | 镜像、容器、卷、构建缓存各占多少 |
| 清悬空镜像 | `docker image prune` | 只清没有标签、没人引用的中间层 |
| 清所有没被容器用的镜像 | `docker image prune -a` | 范围大，先 `docker images` 看一眼 |

`docker rmi` 只摘标签和连数据一起删的区别看 4.7 节；`save`/`load` 和 `export`/`import` 的区别看 4.6、5.5 两节。

## A.3 容器

### 创建并运行

格式是 `docker run [参数] 镜像 [命令]`。镜像后面跟的「命令」会覆盖镜像自带的启动命令。

| 常用参数 | 作用 | 例子 |
|---------|------|------|
| `-d` | 后台运行，返回容器 ID | `-d` |
| `-p` | 端口映射，格式 `主机端口:容器端口` | `-p 8080:80` |
| `--name` | 给容器起名 | `--name web` |
| `-it` | 交互式终端，通常和 `/bin/bash`、`sh` 一起用 | `-it` |
| `--rm` | 容器停止后自动删除 | `--rm` |
| `-v` | 挂载数据卷或主机目录 | `-v mydata:/var/lib/mysql` |
| `-e` / `--env` | 设置环境变量 | `-e MYSQL_ROOT_PASSWORD=123456` |
| `--network` | 指定网络或网络模式 | `--network mynet` |
| `--restart` | 退出后的重启策略 | `--restart always` |
| `-u` | 指定运行用户 | `-u 1000` |
| `--dns` | 指定容器用的 DNS，默认和宿主机一致 | `--dns 8.8.8.8` |
| `--entrypoint` | 覆盖镜像的启动入口 | `--entrypoint sh` |

```shell
# 后台运行 nginx，主机 8080 映射到容器 80
$ docker run -d --name web -p 8080:80 nginx:1.27

# 交互式跑一个一次性容器，退出即删
$ docker run --rm -it alpine sh

# 起一个 MySQL，挂数据卷、加入自定义网络、设置环境变量
$ docker run -d --name db --network mynet -e MYSQL_ROOT_PASSWORD=123456 -v mydata:/var/lib/mysql mysql:8.0

# 临时换个入口进镜像看一眼（镜像自带入口不支持 shell 时）
$ docker run --rm -it --entrypoint sh nginx:alpine
```

各参数的详细解释在 5.1 节，`-p` 的完整写法在 6.4 节，`-v` 在 6.2、6.3 节，`--network` 在 6.5、6.6 节。

### 看容器

| 想做什么 | 命令 |
|---------|------|
| 看正在运行的容器 | `docker ps` |
| 看所有容器（包括已停止的） | `docker ps -a` |
| 只看容器 ID | `docker ps -q`（运行中）、`docker ps -aq`（全部） |
| 看最近创建的一个 | `docker ps -l` |
| 看端口映射 | `docker port web` |
| 看日志 | `docker logs web` |
| 实时跟踪日志 | `docker logs -f web` |
| 只看最后 50 行并跟踪 | `docker logs --tail 50 -f web` |
| 看完整配置 | `docker inspect web` |
| 只看某一项 | <span v-pre><span v-pre>`docker inspect -f '{{.State.Status}}' web`</span></span> |
| 看资源占用（实时刷新） | `docker stats` |
| 看一次资源占用就退出 | `docker stats --no-stream` |
| 只看某个容器的资源占用 | `docker stats --no-stream web` |

`inspect` 里常用的字段：`State.Status` 看状态，`State.ExitCode` 看退出码，`Config.Env` 看环境变量，`Mounts` 看挂载，`NetworkSettings.Ports` 看端口映射。

### 进入容器与拷贝文件

| 想做什么 | 命令 |
|---------|------|
| 进入容器（镜像里有 bash） | `docker exec -it web /bin/bash` |
| 进入容器（alpine 等只有 sh） | `docker exec -it web /bin/sh` |
| 不进去，执行一条命令 | `docker exec web ls /usr/share/nginx/html` |
| 把文件从容器拷到主机 | `docker cp web:/etc/nginx/nginx.conf .` |
| 把文件从主机拷进容器 | `docker cp ./index.html web:/usr/share/nginx/html/` |

`exec` 只能对正在运行的容器用；从里面 `exit` 只是结束这次开的进程，容器本身照常运行。进容器改的文件写在可写层里，容器 `rm` 之后就没了——要留下就用数据卷（第 6 章）。

### 启停与删除

| 想做什么 | 命令 | 说明 |
|---------|------|------|
| 停止容器 | `docker stop web` | 先发 SIGTERM，10 秒不停再发 SIGKILL |
| 改等待时间 | `docker stop -t 30 web` | 等 30 秒再强杀 |
| 启动已停止的容器 | `docker start web` | 数据还在 |
| 重启容器 | `docker restart web` | 先停再启同一个容器 |
| 强制结束 | `docker kill web` | 直接发 SIGKILL |
| 删除已停止的容器 | `docker rm web` | |
| 强制删除运行中的容器 | `docker rm -f web` | 停止和删除一步完成 |
| 删除容器并删掉它的匿名卷 | `docker rm -v web` | 命名卷不受影响 |
| 清理所有已停止的容器 | `docker container prune` | 执行前会确认 |

批量操作前，先用 `docker ps -aq` 确认会作用到哪些容器：

```shell
# 先看清楚
$ docker ps -q                        # 正在运行的容器 ID
$ docker ps -aq                       # 所有容器 ID，包括已停止的
$ docker ps -aq -f status=exited      # 只筛已停止的容器

# 常见批量操作
$ docker stop $(docker ps -q)                      # 停止所有正在运行的容器
$ docker start $(docker ps -aq -f status=exited)   # 启动所有已停止的容器
$ docker rm $(docker ps -aq -f status=exited)      # 删除所有已停止的容器
$ docker rm -f $(docker ps -aq)                    # 删除所有容器（包括运行中的，谨慎）
$ docker container prune                           # 清理已停止的容器，逐个确认
```

### 导出与导入

| 想做什么 | 命令 |
|---------|------|
| 把容器导出成 tar 文件 | `docker export -o web.tar web` |
| 把 tar 文件导入成镜像 | `docker import web.tar my-web:v1` |

`export` 只打包文件系统，环境变量、启动命令、端口映射都不在里面；导入出来的镜像只有一层，跑的时候要自己补启动命令：`docker run -d -p 8081:80 my-web:v1 nginx -g 'daemon off;'`。搬镜像优先用 `save` / `load`。

## A.4 数据卷与绑定挂载

数据卷的命令都是 `docker volume <动作>`：

| 想做什么 | 命令 |
|---------|------|
| 建一个卷 | `docker volume create mydata` |
| 看有哪些卷 | `docker volume ls` |
| 看卷的详情（含主机上的位置） | `docker volume inspect mydata` |
| 删一个卷 | `docker volume rm mydata` |
| 清理没在用的卷 | `docker volume prune`（默认只清匿名卷），`docker volume prune -a`（连没用的命名卷一起清） |

挂载写在 `docker run` 的 `-v` 里，冒号左边是卷名或主机路径，右边是容器里的路径：

| 写法 | 含义 |
|------|------|
| `-v mydata:/var/lib/mysql` | 把命名卷 `mydata` 挂到容器的 `/var/lib/mysql` |
| `-v "$(pwd)/html:/usr/share/nginx/html"` | 绑定挂载：把主机当前目录下的 `html` 挂进容器 |
| `-v "$(pwd)/nginx.conf:/etc/nginx/nginx.conf:ro"` | 只读挂载，容器只能读不能改 |
| `-v /var/lib/mysql` | 只写容器路径：自动建一个匿名卷挂上去 |

```shell
# 数据卷挂载：删了容器重建，数据还在
$ docker run -d --name web -p 8080:80 -v mydata:/usr/share/nginx/html nginx:1.27
$ docker rm -f web
$ docker run -d --name web -p 8080:80 -v mydata:/usr/share/nginx/html nginx:1.27
```

绑定挂载和匿名卷的几个坑：绑定挂载会盖掉容器里原来的内容，主机路径写错不会报错而是被当成空目录，权限对不上会报错。`docker volume rm` 删卷前要先删掉正在用它的容器。细节在 6.2、6.3 两节。

## A.5 网络与端口

### 网络

| 想做什么 | 命令 |
|---------|------|
| 建一个自定义网络 | `docker network create mynet` |
| 看有哪些网络 | `docker network ls` |
| 看网络里有哪些容器 | `docker network inspect mynet` |
| 删一个网络 | `docker network rm mynet`（先用 `docker rm` 删掉用它的容器） |
| 清理没在用的网络 | `docker network prune` |
| 启动容器时加入网络 | `docker run -d --name db --network mynet mysql:8.0` |
| 验证同网络能按名字互访 | `docker run --rm --network mynet busybox nslookup db` |

`--network` 除了填自定义网络名，也能填三种内置模式：

| 写法 | 含义 |
|------|------|
| `--network bridge` | 默认模式，容器有独立的内网 IP |
| `--network host` | 直接用宿主机网络，Linux 上原生支持 |
| `--network none` | 只有回环接口，不能和外面通信 |
| `--network mynet` | 自定义网络，同一个网络里的容器可以按名字互访 |

### 端口映射

写在 `docker run` 的 `-p` 里，冒号左边是主机端口，右边是容器端口：

| 写法 | 含义 |
|------|------|
| `-p 8080:80` | 主机 8080 转到容器 80，最常用 |
| `-p 80:80` | 主机 80 转到容器 80 |
| `-p 127.0.0.1:8080:80` | 只绑定主机本机的 127.0.0.1，外部访问不到 |
| `-p 8080:80/udp` | 走 UDP 协议（默认 TCP） |
| `-P`（大写） | 把镜像里 `EXPOSE` 声明的端口全部随机映射到主机 |

```shell
# 启动时映射，启动后确认
$ docker run -d --name web -p 8080:80 nginx:1.27
$ docker ps                  # PORTS 列显示 0.0.0.0:8080->80/tcp
$ docker port web            # 单独查映射：80/tcp -> 0.0.0.0:8080

# 映射没错但打不开时，按顺序查
$ docker logs web            # 服务有没有起来、监听在哪个端口
$ docker exec -it web sh     # 进去确认程序监听的地址是不是 0.0.0.0
$ lsof -i :8080              # Linux / macOS 查主机端口被谁占了
```

容器之间互访走内部网络，不需要写 `-p`；`-p` 只给容器外面访问用。检查清单在 6.4 节和附录 B.3。

## A.6 构建镜像与 Dockerfile

### docker build

| 想做什么 | 命令 | 说明 |
|---------|------|------|
| 构建镜像并起名 | `docker build -t my-web:1.0 .` | 最后的点表示构建上下文是当前目录 |
| 指定 Dockerfile 位置 | `docker build -t my-web -f docker/Dockerfile.prod .` | 文件名不叫 `Dockerfile` 时用 |
| 不用缓存重建 | `docker build --no-cache -t my-web:1.0 .` | 每条指令都重新执行 |
| 传构建时的参数 | `docker build --build-arg NODE_VERSION=18 -t my-node-app .` | 配合 Dockerfile 里的 `ARG` |
| 看镜像每一层的来源 | `docker history my-web:1.0` | 排查镜像为什么这么大时用 |

构建上下文是命令最后那个目录，`COPY`、`ADD` 只能读这个目录里的文件；`.dockerignore` 可以把用不到的文件排除掉，减小传输量。

### Dockerfile 入门七个指令

| 指令 | 作用 | 例子 |
|------|------|------|
| `FROM` | 指定基础镜像，放在第一行 | `FROM nginx:1.27` |
| `RUN` | 构建时执行命令，每条产生一层 | `RUN apt-get update && apt-get install -y curl` |
| `COPY` | 把构建上下文里的文件复制进镜像 | `COPY . /app` |
| `WORKDIR` | 设置之后命令所在的工作目录 | `WORKDIR /app` |
| `ENV` | 设置环境变量，构建和运行都有效 | `ENV NODE_ENV=production` |
| `EXPOSE` | 声明容器监听哪个端口，本身不做映射 | `EXPOSE 80` |
| `CMD` | 容器启动时的默认命令，会被 `docker run` 后面的命令覆盖 | `CMD ["nginx", "-g", "daemon off;"]` |

### 另外十个遇到再查

| 指令 | 作用 | 例子 |
|------|------|------|
| `ENTRYPOINT` | 固定入口，`docker run` 后面的命令变成它的参数 | `ENTRYPOINT ["python", "app.py"]` |
| `ARG` | 构建时的变量，可用 `--build-arg` 覆盖 | `ARG NODE_VERSION=20` |
| `ADD` | 复制文件；本地压缩包自动解压，URL 只下载不解压 | `ADD project.tar.gz /app` |
| `VOLUME` | 声明挂载点，运行时自动配一个匿名卷 | `VOLUME /data` |
| `USER` | 之后的指令以哪个用户运行 | `USER appuser` |
| `LABEL` | 给镜像加说明信息，`docker inspect` 能看到 | `LABEL version="1.0"` |
| `HEALTHCHECK` | 定期检查容器是否健康，返回 0 算健康 | `HEALTHCHECK --interval=30s CMD curl -f http://localhost/` |
| `SHELL` | 换掉 `RUN`、`CMD`、`ENTRYPOINT` 默认用的 shell | `SHELL ["/bin/bash", "-c"]` |
| `ONBUILD` | 留给以它为 `FROM` 的子镜像触发 | `ONBUILD RUN npm install` |
| `STOPSIGNAL` | 改 `docker stop` 先发的信号 | `STOPSIGNAL SIGQUIT` |

多阶段构建（7.6 节）用的也是这几条指令：写多个 `FROM ... AS 名字`，后面的阶段用 `COPY --from=名字` 取前一个阶段的产物，默认只保留最后一个阶段的结果。

## A.7 Compose

Compose 是 Docker 的插件，命令形式是 `docker compose <子命令>`（中间是空格）。所有子命令都要在 `compose.yaml` 所在目录里执行，不在那个目录时用 `-f` 指定文件。指定服务时写的是**服务名**（`compose.yaml` 里 `services:` 下面的名字），不是容器名。

| 想做什么 | 命令 | 说明 |
|---------|------|------|
| 确认有没有装 Compose | `docker compose version` | 能打印版本号就正常 |
| 启动整套服务 | `docker compose up -d` | 后台运行，镜像本地没有会先拉 |
| 重新构建再启动 | `docker compose up -d --build` | 改了 Dockerfile 或代码后用 |
| 前台启动看日志 | `docker compose up` | 按 `Ctrl + C` 会停掉并移除容器 |
| 看各服务状态 | `docker compose ps` | 看是否 `Up`、有没有 `healthy` |
| 看所有服务日志 | `docker compose logs -f` | 实时跟随，`Ctrl + C` 退出 |
| 只看某个服务的日志 | `docker compose logs -f web` | 只看最后 50 行：`docker compose logs --tail 50 db` |
| 只构建不启动 | `docker compose build` | 加服务名只构建一个：`docker compose build web` |
| 重启服务 | `docker compose restart` | 加服务名只重启一个 |
| 停止但不删除容器 | `docker compose stop` / `docker compose start` | 临时暂停，容器原样还在 |
| 进某个服务里敲命令 | `docker compose exec web bash` | 等价于对该容器 `docker exec` |
| 检查配置文件 | `docker compose config` | 打印最终生效的配置，顺便校验语法 |
| 停止并删除容器和网络 | `docker compose down` | 命名卷保留，数据还在 |
| 连卷一起删 | `docker compose down -v` | 数据全没，**确认再敲** |
| 不在项目目录时指定文件 | `docker compose -f /path/compose.yaml up -d` | |

改了 `compose.yaml` 之后用 `docker compose up -d` 让配置生效，它会识别变化并重建容器；`restart` 不会按新配置重建。服务名互访、依赖顺序、健康检查这些配置写在 8.3 节和第 9 章。

## A.8 清理与磁盘占用

先看空间被谁占了：

```shell
$ docker system df
```

再按要清理的对象选命令。`prune` 类命令都会先弹确认，但看清楚再按 `y`：

| 清理对象 | 命令 | 会删掉什么 |
|---------|------|-----------|
| 已停止的容器 | `docker container prune` | 所有 `Exited` 状态的容器 |
| 悬空镜像 | `docker image prune` | 没有标签、没人引用的中间层 |
| 未使用的镜像 | `docker image prune -a` | 所有没被任何容器使用的镜像 |
| 未使用的卷 | `docker volume prune` | 默认只清未被使用的匿名卷 |
| 未使用的卷（含命名卷） | `docker volume prune -a` | 连没被使用的命名卷一起清 |
| 未使用的网络 | `docker network prune` | 没有容器在用的自定义网络 |
| 多类一起清 | `docker system prune` | 已停止容器、悬空镜像、未用网络、构建缓存 |
| 多类一起清（范围更大） | `docker system prune -a` | 再加上所有没被容器使用的镜像 |
| 再加未使用的匿名卷 | `docker system prune -a --volumes` | 在上一行基础上再清匿名卷 |

有几条要特别小心：

- **`-a` 和 `--volumes` 这类参数，范围比不带它们大得多**。敲之前先 `docker ps -a`、`docker images`、`docker volume ls` 对一遍，确认里面没有还要用的东西。
- **数据卷里的数据不随容器删除而消失，但卷本身也会被清理命令删掉**。`docker volume prune -a`、`docker compose down -v` 都会连卷一起删，重要数据先备份——第 9 章的 `mysqldump` 就是一个例子。
- **不要直接删 `/var/lib/docker`**。镜像、容器、卷都在这个目录里，整目录删掉等于把 Docker 的数据全部清空，而且容易把 Docker 本身弄到起不来。

常用的删除命令还有：`docker rm` 删容器、`docker rmi` 删镜像、`docker volume rm` 删指定卷、`docker network rm` 删指定网络；具体区别分别在第 4、5、6 章。命令报错或容器起不来时，翻附录 B；镜像命名、推送和私有仓库，翻附录 C。
