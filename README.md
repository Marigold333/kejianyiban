# 管中窥刀

看 Dota 2 图片的一小块，猜是哪个英雄或哪件物品。1 到 8 人在线玩，朋友点链接就能进，不用登录。

## 方法一：GitHub + Render（网址固定，推荐）

1. 登录 github.com，右上角「+」→ New repository，名字填 `guanzhongkuidao`，选 Private 或 Public 都行，点 Create repository。
2. 在新仓库页面点 uploading an existing file（或 Add file → Upload files）。把这个文件夹里的所有文件选中拖进去，等传完，点下面的绿色提交按钮。
3. 登录 render.com（用 GitHub 账号登录最省事），点 New → Web Service，选 Git Provider，连接 GitHub，选中刚才的仓库。不要选 Static Site，那种没有服务器，不能联机。
4. 表单这样填：
   - Language：Node
   - Branch：main
   - Region：选离大家近的，在澳洲或亚洲就选 Singapore
   - Root Directory：留空
   - Build Command：`echo ok`
   - Start Command：`node server.cjs`
   - 套餐：Free
5. 点 Deploy web service，等日志里出现「管中窥刀已启动」。页面上方的 `https://……onrender.com` 就是游戏网址。
6. 打开网址，点「开一个房间」，复制邀请链接发给朋友。

以后更新：在 GitHub 仓库里重新上传同名文件，Render 会自动重新部署。部署时正在进行的房间会断开。

免费套餐 15 分钟没人用会休眠，下次打开要等一分钟左右。有人在房间里时不会休眠。

## 方法二：用自己的电脑当主机

1. 完整解压，Windows 双击 `start-windows.bat`，Mac 双击 `start-mac.command`。
   - 没有 Node.js 时，Windows 版会自动从 nodejs.org 下载 `node.exe`（约 80 MB，只下一次）。Mac 需要先到 nodejs.org 安装。
2. 开一个房间，点「生成邀请链接」，发给朋友。第一次会从 GitHub 下载 Cloudflare 官方的联机工具（约 60 MB）。
3. 玩的时候不要关黑色窗口。关掉以后链接失效。

## 规则

- 直接在聊天框打答案。中文名、英文名、全拼和常见外号都认。
- 猜错的内容所有人可见。猜中后，别人只看到「某某猜中了」，看不到答案。猜中的人之后说的话，只有其他猜中的人能看到。
- 答案打错一个字，只提醒本人，不公开，不扣次数。
- 没有提到名字的话当作聊天，不算次数。同一个错误答案重复发，不重复扣次数。一条消息里写两个名字，不会发出去，也不算。
- 还在猜的人都错满 5 次，画面多露出整张图的 10%，错满 10 次再多露 10%，依次类推。已经猜中、次数用完、掉线的人不参与计算。
- 所有人都猜中、次数用完，或者时间到，这一题结束并公布完整图片。
- 几个人玩，第一个猜中就得几分，之后每人少 1 分。同分比总用时。

## 题库

Dota 2 7.42a（客户端 7052，2026 年 12 月 23 日）：128 个英雄、854 张皮肤加载画面、243 件物品（商店和掉落 195，中立 48）。
杰奇洛、森海飞霞、玛尔斯、百戏大王、凯、朗戈、贝格至友没有自己的皮肤加载画面，抽到时用官方立绘。中立物品的附魔没有收进来。

图片在游戏时从 Steam 官方图床和 dotabase.dillerm.io（开源的 Dota 2 数据站）下载，存在 `cache` 文件夹里。Dota 2 的名称和图片归 Valve 所有，本游戏是爱好者作品，与 Valve 无关，请不要用于商业用途。
标题字体是思源宋体（SIL OFL 1.1）。
