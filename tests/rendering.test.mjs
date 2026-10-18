import test from 'node:test';import assert from 'node:assert/strict';import {readFile} from 'node:fs/promises';import {createServer} from '../server.mjs';import {renderCards} from '../src/ui.mjs';
const data=JSON.parse(await readFile(new URL('../data/content.json',import.meta.url),'utf8'));
async function serve(t){const s=createServer();await new Promise(r=>s.listen(0,'127.0.0.1',r));t.after(()=>s.close());return 'http://127.0.0.1:'+s.address().port}
test('SSG 构建文件包含四张静态卡片',async()=>{const h=await readFile(new URL('../dist/ssg/index.html',import.meta.url),'utf8');assert.equal((h.match(/data-testid="place-card"/g)||[]).length,4);assert.ok(h.includes('HTML 构建于'))});
test('CSR 初始 HTML 不含卡片',async()=>{const h=await readFile(new URL('../dist/csr/index.html',import.meta.url),'utf8');assert.ok(!h.includes('data-testid="place-card"'));assert.ok(h.includes('./app.js'))});
test('SSR 每次请求返回完整 HTML',async t=>{const base=await serve(t),r=await fetch(base+'/ssr/'),h=await r.text();assert.equal(r.status,200);assert.equal((h.match(/data-testid="place-card"/g)||[]).length,4);assert.ok(h.includes('HTML 生成于'))});
test('所有页面和资源可以访问',async t=>{const base=await serve(t);for(const path of ['/','/csr/','/ssr/','/ssg/','/csr/app.js','/csr/data/content.json','/health'])assert.equal((await fetch(base+path)).status,200,path)});
test('HTML 对危险字符串转义',()=>{const h=renderCards([{...data.places[0],name:'<script>alert(1)</script>'}]);assert.ok(!h.includes('<script>'));assert.ok(h.includes('&lt;script&gt;'))});
test('浏览器脚本包含客户端请求和 DOM 渲染逻辑',async()=>{const s=await readFile(new URL('../public/app.js',import.meta.url),'utf8');assert.ok(s.includes("fetch('./data/content.json'"));assert.ok(s.includes('container.innerHTML'))});
