# 附录 C  私有镜像仓库

> 镜像建好之后放在哪？怎么分享给别人？这一部分讲 Docker Hub 的登录、推送与拉取，以及怎么在自己服务器上搭一个私有仓库。
> 属于选学内容：只在本机学 Docker 可以先跳过，等需要把镜像分享给别的机器时再回来查。

第 4 章提过，镜像可以 `docker save` 成 tar 文件，拷到别的机器再用 `docker load` 装回去。那是「U 盘拷贝」的路子，偶尔搬一两次还行，镜像一多、版本一更新就受不了。更常规的做法是把镜像推进**镜像仓库**：本机 `docker push` 上去，别的机器 `docker pull` 下来，中间不用人搬。

仓库分两种。公共的是 Docker Hub，谁注册谁用（C.1）；自己搭的叫私有仓库，放在内网也能跑（C.2、C.3）。动手之前，先学会读镜像名——仓库的很多事情，其实都写在这个名字里。

![图C-1 镜像名的结构：仓库地址、用户名、镜像名、标签各管一件事；推上去之后，别的机器才能拉下来。](../images/figC-1-image-name.svg)

一串镜像名最多有四段，中间用 `/` 和 `:` 分开：

- `nginx:1.27`：没写仓库地址，默认去 Docker Hub（`docker.io`）；没写用户名，说明是官方镜像。
- `itcharge/blog:1.0`：写了用户名，去 Docker Hub 上这个用户的仓库里找。
- `192.168.1.10:5000/team/blog:v2`：最前面是仓库地址，去这台服务器上找，不再走 Docker Hub；后面的 `team` 是仓库里的路径。

顺带把两个容易混的词说清楚：**registry** 是那台提供存取服务的服务器，比如 Docker Hub，或者你亲手搭的那个；**repository** 是服务器里某个镜像的「抽屉」，同一个抽屉里放着不同标签的版本。平时说「镜像仓库」，两个意思都带一点，不影响使用。

---

## C.1 Docker Hub

Docker Hub 是 Docker 官方的公共镜像仓库，你前面拉过的 `nginx`、`mysql`、`registry` 都来自这里。它同时提供一个账号体系：注册之后，你可以在上面存放自己的镜像，也能把别人推上去的镜像拉下来。

### 登录与登出

在 hub.docker.com 注册一个账号（用户名会在镜像名里出现，起个短一点的），然后在终端里登录：

```shell
$ docker login
Login with your Docker ID to push and pull images from Docker Hub. If you don't have a Docker ID, head over to https://hub.docker.com to create one.
Username: your_username
Password:
Login Succeeded
```

注意 `Password:` 后面敲键盘是**不会显示任何字符**的，包括星号，输完直接回车就行。登录成功之后，凭据会存在 `~/.docker/config.json` 里（桌面版有时交给系统的凭据管理器保存），这个文件不要提交到代码仓库里去。用完想退出，敲 `docker logout`。

![图C-2 Docker Hub 推拉的完整四步：登录、打标签、推送、换台机器拉取，以及三个容易踩的点。](../images/figC-2-dockerhub-flow.svg)

### 先打标签：镜像名要带上你的用户名

本地做好的镜像，名字是随便起的，比如 7.5 节里的 `blog:local`。它的名字里没有用户名，Docker 不知道要推到谁的账号下，所以推送之前要先改名——用 `docker tag`：

```shell
$ docker tag blog:local yourname/blog:1.0
```

`tag` 的规则是：**目标名字必须是 `你的用户名/镜像名:标签`**。改完以后 `docker images` 里会多出一行，和原来那行共用同一个 IMAGE ID——这说明 `tag` 只是在同一个镜像上多贴了一张标签，并没有复制一份，也不占额外空间。第 4.5 节说的「贴标签」，用在这里正好。

标签怎么写随你，常见的有版本号（`1.0`、`v2`）、日期（`2026-12-21`）、git 提交的短哈希。要避开的是「一直用同一个标签」：每次推同一个标签，旧镜像会被新镜像顶掉，想回退就找不到旧版本了。

### 推送

```shell
$ docker push yourname/blog:1.0
The push refers to repository [docker.io/yourname/blog]
5f70bf18a086: Pushed
...
1.0: digest: sha256:9c1f... size: 1571
```

输出是一层一行：已经存在于仓库里的层显示 `Layer already exists`，新传上去的显示 `Pushed`；最后那行 `digest` 是这个镜像内容的指纹。第一次推要全部上传，之后改了哪一层就只传哪一层。

如果看到这样一句：

```text
denied: requested access to the resource is denied
```

九成是名字没带用户名，或者名字里的用户名和你登录的账号对不上。回到上一步检查 `docker tag` 的目标名字。

### 换台机器拉下来

```shell
$ docker pull yourname/blog:1.0
$ docker run -d -p 8080:80 yourname/blog:1.0
```

公开镜像，对方不登录也能拉；拉下来之后 `docker run` 用法和本地镜像一模一样。标签写错了会报 `manifest unknown`，把标签对照着 Hub 页面核对一下。

### 几个要知道的规则

- **推上去默认是公开的**，谁拿到名字都能拉。不想公开就在 Hub 上建一个私有仓库再推；免费账号的私有仓库数量有限额。
- **拉取有限流**。Docker Hub 对匿名用户的拉取次数限制最严，登录账号高一些，撞上了会看到 `toomanyrequests` 或 `429`，等一会儿或者登录一下就好了。
- **仓库名必须小写**。名字里出现大写字母会直接报 `invalid reference format: repository name must be lowercase`。
- **在网页上删镜像，本地不受影响**。在 Hub 页面删掉一个 tag，别的机器就拉不到了，但你本机的镜像还在；反过来 `docker rmi` 也只删本地。

---

## C.2 在本机搭一个私有仓库

有些镜像不方便放到公网——公司内部项目、带配置的镜像、体积特别大的交付物；有些环境干脆连不上 Docker Hub，比如机房内网。这时候可以在自己机器上跑一个仓库。Docker 官方提供了一个叫 `registry` 的镜像，跑起来就是一个完整的镜像仓库服务。

### 起一个 registry 容器

```shell
$ docker pull registry:2
$ docker run -d --name my-registry -p 5000:5000 \
    -v /data/registry:/var/lib/registry \
    registry:2
```

三个参数各有分工。`--name my-registry` 给容器起个名字，后面好引用；`-p 5000:5000` 把容器的 5000 端口映射到主机的 5000 端口，仓库服务默认就在容器里的 5000 端口上等着；`-v /data/registry:/var/lib/registry` 把主机的 `/data/registry` 目录挂到容器里存数据的位置——这一步不能省。

为什么不能省？第 6 章讲过容器可写层的道理：镜像的数据全写在容器的 `/var/lib/registry` 里，不挂出来，哪天这个容器被删掉、重建，仓库里的镜像就一起没了。主机上的 `/data/registry` 不存在也没关系，Docker 会自动建好。

![图C-3 本机仓库：你的电脑把镜像 push 进 my-registry 容器，数据实际落在主机的 /data/registry 目录；查仓库内容用的是 Registry 自带的 HTTP 接口。](../images/figC-3-local-registry.svg)

### 验证仓库起来了

```shell
$ docker ps
CONTAINER ID   IMAGE        COMMAND                 PORTS                    NAMES
a1b2c3d4e5f6   registry:2   "/entrypoint.sh /e..."  0.0.0.0:5000->5000/tcp   my-registry
```

`registry` 这个镜像没有网页界面可以点，要看仓库里有什么，得调它的 HTTP 接口。/v2/ 是它的接口前缀，`_catalog` 能列出仓库里所有镜像：

```shell
$ curl http://localhost:5000/v2/_catalog
{"repositories":[]}
```

空仓库返回一个空列表，就说明它已经正常工作了。

### 推一个镜像进去

拿手里现成的 `nginx:alpine` 来试。推送前按图 C-1 的规则改个名，让仓库地址 `localhost:5000` 打头：

```shell
$ docker tag nginx:alpine localhost:5000/my-nginx:v1
$ docker push localhost:5000/my-nginx:v1
The push refers to repository [localhost:5000/my-nginx]
...
v1: digest: sha256:1a2b... size: 1571
```

这回 `my-nginx` 前面不需要再带用户名——它已经带了仓库地址，第一段 `localhost:5000` 就告诉 Docker「去这台机器上找」。推完再查，仓库里就有东西了：

```shell
$ curl http://localhost:5000/v2/_catalog
{"repositories":["my-nginx"]}
$ curl http://localhost:5000/v2/my-nginx/tags/list
{"name":"my-nginx","tags":["v1"]}
```

第二条接口是查某个镜像有哪些标签的，URL 里用 `/` 分隔镜像名和 `tags/list`，和镜像名本身的层级对得上。

### 拉回来验证

把本地的标签删掉，再从私有仓库拉一次，看它是不是真的存在仓库里：

```shell
$ docker rmi localhost:5000/my-nginx:v1
$ docker pull localhost:5000/my-nginx:v1
```

拉回来之后 `docker images` 里又有了这个镜像，而且这次是从本机 5000 端口上下载的，和 Docker Hub 没有关系。

### 为什么本机不用配证书

看到这里你可能想问：不是说 Docker 默认只认 HTTPS 吗？怎么本机推得这么顺？因为 Docker 把 `localhost` 和 `127.0.0.1` 当成了安全地址，允许明文通信——反正流量也出不了这台机器。一旦换成别的机器的 IP 或域名，这道「免检」就没有了，这也是 C.3 要处理的事情。

### 仓库数据长什么样

主机上的 `/data/registry` 里，`/data/registry/docker/registry/v2/repositories/` 下能看到 `my-nginx` 这个目录，镜像的每一层放在旁边的 `blobs` 里。升级或者重建仓库容器都没关系：`docker rm -f my-registry`，再用同样的 `-v` 参数起一个新容器，镜像一个不少。想备份仓库，把整个 `/data/registry` 目录打包拷走就行。

---

## C.3 让仓库能被远程访问

C.2 的仓库只在本机好使。把另一台机器指过来时，通常会撞上这样一句报错：

```text
Error response from daemon: Get "https://10.0.0.5:5000/v2/": http: server gave HTTP response to HTTPS client
```

这句话翻译过来是：Docker 拿着 HTTPS 去敲门，仓库却用 HTTP 回话，两边对不上。要让它用起来，得依次过三道关：**网络通、信得过、有权限**。

![图C-4 远程访问的三道关：网络放行、信任（HTTPS 或显式信任）、认证，以及每一关对应的动作。](../images/figC-4-remote-access.svg)

### 第一关：让网络通

先在「仓库服务器」上按 C.2 的方式把仓库跑起来（`-p 5000:5000` 不要漏），然后放行 5000 端口。云服务器去控制台的安全组里加一条 TCP 5000 的入站规则；主机自己的防火墙也要开，firewalld 用 `sudo firewall-cmd --add-port=5000/tcp --permanent && sudo firewall-cmd --reload`，ufw 用 `sudo ufw allow 5000/tcp`。

然后在另一台机器上测一下，这一步不看 Docker，只看网络：

```shell
$ curl http://10.0.0.5:5000/v2/_catalog
{"repositories":[]}
```

能返回这样的 JSON，说明网络这一关过了。如果 curl 也连不上，先别动 Docker，检查 IP 有没有写错、安全组和防火墙有没有放行。

### 第二关：让 Docker 信任这个地址

网络通了，Docker 还是不肯直接用，因为它默认只跟 HTTPS 的仓库说话（本机 localhost 除外）。两种办法让它放心。

**内网、测试用：显式信任这个地址。** 在客户端（也就是要推拉的那台机器）的 `daemon.json` 里加一行 `insecure-registries`：

```json
{
  "registry-mirrors": ["https://docker.1ms.run"],
  "insecure-registries": ["10.0.0.5:5000"]
}
```

Linux 上改 `/etc/docker/daemon.json`，Docker Desktop 在 Settings → Docker Engine 里改。注意原来的 `registry-mirrors` 要保留，两个字段写在同一个 JSON 对象里，别直接覆盖掉。

改完必须重启才生效：

```shell
$ sudo systemctl daemon-reload
$ sudo systemctl restart docker
```

Docker Desktop 点 Apply & Restart。重启后用 `docker info` 验证，输出里应该有这一段：

```text
 Insecure Registries:
  10.0.0.5:5000
```

有了它，`docker push 10.0.0.5:5000/my-nginx:v1` 就能直接走 HTTP 了。

**正式一点：给它配证书，走 HTTPS。** 这就是下一小节的内容。

### 第三关：加一把锁

`registry:2` 默认不设防，能连上的人都能往里推镜像，甚至能推一个同名的覆盖掉你的镜像。给它加一道用户名密码：用 `htpasswd` 生成一份凭据文件，挂在容器里，再用环境变量告诉 registry 去校验。

先生成凭据文件。Linux 上装一下 `htpasswd` 工具（Ubuntu / Debian 是 `sudo apt-get install -y apache2-utils`，Fedora / RHEL / 新版本 CentOS 用 `sudo dnf install -y httpd-tools`），然后：

```shell
$ mkdir -p auth
$ htpasswd -Bbn testuser '你的密码' > auth/htpasswd
```

不想在宿主机装软件也行，借 `httpd` 镜像里的 `htpasswd` 跑一下：

```shell
$ docker run --rm --entrypoint htpasswd httpd:2 -Bbn testuser '你的密码' > auth/htpasswd
```

`-B` 指定 bcrypt 加密（registry 只认这种），`-b` 表示密码从命令行读，少写一个 `n` 就会在终端里交互让你输密码。

然后带上认证参数重新起仓库：

```shell
$ docker run -d --name my-registry -p 5000:5000 \
    -v /data/registry:/var/lib/registry \
    -v $(pwd)/auth:/auth \
    -e REGISTRY_AUTH=htpasswd \
    -e REGISTRY_AUTH_HTPASSWD_REALM="Registry Realm" \
    -e REGISTRY_AUTH_HTPASSWD_PATH=/auth/htpasswd \
    registry:2
```

`-v $(pwd)/auth:/auth` 把宿主机当前目录下的 `auth` 挂进容器，后面两个环境变量里写的 `/auth/htpasswd` 就是容器里的路径，两边要对得上。`REALM` 是登录提示里显示的名字，随便起。

客户端现在要先登录，再推拉：

```shell
$ docker login 10.0.0.5:5000
Username: testuser
Password:
Login Succeeded
```

不登录直接推，会收到 `401 Unauthorized` 或者 `no basic auth credentials`，这就说明锁生效了。

### 正式搭法：Nginx 反代 + TLS + 认证

`insecure-registries` 是明文传的，登录密码在网络上裸奔，只适合本机/内网临时用。要让更多人用，或者数据本身值钱，就该上 HTTPS。比较常见的搭法是：**Nginx 在前面收 HTTPS，把请求转给后面只听内网的 registry**；认证仍然交给 registry 自己做。

先解决证书。有域名的话，用正式的证书（比如云厂商的免费证书或 Let's Encrypt）；没有域名、只在局域网里用，可以自签一张：

```shell
$ mkdir -p certs
$ openssl req -newkey rsa:2048 -nodes -sha256 \
    -keyout certs/domain.key -x509 -days 365 \
    -out certs/domain.crt \
    -subj "/CN=registry.example.com" \
    -addext "subjectAltName=DNS:registry.example.com,IP:10.0.0.5"
```

最后那句 `-addext "subjectAltName=..."` 不要省：现在的 Docker 校验证书时不看 `CN`，只看 `SAN`，里面得写上你访问时用的域名或 IP（这里两个都写了，用哪个方式访问都能对上）。

接着写 `nginx.conf`，重点只有几行：

```nginx
server {
    listen 443 ssl;
    server_name registry.example.com;

    ssl_certificate     /etc/nginx/certs/domain.crt;
    ssl_certificate_key /etc/nginx/certs/domain.key;

    client_max_body_size 0;   # 不限制上传体积，否则推大镜像会 413

    location / {
        proxy_pass http://registry:5000;
        proxy_set_header Host $http_host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

`client_max_body_size 0;` 这行很关键：Nginx 默认只允许上传 1MB，推镜像时每一层都是一个大文件，很快就会收到 `413 Request Entity Too Large`。

然后让 registry 和 nginx 一起跑。目录里放好这几样东西：

```text
registry/
├── compose.yaml
├── nginx.conf
├── certs/
│   ├── domain.crt
│   └── domain.key
├── auth/
│   └── htpasswd
└── data/            # 镜像数据，启动后自动生成
```

`compose.yaml` 用一个文件把两个服务串起来：

```yaml
services:
  registry:
    image: registry:2
    environment:
      REGISTRY_AUTH: htpasswd
      REGISTRY_AUTH_HTPASSWD_PATH: /auth/htpasswd
      REGISTRY_AUTH_HTPASSWD_REALM: Registry
    volumes:
      - ./data:/var/lib/registry
      - ./auth:/auth
    networks: [reg]

  nginx:
    image: nginx:alpine
    ports:
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/conf.d/default.conf:ro
      - ./certs:/etc/nginx/certs:ro
    depends_on: [registry]
    networks: [reg]

networks:
  reg:
```

`networks: [reg]` 和 `depends_on: [registry]` 是列表的简写，等价于写成两行以 `-` 开头的条目，读起来更省地方。两个服务在同一个自定义网络 `reg` 里，Nginx 才能用 `registry` 这个名字找到后一个服务——这就是 6.5 节说的「按名字互访」。

![图C-5 正式搭法：客户端走 443 访问 nginx，nginx 终止 TLS 后转给内网的 registry:5000；镜像数据落在卷 ./data，凭据放在 ./auth。](../images/figC-5-nginx-tls.svg)

启动以后验证一下：

```shell
$ docker compose up -d
$ docker compose ps
$ curl -k https://registry.example.com/v2/_catalog
```

`curl` 没带账号返回 `401 Unauthorized` 是正常的——它正说明认证在工作。

客户端这边还有两步。第一步，让域名能解析到服务器：内网没有 DNS 的话，在 `/etc/hosts` 里加一行 `10.0.0.5  registry.example.com`。第二步，让客户端信任这张证书：Linux 上把 `domain.crt` 拷到 `/etc/docker/certs.d/registry.example.com/ca.crt`（目录名必须和你访问的地址完全一致，包括端口号，如果有的话）。Docker Desktop 对自签证书的支持各个版本不太一样，配置起来比较折腾；个人练习时，内网用 `insecure-registries`、或者直接买一个便宜域名配正规证书，都省事得多。

然后就能正常登录和推拉了：

```shell
$ docker login registry.example.com
$ docker tag blog:local registry.example.com/team/blog:1.0
$ docker push registry.example.com/team/blog:1.0
$ docker pull registry.example.com/team/blog:1.0
```

注意镜像名的第一段是 `registry.example.com`，后面的 `/team/blog` 才是仓库路径，可以按项目分目录。用了 HTTPS 之后，客户端的 `daemon.json` 里就不用再写 `insecure-registries` 了。

### 维护：备份、升级、清理

仓库跑起来以后，剩下的事情不多，但心里要有数。**数据都在卷里**：`/data/registry` 或者 compose 目录下的 `data/`，备份就是打包这个目录；迁移服务器就是把它拷过去，新机器上重新起容器挂上同一个目录。**升级**就是把 compose 里的 `registry:2` 换个版本，`docker compose up -d` 之后数据不动。**清理旧镜像**稍微麻烦些：registry 不像本地有 `docker rmi` 那样顺手，要删得开 `REGISTRY_STORAGE_DELETE_ENABLED: "true"` 再调它的接口，并用 `garbage-collect` 回收空间，初学可以先不折腾——定期备份、别乱动数据目录就够了。

---

到这里，附录 C 的内容就走完了。回头看，仓库这件事其实就三层：镜像名告诉你去哪台服务器、哪个抽屉、哪个版本；`docker login` 解决「你是谁」；`docker push` / `docker pull` 是搬运本身。Docker Hub 用来放公开的东西，自己的服务器用来放不宜公开的东西，剩下的都是这三件事的组合。整本教程的正文和附录到这里也全部结束了——从跑起第一个容器，到把镜像推进自己搭的仓库，你已经把日常用得上的那条路走了一遍。
