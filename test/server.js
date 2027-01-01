// Kleiner lokaler Server nur für die Dateien in docs/
const http=require('http'),fs=require('fs'),path=require('path');const W=path.join(__dirname,'../docs');
const T={'.html':'text/html','.js':'text/javascript','.css':'text/css'};
http.createServer((q,r)=>{const f=path.join(W,path.normalize(decodeURIComponent(q.url.split('?')[0])).replace(/^[\\/]+/,'')||'index.html');if(!f.startsWith(W)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':(T[path.extname(f)]||'text/plain')+'; charset=utf-8','cache-control':'no-store'});fs.createReadStream(f).pipe(r)}).listen(4173,'127.0.0.1');
