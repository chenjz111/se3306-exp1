# SE3306 六项实验 · 交付与验收索引

> 本页记录截至 2026-12-16 已确认的源码、构建、Render 部署和公网功能验证。各仓库为 AI 辅助参考工程，不能冒充学生独立手写或本人操作记录。

## 独立仓库与公网入口

| 实验 | 独立公开仓库 | 公网演示 | 独立源码构建 |
|---|---|---|---|
| 1 CSR/SSR/SSG | [se3306-exp1](https://github.com/chenjz111/se3306-exp1) | [CSR](https://se3306-cjz-csr.onrender.com) / [SSR](https://se3306-cjz-ssr.onrender.com) / [SSG](https://se3306-cjz-ssg.onrender.com) | [通过](https://github.com/chenjz111/se3306-exp1/actions/runs/49842394328) |
| 2 React | [se3306-exp2](https://github.com/chenjz111/se3306-exp2) | [React](https://se3306-cjz-exp2.onrender.com) / [API](https://se3306-cjz-exp2-api.onrender.com/posts) | [通过](https://github.com/chenjz111/se3306-exp2/actions/runs/49841772107) |
| 3 Next.js | [se3306-exp3](https://github.com/chenjz111/se3306-exp3) | [Next.js](https://se3306-cjz-exp3.onrender.com) | [通过](https://github.com/chenjz111/se3306-exp3/actions/runs/49841844775) |
| 4 Vue3 | [se3306-exp4](https://github.com/chenjz111/se3306-exp4) | [Vue3](https://se3306-cjz-exp4.onrender.com) | [通过](https://github.com/chenjz111/se3306-exp4/actions/runs/49841912874) |
| 5 TypeScript / Vitest | [se3306-exp5](https://github.com/chenjz111/se3306-exp5) | [Vitest](https://se3306-cjz-exp5.onrender.com) | [通过](https://github.com/chenjz111/se3306-exp5/actions/runs/49841935476) |
| 6 工程化 / 模块联邦 | [se3306-exp6](https://github.com/chenjz111/se3306-exp6) | [Host](https://se3306-cjz-exp6.onrender.com) / [Remote](https://se3306-cjz-exp6-remote.onrender.com/remoteEntry.js) / [调试](https://se3306-cjz-exp6-debug.onrender.com) / [性能](https://se3306-cjz-exp6-performance.onrender.com) | [通过](https://github.com/chenjz111/se3306-exp6/actions/runs/49842042151) |

## 实际公网验收
- [基础公网验收](https://github.com/chenjz111/se3306-exp1/actions/runs/49833966659)：CSR/SSR/SSG、React+API、Vue3、Vitest、Host/Remote 七项通过；当时两个后端返回 503。
- [后端补充复验](https://github.com/chenjz111/se3306-exp1/actions/runs/49842546559)：Next.js API/页面导航与调试服务鉴权/虚拟列表均通过，健康接口均实际返回 HTTP 200。
- [性能公网验收](https://github.com/chenjz111/se3306-exp1/actions/runs/49836876530)：Slow/Fast 图片、DOM 行数和分页通过。
- 合并各次有效结果，10/10 项公网检查均至少通过一次，并非同一流水线单次全绿。12 个新增 Render 服务此前均已确认 live；免费 Web Service 空闲后可能休眠，访问时需要冷启动，不承诺持续可用性。

## 核心实验验证与记录
- 实验一：[真实测量](https://github.com/chenjz111/se3306-exp1/blob/main/实验报告-实测记录.md)，HTML bytes 362/2651/2645，FCP/LCP 中位数 68/60/52ms。[原始证据](https://github.com/chenjz111/se3306-exp1/actions/runs/49754756805/artifacts/16979320319)。旧版保留在 backup/exp1-legacy-main；main 已合入新版且保留旧 Docker 配置。
- 实验二、三：[完整交互验收](https://github.com/chenjz111/se3306-exp1/actions/runs/49833374398)，React CRUD 与 Query；Next.js 创建、编辑、删除、刷新及 API 一致性。Next.js 教学文件存储在免费主机重启/部署后不保证保留，非生产级认证。
- 实验四、五：[浏览器验收](https://github.com/chenjz111/se3306-exp1/actions/runs/49756393245)，[Vitest 记录](https://github.com/chenjz111/se3306-exp1/actions/runs/49756288713)（4 文件9测试通过，语句/行75%、分支83.87%、函数66.66%）。
- 实验六：[联调](https://github.com/chenjz111/se3306-exp1/actions/runs/49756906824)，5000 行→16 行；[Lighthouse](https://github.com/chenjz111/se3306-exp1/actions/runs/49834357174)，64→100，LCP 9755.54→1355.14ms，TBT 75→0ms，2000→30 行，生成图像 1720944→14609 bytes。自建允许的同源图片对照，不是教师原素材；移动端模拟非真实用户指标。

## 交付边界
各独立仓库 main 已上传核心源码、README、AI 使用声明及实际验收记录，实验二至六的验收记录为根目录“实验报告-验收记录.md”。源码导入后的独立 CI 已通过；新增报告为文档提交。Render 仍连接原 se3306-exp1 的验证分支，而非五个新仓库，不应假称已完成部署源仓库切换。没有选择付费 Web Service 套餐。学生本人手写、手动 DevTools/断点、个人反思与原教师素材复现实验仍须按指导书真实完成；本页不能视为已完成全部个人课程要求。
