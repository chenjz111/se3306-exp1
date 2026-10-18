# SE3306 实验一：CSR / SSR / SSG 对比

本项目采用同一组广州城市漫游 JSON 数据，实现三种真实的 Web 渲染技术。

- CSR：浏览器 JavaScript 从 JSON 请求数据并动态生成卡片。
- SSR：Node.js 每次响应请求时生成带数据的 HTML。
- SSG：执行构建脚本时预生成 HTML。

## 本地运行

需要 Node.js 18.18+，不需要安装依赖。

```bash
npm run build
npm start
```

访问 `http://localhost:3000/`，以及 `/csr/`、`/ssr/`、`/ssg/`。

运行测试：`npm test`。

## 检查渲染差异

访问三种页面并使用 Ctrl+U 查看源码：CSR 源码中没有四张 `data-testid="place-card"` 卡片，SSR 和 SSG 则有。禁用 JavaScript 后，CSR 不显示卡片，SSR、SSG 仍可显示。SSR 时间戳每次请求更新；SSG 时间戳只有重新构建才更新。

## Render 部署

在 Render 中创建 Web Service，选择本仓库的 main 分支，选 Node runtime，Build Command 设置为 `npm run build`，Start Command 设置为 `npm start`，Health Check Path 为 `/health`，可选择 Free 实例（按 Render 的当前可用政策）。仓库也包含 `render.yaml` Blueprint 配置。

请在教师的实验一提交表中填写 GitHub 仓库 URL 和实际部署成功的 Render 站点 URL。
