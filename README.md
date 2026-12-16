# SE3306 实验六 · 自建性能对照
按照指导书允许自建范例的要求，使用 Vue、Vite 和确定性生成的同一图像源比较 slow/fast。图像大小由构建时实际生成，不声称等于教师素材的大小。Slow head 同步空转 900ms、原始大图无宽高、一次渲染 2000 行；Fast 去除同步阻塞、小图预留宽高、初始 30 行并可分页。
Node 22: npm install; npm run build; npm run preview。访问 /slow.html 和 /fast.html。CI 用移动端 Lighthouse 测 slow 三次，按性能分数排序选中位次，再测 fast 一次；保存原始 HTML/JSON 与浏览器截图、真实图片字节数和列表 DOM 数量。CI 数值是受控实验，不代表真实用户 P75。
AI 辅助参考实现；仍需学生按课程要求在 Chrome DevTools 手动查看 Network 与 Performance。