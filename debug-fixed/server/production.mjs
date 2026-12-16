import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../dist/',import.meta.url));
const token='demo-token-abc';
const fans=Array.from({length:5000},(_,i)=>({id:i+1,name:'粉丝'+(i+1)}));
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.json':'application/json; charset=utf-8'};
const json=(res,status,data)=>{res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});res.end(JSON.stringify(data))};
createServer(async(req,res)=>{
 try{
 const url=new URL(req.url,'http://localhost'),pathname=url.pathname;
 if(pathname==='/health')return json(res,200,{ok:true});
 if(pathname==='/api/login')return json(res,200,{token});
 if(pathname.startsWith('/api/')){
 if(req.headers.authorization!=='Bearer '+token)return json(res,401,{message:'未授权'});
 if(pathname==='/api/user/42')return json(res,200,{id:42,name:'李雷',fans:5000,canEdit:true});
 if(pathname==='/api/user/42/fans')return json(res,200,fans);
 return json(res,404,{message:'not found'});
 }
 const isAsset=pathname.startsWith('/assets/');
 const file=isAsset?path.resolve(root,'.'+decodeURIComponent(pathname)):path.join(root,'index.html');
 if(!file.startsWith(root+path.sep)&&!file.startsWith(root))return json(res,403,{message:'forbidden'});
 const data=await readFile(file);
 res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream','X-Content-Type-Options':'nosniff','Cache-Control':isAsset?'public, max-age=31536000, immutable':'no-cache'});res.end(data);
 }catch{json(res,404,{message:'not found'})}
}).listen(Number(process.env.PORT||8787),'0.0.0.0',()=>console.log('Debug lab ready'));
