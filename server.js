const http=require('http'),fs=require('fs'),path=require('path');
const root=path.join(__dirname,'public');
const types={'.html':'text/html; charset=utf-8','.css':'text/css','.webp':'image/webp','.svg':'image/svg+xml','.ico':'image/x-icon'};
http.createServer((req,res)=>{
  let p=decodeURIComponent(req.url.split('?')[0]); if(p.endsWith('/'))p+='index.html';
  const f=path.normalize(path.join(root,p));
  if(!f.startsWith(root)){res.statusCode=403;return res.end();}
  fs.readFile(f,(e,d)=>{ if(e){res.statusCode=404;return res.end('No encontrado');}
    res.setHeader('Content-Type',types[path.extname(f)]||'application/octet-stream');
    res.setHeader('Cache-Control',f.endsWith('.html')?'no-cache':'public, max-age=86400');
    res.end(d);});
}).listen(process.env.PORT||3103,'127.0.0.1');
