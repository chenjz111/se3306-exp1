import {spawnSync} from 'node:child_process';
import {cpSync} from 'node:fs';
import path from 'node:path';
for(const lab of ['lab2-tic','lab2-blog']){
 for(const args of [['ci','--no-audit','--no-fund'],['run','build','--','--base=./']]){
  const r=spawnSync(process.platform==='win32'?'npm.cmd':'npm',args,{cwd:lab,stdio:'inherit',shell:process.platform==='win32'});
  if(r.status!==0) throw new Error(lab+' '+args.join(' ')+' failed')
 }
 cpSync(path.join(lab,'dist'),path.join('dist',lab),{recursive:true})
}
