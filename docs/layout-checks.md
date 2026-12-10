# 排版与结构化回答检查

日期：2026-12-10。此次只调整排版与前端显示，不改知识内容或模型提示词。

## 改动

- 回答不再把所有换行替换为 br；标题、段落、有序/无序列表、嵌套列表、引用、代码与表格分别生成结构。
- 同主题标题与下文靠近；新主题留更大的间隔。实测本轮示例：标题到列表 8px，列表条目间 8px，列表到下一节 28px。
- 保留 19px 回答正文。标题为 21px，次级标题 20px，不靠缩小正文字号压缩空间。
- 引导卡改成语义化三项列表：编号和标题对齐，标题与说明 5px，三组之间 22px。短语按意义换行，避免“限制”等词孤立在下一行。
- 输入区把本地保留/导出归为一组，输入与发送归为一组；手机上发送按钮保持右对齐。
- 知识弹窗、参考条目与方法卡片统一标题和内容间距。

## 渲染测试

- heading-list
- bold-heading
- plain-heading
- multiline-list
- nested-lists
- code-safety
- html-safety
- allowlist
- table
- blockquote
- unclosed-markup
- crlf

另外检查了 300 组混合空行、嵌套与特殊符号输入的终止和转义。原始 HTML 仍转义显示，只有登记的文献 ID 和工具 ID 可以生成控件，不开放任意 HTML 或任意网址。

## 浏览器检查

- Heading/list gap <=10px; topic transition >=24px; list item gap 8px; main type remains 19px
- Checklist numbers align with titles; title/copy gap 5px, separate checklist groups >=20px
- All four views and guide copy checked at 320/390/768/1024/1440/1920px
- Nested lists, table and long code retain structure; long blocks scroll locally on mobile
- Knowledge detail dialog retains readable grouped spacing without overflow
- 评估、问卷和汇总页另在 390、768、1440 像素检查；无页面横向溢出。
- 未发现检查范围内的 JavaScript 运行异常。对话、搜索、来源弹窗、外部链接目录、停止/错误/导出等既有技术回归通过。

## 真实性说明

排版示例使用本地测试文本和模拟接口，不是模型实测效果或参与者反馈；没有新增正式 v1/v2 分数。外站 SmartScreen 提醒及不绕过防护的限制保持不变。


## 2026-12-10 对话字号微调

在上一轮排版优化基础上，仅将对话提问、回答和输入文字从 19px 调为 18px，对话小标题相应调为 20px / 19px。保留分组间距与行高，其他页面、知识弹窗和引导卡字号不变。


### 2026-12-10 对话字号再调整

按用户确认，对话提问、回答和输入文字从 18px 改为 16px。保留现有小标题、行高和分组间距，其他页面字号不变。
