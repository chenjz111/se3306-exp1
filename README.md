# SE3306 六项实验 · 最终技术交付索引

截至 2026-12-17，本轮六项核心参考工程、独立仓库、实际公网部署及十项自动化公网检查均通过。教师要求的学生本人手写、手动操作和个人反思另列，不将 AI 参考工程或 CI 截图冒称个人实做。

## 提交地址

| 实验 | 独立公开仓库 | 公网地址 | 报告 |
|---|---|---|---|
| 1 CSR/SSR/SSG | [se3306-exp1](https://github.com/chenjz111/se3306-exp1) | [CSR](https://se3306-cjz-csr.onrender.com) / [SSR](https://se3306-cjz-ssr.onrender.com) / [SSG](https://se3306-cjz-ssg.onrender.com) | [实测报告](https://github.com/chenjz111/se3306-exp1/blob/main/实验报告-实测记录.md) |
| 2 React/Zustand | [se3306-exp2](https://github.com/chenjz111/se3306-exp2) | [React](https://se3306-cjz-exp2.onrender.com) / [API](https://se3306-cjz-exp2-api.onrender.com/posts) | [报告](https://github.com/chenjz111/se3306-exp2/blob/main/实验报告-验收记录.md) / [AI 审查](https://github.com/chenjz111/se3306-exp2/blob/main/ai-review.md) |
| 3 Next.js | [se3306-exp3](https://github.com/chenjz111/se3306-exp3) | [Next.js](https://se3306-cjz-exp3.onrender.com) | [报告](https://github.com/chenjz111/se3306-exp3/blob/main/实验报告-验收记录.md) |
| 4 Vue3 | [se3306-exp4](https://github.com/chenjz111/se3306-exp4) | [Vue3](https://se3306-cjz-exp4.onrender.com) | [报告](https://github.com/chenjz111/se3306-exp4/blob/main/实验报告-验收记录.md) |
| 5 TypeScript/Vitest | [se3306-exp5](https://github.com/chenjz111/se3306-exp5) | [Vitest](https://se3306-cjz-exp5.onrender.com) | [报告](https://github.com/chenjz111/se3306-exp5/blob/main/实验报告-验收记录.md) |
| 6 工程化/模块联邦 | [se3306-exp6](https://github.com/chenjz111/se3306-exp6) | [Host](https://se3306-cjz-exp6.onrender.com) / [Remote](https://se3306-cjz-exp6-remote.onrender.com/remoteEntry.js) / [调试](https://se3306-cjz-exp6-debug.onrender.com) / [性能](https://se3306-cjz-exp6-performance.onrender.com) | [报告](https://github.com/chenjz111/se3306-exp6/blob/main/实验报告-验收记录.md) |

## 最新实测与证据

- [最终公网 10/10 同一轮验收成功](https://github.com/chenjz111/se3306-exp1/actions/runs/49850819545)：十个独立 job 全部 success，Artifacts 内含真实页面截图和结果 JSON。
- [实验一 CI](https://github.com/chenjz111/se3306-exp1/actions/runs/49842394328)、[原始三模式测量](https://github.com/chenjz111/se3306-exp1/actions/runs/49754756805/artifacts/16979320319)：HTML bytes 362/2651/2645，FCP/LCP 中位数 68/60/52 ms，localhost 无节流。
- [实验二 API 专项](https://github.com/chenjz111/se3306-exp2/actions/runs/49850042510)：5/5 接口测试、Mock/REST 信封、乐观新增/失败回滚、分类计数、构建成功。[实验二三全量交互回归](https://github.com/chenjz111/se3306-exp1/actions/runs/49850620602)。
- [实验三任务七专项](https://github.com/chenjz111/se3306-exp3/actions/runs/49849502653)：1200ms 独立 Suspense、正文先显示、临时 getPost 异常、错误提示/重试及源码恢复。
- [实验四独立构建](https://github.com/chenjz111/se3306-exp4/actions/runs/49841912874)、[实验四五交互证据](https://github.com/chenjz111/se3306-exp1/actions/runs/49756393245)。
- [实验五最新 CI](https://github.com/chenjz111/se3306-exp5/actions/runs/49847110773)：5 个文件14/14 测试；vue-tsc、coverage、build 通过；语句/行48.14%、分支88.88%、函数72%；增加了刻意不执行的类型负例，因此与早期9项测试覆盖率不可直接比较。
- [实验六依赖整改](https://github.com/chenjz111/se3306-exp6/actions/runs/49849640382)：三个子工程完整及生产依赖均0项 npm audit 告警（非系统安全保证）；[整改后构建与联邦浏览器回归](https://github.com/chenjz111/se3306-exp6/actions/runs/49849745383)；[部署分支回归](https://github.com/chenjz111/se3306-exp1/actions/runs/49850670275)。
- [新版 Lighthouse](https://github.com/chenjz111/se3306-exp1/actions/runs/49850696964)，[原始报告与截图](https://github.com/chenjz111/se3306-exp1/actions/runs/49850696964/artifacts/17025045553)：64→100；LCP 9755.10→1394.09ms；TBT 77→4ms；2000→30行；1720944→14609 bytes。同源自建生成图片，Ubuntu CI 默认 mobile，Slow 三次中位次、Fast 一次，不代表真实用户 P75。

## 最新部署版本与限制

Render 七个更新服务均已确认 live，分别使用 ec732afb61768f739fc217638153ca4a5c3e90c3（React/API/Next），5162d0cf762164bc19c5c9d731743fc07d1d6373（Host/Remote/debug），489b94d16bd481c68b0eda45ee4d626e453fbcde（performance）；其他五个既有静态/SSR服务保留。仍通过原 se3306-exp1 验证分支部署，已同步本次运行代码，未切换服务仓库绑定。免费实例可能休眠，本地文件不保证重启/重部署后持久化；公开接口仅演示数据，不存私人资料。未主动选择付费实例。

## 最后个人自查（未完成项不能勾选）
- [ ] 实验一：本人分别打开页面、Ctrl+U 查正文、Network 与 Performance 录制并保存真实截图。
- [ ] 实验二：本人按指导书手写井字棋、六训练及博客，按要求整理 lab2-tic/lab2-blog 项目结构；完成 Babel、DevTools、AI五检查点本人整改及运行留痕。现有核心参考工程采用统一工作台，接口与核心功能通过，不冒称独立手写。
- [ ] 实验三：本人完成任务1–7的手写、Slow 3G骨架截图、AI review个人操作证据；任务9–11选做的持久化点赞/评论、URL分页排序、Prisma等未实现。
- [ ] 实验四：本人触发路由、加载/错误/重试、点赞、评论、刷新，截图并写3–5句实际迁移体会。
- [ ] 实验五：IDE逐项复现C1–C5错误、修正、记录实际截图；测试证据已提供。
- [ ] 实验六：本人在本地教师故障原版做401/条件断点/空值错误，DevTools Network/Performance 录制，安全审计对照与个人反思。自建性能示例已真实复测；原教师素材未上传公开仓库。

本索引是技术交付与证据汇总，不是学生本人独立完成声明，也不能替代老师要求的个人实验过程。
