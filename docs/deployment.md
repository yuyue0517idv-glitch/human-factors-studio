# GitHub Pages部署说明

已发布：https://yuyue0517idv-glitch.github.io/human-factors-studio/

2026-12-10 已完成公开仓库创建、main 根目录发布和线上验证。验证范围见 deployment-checks.md。后续更新可提交并推送 main，等待 Pages 构建后检查实际网址。

这是无需安装依赖、无需构建的静态站点。本地双击index.html即可使用，模型调用需要联网。

## 发布

1. 登录你自己的GitHub，在有权限的账号下建立公开仓库，例如human-factors-studio。仓库名与账号由你决定，不需要把密码或令牌写进任何文件。
2. 上传本目录中的源文件与docs、versions目录。index.html必须位于仓库根目录。无需上传完整课程课件、测试者JSON、个人信息或本地浏览器记录。
3. 仓库Settings → Pages → Build and deployment，选择Deploy from a branch，选择main和/(root)，保存。
4. 等待部署成功，打开GitHub提供的实际网址。用该网址重新验证发送、追问、知识卡、评估页和手机显示。只能在部署成功并验证后把链接写到README首行。

官方参考：https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
已于2026-12-10读取官方说明；具体界面以你的账号实际显示为准。

## 正式提交前

- 保留真实v1和v2提示词快照，以及两轮原始回答、人工标签与CSV。当前v2未建立。
- 项目码为公开信息，前端只放项目码；下载密钥/API key不得写入仓库。
- 更新README的发布链接、真实测试结果、改进分析、截图与个人反思。
- 下载仓库或解压提交包后，双击index.html仍可打开，无需Node或Python。
- 公开页面可以在浏览器发起课程调用，注意合理使用额度。调试使用dev，正式评估使用v1/v2。
