# 技术验证记录

日期：2026-12-10。浏览器：本机 Microsoft Edge。

## 本轮修改验证

- 390、768、1024、1440 像素下，工作台、知识库与验证方法页面无横向溢出。
- 计算样式确认：对话、输入与知识详情 19px；主要按钮 17px；辅助出处文字 15px。
- 真实 dev 接口调用成功，回答使用参考文献标记；作者年份按钮可打开出版信息，未出现课堂、周次或课程 PDF 出处。此为技术调试，不计正式分数。
- 18 个参考条目可从页脚打开；390 像素宽的参考文献弹窗无内部横向溢出。
- 界面与截图经过桌面及手机视觉检查；JavaScript 未发现运行异常。

## 功能回归检查

- 10 knowledge cards load without JS errors
- knowledge search, bibliographic sources and keyboard dialog close
- task context, multi-turn payload, HTML escaping, opt-in persistence and clearing
- API error visible and composer recovers
- stop waiting recovers controls
- conversation export
- formal review gate, missing v2 blocked, dev response, manual label, incomplete metrics and draft export
- SUS endpoint scoring, form validation and anonymous JSON export
- local study aggregation recomputes scores and rejects duplicate IDs
- 390px mobile home and source dialog without horizontal overflow

功能失败/停止与 HTML 转义检查采用模拟接口，SUS 与汇总使用合成记录，仅用于检查代码，未冒充真人测试。

## 仍需真实完成的作业环节

GitHub Pages 已发布并完成上线检查，正式 v1 已产生 15 条真实回答。仍待用户人工标签与改进决策、v2 建立及复测、至少 5 人真人测试；未生成相应的虚假成绩。发布范围见 deployment-checks.md，正式初测状态见 formal-evaluation-status.md。


## 外部互动入口检查

- Fixed tools entry loads 15 curated resources with no automatic external request
- Tools keyword search, quick topics and empty state
- Knowledge search returns direct matching interactive pages
- Knowledge cards offer topic-matched tools separately from bibliography
- Model tool markers use fixed URL allowlist; unknown IDs drop; citations and escaped HTML remain safe
- New-tab link dispatches allowlisted exact destination without chat parameters; regression navigation aborted before external site; security warning remains visible
- Relevant recommendation remains available even when model omits tool marker
- All four pages fit 390, 768, 1024 and 1440 pixels

真实 Edge 导航曾被 SmartScreen 阻止，未绕过；回归测试仅检查实际发起的新标签页目标后中止外站网络请求，不冒充正常加载成功。概念页的 HTTP 内容在发现浏览器警告前已获取，路径返回 200；界面实验室导航参数由公开站点脚本核对。未登录、未启用摄像头、未上传文件或运行实验。


## 本轮排版检查

结构化回答与整体布局检查见 layout-checks.md。保留 19px 主文字，标题到所属列表 8px、新章节间约 28px；主界面在 320 至 1920 像素的六种宽度检查，三个辅助页在三种宽度检查。布局示例及模拟接口仅用于技术验证，不作为真实模型或用户测试结果。
