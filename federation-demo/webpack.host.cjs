const path=require('node:path');
const fs=require('node:fs');
const {container,Compilation,sources}=require('webpack');
class HostHtmlPlugin{
 apply(compiler){
  compiler.hooks.thisCompilation.tap('HostHtmlPlugin',compilation=>{
   compilation.hooks.processAssets.tap({name:'HostHtmlPlugin',stage:Compilation.PROCESS_ASSETS_STAGE_ADDITIONAL},()=>{
    const template=fs.readFileSync(path.join(__dirname,'host/index.html'),'utf8');
    const html=template.replace('</body>','<script defer src="./main.js"></script></body>');
    compilation.emitAsset('index.html',new sources.RawSource(html));
   });
  });
 }
}
module.exports={entry:'./host/index.js',output:{path:path.resolve(__dirname,'dist/host'),filename:'main.js',publicPath:'auto',clean:true},devServer:{port:8082},plugins:[new container.ModuleFederationPlugin({name:'se3306_host',remotes:{study:'se3306_remote@'+(process.env.REMOTE_URL||'http://localhost:8081/remoteEntry.js')}}),new HostHtmlPlugin()]};
