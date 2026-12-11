# GitHub Pages 发布检查

日期：2026-12-11。仓库：yuyue0517idv-glitch/human-factors-studio。
网站：https://yuyue0517idv-glitch.github.io/human-factors-studio/

- 本轮已将用户确认判分、正式CSV、评估报告和已测试v2代码发布到main。
- 实际HTTPS首页返回200；线上buildSystem()的SHA-256为 10db6c8e3ac90a82103349fb115dedefa2613ffe8253512fb6101a6cdc7d7a3d，与冻结和复测的v2完全一致。
- eval_v1.csv与eval_v2.csv在线HTTP 200，与用户导出的内容一致（Git换行归一化不改变字段）；30条原始回答及用户标签可核查。
- README已展示知识题80%→90%、边界题5/5持平，以及K09仍部分正确的局限。
- 390/1440px下四个视图、10张知识卡、来源弹窗无横向溢出；未恢复正式评分或同学问卷的页面入口，eval.html与study.html仍为404。
- 从实际网站完成一次真实dev冒烟对话：HTTP 200，日志编号 2195，服务端延迟 997ms；回答正常显示，字号16px。此调用不计入正式15题成绩。
- 检查范围内未出现JavaScript运行异常。

本地另以模拟接口复核发送、错误、停止、导出和多轮状态，并检查320/390/768/1024/1440/1920px布局、标题到列表8px和主题切换28px。模拟仅用于技术检查，不作正式模型回答或真人数据。

外部实验域名曾有SmartScreen警告，未绕过，不承诺外站安全或当前访问条件。
