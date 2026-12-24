const fs=require('fs'),os=require('os'),path=require('path'),http=require('http')
const interfaces=os.networkInterfaces()
const nic=Object.keys(interfaces).filter(k=>/^en\d+$/.test(k)).sort().flatMap(k=>interfaces[k]).find(i=>i.family==='IPv4'&&/^(192\.168\.|10\.|172\.(1[6-9]|2\d|3[01])\.)/.test(i.address))
if(!nic)throw Error('Conecta el Mac a la wifi de casa y vuelve a abrir el archivo.')
const key='/'+require('crypto').randomBytes(16).toString('hex')

function show(port){
 const url='http://'+nic.address+':'+port+key
 console.log('En la misma wifi, abre '+url+'\nMantén esta ventana abierta. Pulsa Ctrl+C para terminar.')
 const QR=require(path.resolve(path.dirname(process.execPath),'../lib/node_modules/npm/node_modules/qrcode-terminal/vendor/QRCode'))
 const q=new QR(5,1);q.addData(url);q.make()
 const size=q.getModuleCount()+8
 let svg='<svg xmlns="http://www.w3.org/2000/svg" width="360" height="360" viewBox="0 0 '+size+' '+size+'" style="max-width:100%;height:auto" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="white"/>'
 q.modules.forEach((row,y)=>row.forEach((v,x)=>{if(v)svg+='<rect x="'+(x+4)+'" y="'+(y+4)+'" width="1" height="1"/>'}))
 const file=path.resolve('QR-local.html')
 fs.writeFileSync(file,'<!doctype html><meta charset=utf-8><title>Para Nuria</title><body style="text-align:center;background:#fff6df;color:#913241;font:20px Georgia"><h1>Para Nuria ♡</h1>'+svg+'</svg><p>Conecta el móvil a la misma wifi y escanea con la cámara.</p><a href="'+url+'">'+url+'</a><p>Deja el Mac despierto y la Terminal abierta.</p>')
 if(!test)require('child_process').execFile('open',[file])
}
const test=process.argv.includes('--test')
if(test)show(8080)
else http.createServer((req,res)=>{
 if(req.url!==key||!['GET','HEAD'].includes(req.method)){res.writeHead(404);return res.end()}
 res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store','Referrer-Policy':'no-referrer'})
 res.end(fs.readFileSync('index.html'))
}).on('error',e=>{console.error('No se pudo abrir la conexión local:',e.message);process.exitCode=1}).listen(0,nic.address,function(){show(this.address().port)})
