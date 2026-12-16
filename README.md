# SE3306 六项实验 · 部署与验收索引
> 2026-12-16 阶段记录。所有仓库链接均为现有公开仓库中的对应验证分支；独立仓库尚未创建，不能称为最终提交版。AI 辅助参考实现，须按课程要求由学生完成本人手写、调试和复验。

| 实验 | 源码分支/目录 | 部署地址 | 验收情况 |
|---|---|---|---|
| 1 CSR/SSR/SSG | [实验一](https://github.com/chenjz111/se3306-exp1/tree/rebuild/exp1-course-aligned) | [CSR](https://se3306-cjz-csr.onrender.com), [SSR](https://se3306-cjz-ssr.onrender.com), [SSG](https://se3306-cjz-ssg.onrender.com) | CSR、SSR、SSG 均通过公网浏览器复验 |
| 2 React | [实验二](https://github.com/chenjz111/se3306-exp1/tree/validation/labs-2-3/se3306-exp2) | [React](https://se3306-cjz-exp2.onrender.com), [API](https://se3306-cjz-exp2-api.onrender.com/posts) | 本地生产浏览器及公网 Query 联调复验通过 |
| 3 Next.js | [实验三](https://github.com/chenjz111/se3306-exp1/tree/validation/labs-2-3/se3306-exp3) | [Next.js](https://se3306-cjz-exp3.onrender.com) | 发布、编辑、删除、刷新与 API 一致性通过；Render 构建成功，公网 HTTP 503 |
| 4 Vue3 | [实验四](https://github.com/chenjz111/se3306-exp1/tree/validation/labs-4-5/se3306-exp4) | [Vue3](https://se3306-cjz-exp4.onrender.com) | 生产构建、核心交互及公网 smoke 通过 |
| 5 Vitest | [实验五](https://github.com/chenjz111/se3306-exp1/tree/validation/labs-4-5/se3306-exp5) | [Vitest](https://se3306-cjz-exp5.onrender.com) | 9/9 测试、类型检查、覆盖率、构建、浏览器及公网 smoke 通过 |
| 6 工程化/模块联邦 | [调试与联邦](https://github.com/chenjz111/se3306-exp1/tree/validation/lab-6), [性能对照](https://github.com/chenjz111/se3306-exp1/tree/validation/lab6-performance) | [Host](https://se3306-cjz-exp6.onrender.com), [Remote](https://se3306-cjz-exp6-remote.onrender.com/remoteEntry.js), [调试](https://se3306-cjz-exp6-debug.onrender.com), [性能](https://se3306-cjz-exp6-performance.onrender.com) | Host/Remote 公网联调通过；性能站 live、Lighthouse 通过；调试站构建成功但公网 503 |

## 实验一
- [构建验证](https://github.com/chenjz111/se3306-exp1/actions/runs/49754541037)
- [实测报告](https://github.com/chenjz111/se3306-exp1/blob/rebuild/exp1-course-aligned/实验报告-实测记录.md)
- [浏览器原始证据](https://github.com/chenjz111/se3306-exp1/actions/runs/49754756805/artifacts/16979320319)
- CSR/SSR/SSG HTML bytes 分别为 362、2651、2645，FCP/LCP 中位数 68、60、52ms；同环境无节流，不外推真实用户性能。

## 实验二、三
- [构建及类型检查](https://github.com/chenjz111/se3306-exp1/actions/runs/49833374244)
- [完整交互复验成功](https://github.com/chenjz111/se3306-exp1/actions/runs/49833374398)
- 实验二通过井字棋、状态回退、基础状态操作、筛选、Hook/Zustand CRUD 持久化、Query mutation。API Render live，公网联调复验通过。
- 实验三使用受控表单及 Server Action 统一缓存失效与重定向；通过发布、编辑、删除、刷新、API 一致性、点赞、404。教学文件持久化为单实例本地文件，免费云主机重启或重新部署不保证保留；非生产级身份鉴权。不要存储私人数据。

## 实验四、五
- [构建及测试记录](https://github.com/chenjz111/se3306-exp1/actions/runs/49756288713)
- [浏览器验证](https://github.com/chenjz111/se3306-exp1/actions/runs/49756393245)
- [覆盖率报告](https://github.com/chenjz111/se3306-exp1/actions/runs/49756288713/artifacts/16979365539)
- Vitest 4 文件、9 用例通过；语句 75%、分支 83.87%、函数 66.66%、行 75%。

## 实验六
- [鉴权、虚拟列表与联邦联调](https://github.com/chenjz111/se3306-exp1/actions/runs/49756906824)
- [浏览器截图](https://github.com/chenjz111/se3306-exp1/actions/runs/49756906824/artifacts/16979442168)
- 虚拟列表行数 5000→16；401/200、路由守卫、远程组件加载、交互、卸载通过。
- 按指导书允许自建范例，独立制作 Vue slow/fast 实验，采用确定性生成同源 JPEG，900ms 同步空转与分页对照。不是原教师图片。
- [Lighthouse CI](https://github.com/chenjz111/se3306-exp1/actions/runs/49834357174)
- [Lighthouse HTML/JSON 和截图](https://github.com/chenjz111/se3306-exp1/actions/runs/49834357174/artifacts/17015739458)

| 指标 | Slow 中位次 | Fast |
|---|---:|---:|
| Performance 总分 | 64 | 100 |
| LCP (ms) | 9755.54 | 1355.14 |
| TBT (ms) | 75 | 0 |
| 初始列表行 | 2000 | 30 |
| 图片字节数 | 1720944 | 14609 |

环境：Ubuntu CI、Lighthouse 默认 Mobile、生产预览；Slow 三次按分数、LCP 排序选中位次，Fast 一次；不可作为线上 P75。手动断点、Network/Performance 录制、依赖审计修复说明及个人体会仍待学生核实。

## 公网状态
[第一次公网 smoke](https://github.com/chenjz111/se3306-exp1/actions/runs/49833966659)：五项通过（CSR、SSG、Vue3、Vitest、Host/Remote）；四项未通过（SSR、Next.js、debug HTTP 503，React Query 超时）。Render 共创建十二个新服务：八个静态服务 live，四个免费 Node 服务 update_in_progress。Node 服务均有构建成功日志，React API 已输出监听 10000 的日志，但未通过公网健康验收。不能归因为确定的配额问题；需进一步核查实例启动及健康检查。
未选择付费 Web Service 套餐，不修改旧 main 或其他项目；未创建实验二至六独立仓库。最终提交须在确认所有地址可访问后进行，不能将此表直接当成已经全量验收的最终提交表。


## 更新记录：第二轮公网复验
- SSR 初次部署端口扫描超时；调整端口配置、绑定日志并保存 Render PORT=10000，最新源码提交 [3240726](https://github.com/chenjz111/se3306-exp1/commit/324072653e0d0c5659fa4112dda6f9d76bc35a30)，Render 已 live，公网复验通过。
- 实验二 API 已 live，运行日志持续显示 GET /posts 200，React Query 公网复验通过。
- [同一公网验收运行的最新复验](https://github.com/chenjz111/se3306-exp1/actions/runs/49833966659)：7/9 通过，未通过仅实验三和实验六调试服务；初次部署未完成时返回 503。已为两服务明确配置 PORT=10000 与 CI 使用的 Node 22.23.5 并申请重新部署。当前新的部署仍排队，不能标记上线。
- 现有 12 个新服务中，10 个处于 live（含八个静态服务及 SSR、实验二 API），两个 Web Service 待重新部署。未选择付费实例，原 main 和原有服务不变。
- 另增加 [公开性能站点专项验收](https://github.com/chenjz111/se3306-exp1/tree/release/public-acceptance)，检查 slow/fast 页面、图像实际加载与分页功能；结果尚待确认。
- 当前 GitHub 连接仍无创建新仓库接口；独立仓库发布未实际完成。实验一重建源码在独立分支，原 main 保留。所有测试证据只覆盖实际执行的断言，课程要求的学生本人手写、截图及手动调试需要真实完成。
