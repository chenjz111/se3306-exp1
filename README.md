# SE3306 实验一 · CSR / SSR / SSG

新版采用 Vite 6、Express 4、Node SSG 三个子工程，统一十篇文章与页面布局。

| 模式 | 子工程 | 本地运行 | 公网地址 |
|---|---|---|---|
| CSR | lab1-csr | npm install; npm run dev | [CSR](https://se3306-cjz-csr.onrender.com) |
| SSR | lab1-ssr | npm install; npm start | [SSR](https://se3306-cjz-ssr.onrender.com) |
| SSG | lab1-ssg | npm run build; npm run preview | [SSG](https://se3306-cjz-ssg.onrender.com) |

Node 22；根目录 npm test。实测数据与说明见 [实验报告](实验报告-实测记录.md)。[原始浏览器证据](https://github.com/chenjz111/se3306-exp1/actions/runs/49754756805/artifacts/16979320319)，[公网验收](https://github.com/chenjz111/se3306-exp1/actions/runs/49833966659)。

课程新版的 Render 三个站点来自 rebuild/exp1-course-aligned。根目录旧版启动脚本、Dockerfile、旧资源和测试保留，以兼容已存在的旧 Render 服务；旧版并非本次提交推荐演示。

旧版保存在备份分支 backup/exp1-legacy-main。

## 最终验收与材料

三种模式均通过实际浏览器验收。生产预览各测三次，本次 FCP/LCP 中位数 CSR 52/52ms、SSR 100/100ms、SSG 48/48ms；受控环境及原始记录见实验报告。

[实验报告](实验报告-实测记录.md) · [AI 使用声明](AI%20使用声明.md)
