import http from 'node:http';
import path from 'node:path';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {renderModePage, renderLandingPage} from './src/ui.mjs';

const root = path.dirname(fileURLToPath(import.meta.url));
const port = Number(process.env.PORT || 3000);
const ssrAsHome = process.env.SITE_MODE === 'ssr';
const mime = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8'};

function send(res, status, body, type='text/html; charset=utf-8', cache='no-store') {
  res.writeHead(status, {'Content-Type':type,'Cache-Control':cache,'X-Content-Type-Options':'nosniff'});
  res.end(body);
}
async function readContent() {
  return JSON.parse(await readFile(path.join(root,'data/content.json'), 'utf8'));
}
async function sendAsset(res, relativePath) {
  const allow = new Map([
    ['csr/index.html','dist/csr/index.html'],
    ['csr/styles.css','dist/csr/styles.css'],
    ['csr/app.js','dist/csr/app.js'],
    ['csr/data/content.json','dist/csr/data/content.json'],
    ['ssg/index.html','dist/ssg/index.html'],
    ['ssg/styles.css','dist/ssg/styles.css'],
    ['ssr/styles.css','public/styles.css'],
    ['styles.css','public/styles.css']
  ]);
  const safe = allow.get(relativePath);
  if (!safe) return send(res, 404,'Not Found','text/plain; charset=utf-8');
  const file = path.join(root, safe);
  const content = await readFile(file);
  const cache = relativePath.startsWith('ssg/') ? 'public, max-age=3600' : 'no-store';
  send(res, 200, content, mime[path.extname(file)] || 'application/octet-stream', cache);
}

export function createServer() {
  return http.createServer(async (req,res) => {
    try {
      if (req.method !== 'GET' && req.method !== 'HEAD') return send(res,405,'Method Not Allowed','text/plain; charset=utf-8');
      const pathname = new URL(req.url || '/', 'http://localhost').pathname;
      if (pathname === '/health') return send(res,200,JSON.stringify({status:'ok',service:'se3306-exp1'}),'application/json; charset=utf-8');
      if (pathname === '/ssr' || pathname === '/csr' || pathname === '/ssg') {
        res.writeHead(308, {Location:pathname+'/', 'Cache-Control':'no-store'});res.end();return;
      }
      if (pathname === '/' && ssrAsHome || pathname === '/ssr/') {
        const data = await readContent();
        return send(res,200,renderModePage({mode:'ssr',data,stamp:new Date().toISOString()}));
      }
      if (pathname === '/') return send(res,200,renderLandingPage());
      if (pathname === '/csr/') return await sendAsset(res,'csr/index.html');
      if (pathname === '/ssg/') return await sendAsset(res,'ssg/index.html');
      if (pathname === '/styles.css') return await sendAsset(res,'styles.css');
      const relative = pathname.replace(/^\//,'');
      if (['csr/styles.css','csr/app.js','csr/data/content.json','ssg/styles.css','ssr/styles.css'].includes(relative)) {
        return await sendAsset(res,relative);
      }
      return send(res,404,'Not Found','text/plain; charset=utf-8');
    } catch (error) {
      console.error('Request failed:', error);
      return send(res,500,'Internal Server Error','text/plain; charset=utf-8');
    }
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const server = createServer();
  server.listen(port,'0.0.0.0',()=>console.log(`SE3306 Lab 1: http://localhost:${port}/`));
}
