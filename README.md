# SE3306 实验一：CSR / SSR / SSG 渲染对比

使用同一组十篇文章及统一布局。Node 20+。

| 模式 | 运行命令（在对应子目录） | 验证 |
|---|---|---|
| CSR | npm install；npm run dev | 源码为空 app，脚本执行后显示十篇文章 |
| SSR | npm install；npm start | 请求时拼接十篇正文，刷新时间变化 |
| SSG | npm run build；npm run preview | 构建期写入十篇正文，访问时间固定 |

根目录 npm test 验证渲染数据与构建脚本。生产模式下通过 Lighthouse 实测 HTML 字节、FCP、LCP，保留原始报告。尚无实际浏览器测量，不填造假数字。CSR/SSG 部署 dist；SSR 必须 Node 托管。

## 思考题
SPA 原始 HTML 通常不含正文，需要执行 JS，爬虫有额外成本。SSR 请求时生成，SSG 构建时生成。早期服务端模板整页刷新，SPA 将交互移至浏览器，SSR 与水合兼顾首屏和交互，SSG 预生成稳定内容，ISR 用按需再生成平衡新鲜度。CSR 使用 Vite，SSR 使用 Express，SSG 使用静态预览 HTTP 服务。实时行情适合 CSR 配合推送，SSR 可承担首屏；ISR 不适合逐笔更新。框架 SSR 的水合恢复事件与状态，纯静态阅读无需水合。SSG 适用文档等稳定页面。

本分支为 AI 辅助参考实现，尚待本人运行、截图及公网验收。