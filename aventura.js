function page(n,title,content){
 book.className=''
 book.innerHTML='<header>PAU & NURIA · NAVIDAD 26 <span aria-label="'+n+' de 3 regalos">'+ '♥ '.repeat(n)+'♡ '.repeat(3-n)+'</span></header><footer><h1>'+title+'</h1>'+content+'</footer>'
 scrollTo(0,0)
}
const colors=['#952d42','#42745f','#d69c44','#ae7490','#4b7395','#c85a38']
function celebrate(){
 for(let i=0;i<40;i++){
  const p=document.createElement('i');p.className='confetti'
  p.style.cssText='left:'+Math.random()*96+'%;background:'+colors[i%6]+';animation-delay:'+Math.random()*.7+'s'
  document.body.append(p);setTimeout(()=>p.remove(),3300)
 }
}
function bow(action,label){
 return '<button class="bow" onclick="this.disabled=true;this.style.transition=\'opacity .35s\';this.style.opacity=0;setTimeout(()=>'+action+',360)"><svg viewBox="0 0 240 90" aria-hidden="true"><g fill="none" stroke="#912338" stroke-width="12"><path d="M0 39Q65 48 120 39T240 39M120 39Q55 -18 57 21T120 39Q187 -18 184 21T120 39Q95 74 68 78M120 39Q137 63 174 79"/><path stroke="#d06061" stroke-width="3" d="M0 36Q65 45 120 36T240 36M120 36Q55 -21 57 18T120 36Q187 -21 184 18T120 36"/></g><rect x="108" y="24" width="25" height="28" rx="8" fill="#b63649"/></svg>'+label+'</button>'
}
function cover(){
 page(0,'Quién diría…',photo(0,'Para Nuria, de tu goldito ♡')+'<p>Un año, dos navidades juntos y tres sorpresas escondidas entre estas páginas.</p>'+bow('envelope(0)','Toca el lazo para desatarlo'))
 book.className='front'
}
function envelope(i){
 page(i,['Antes de empezar…','Correo para la goldita','De mi puño y letra'][i],['Tu primera prueba está dentro del sobre.','Se entrega en mano. Solo puede abrirlo Nuria.','Esta parte quería contártela sin prisas.'][i]+'<div class="envelope"><button class="seal" aria-label="Romper sello" onclick="this.disabled=true;this.parentNode.classList.add(\'open\');this.style.opacity=0;setTimeout(()=>'+['puzzle()','gift(1)','letter()'][i]+',550)">♥</button></div><small>Toca el sello de lacre</small>')
}
function wool(a=[]){
 window.threads=a
 page(0,'Hilo a hilo','Elige tres ovillos para tejer tu diseño. Puedes repetir color.<div class="rug">✧</div><small>'+a.length+' de 3 franjas</small><p id="wools"></p><div id="result"></div>')
 const rug=book.querySelector('.rug')
 a.forEach((v,i)=>rug.style.setProperty('--'+'abc'[i],colors[v]))
 if(a.length<3)colors.forEach((c,i)=>{
  let b=document.createElement('button');b.className='swatch';b.style.setProperty('--c',c);b.ariaLabel=['Granate','Verde','Mostaza','Rosa','Azul','Naranja'][i];b.onclick=()=>wool([...a,i]);wools.append(b)
 })
 if(a.length)result.innerHTML=button('Deshacer','wool(['+a.slice(0,-1)+'])')
 if(a.length===3)result.innerHTML+=button('Descubrir la pista →','scratch()')
}
function foil(done,wrapping=false){
 const c=book.querySelector('canvas'),x=c.getContext('2d'),g=x.createLinearGradient(0,0,600,300)
 g.addColorStop(0,wrapping?'#8f2136':'#b77a34');g.addColorStop(.5,wrapping?'#be4450':'#f1cb83');g.addColorStop(1,wrapping?'#841e36':'#ac7035')
 x.fillStyle=g;x.fillRect(0,0,600,300);x.textAlign='center';x.fillStyle='#ffedcd';x.font='25px Georgia'
 for(let i=0;i<10;i++)for(let j=0;j<6;j++)if(j!==2&&j!==3)x.fillText('✧',30+i*60,35+j*48)
 x.font='italic 44px Georgia';x.fillText(wrapping?'Rasga el papel':'Rasca aquí ♡',300,165);x.globalCompositeOperation='destination-out'
 const spots=new Set()
 c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);rub(e)}
 c.onpointermove=e=>{if(c.hasPointerCapture(e.pointerId))rub(e)}
 function rub(e){
  const r=c.getBoundingClientRect(),u=(e.clientX-r.left)*600/r.width,v=(e.clientY-r.top)*300/r.height
  if(u<0||v<0||u>=600||v>=300)return
  x.beginPath();x.arc(u,v,52,0,7);x.fill();spots.add(Math.floor(u/60)+10*Math.floor(v/60))
  if(spots.size>=18){c.onpointerdown=c.onpointermove=null;done()}
 }
}
const canvasTag='<canvas width="600" height="300"></canvas>'
function scratch(){
 page(0,'Una pista dorada','Pasa el dedo por toda la tarjeta.<aside>Tu diseño podría acabar bajo tus pies…'+canvasTag+'</aside>'+button('Destapar la pista','hint()'))
 foil(hint)
}
function hint(){page(0,'Una pista dorada','<aside>Tu diseño podría acabar bajo tus pies…</aside>'+button('Abrir el primer vale','gift(0)'))}
function design(i){
 if(i===0&&window.threads)return '<div class="rug mini" style="'+window.threads.map((v,j)=>'--'+'abc'[j]+':'+colors[v]).join(';')+'">✧</div>'
 if(i===1&&window.mug)return '<div class="cup mini" style="color:'+window.mug.color+'">'+window.mug.mark+'</div>'
 return ''
}
function gift(i){
 page(i+1,['¡A tejer, goldita!','Para tus mañanas','¡A jugar, cariño!'][i],'<aside><small>Vale 0'+(i+1)+' / 03　✦　Para Nuria</small>'+design(i)+gifts[i]+'<small>Con cariño · Pau</small></aside><p class="script">'+['Esta vez los ovillos van a ser de verdad.','Para que el primer sorbo del día lleve un poquito de ti.','Ahora podrás inventarte un mundo entero. ¿Me harás un huequito?'][i]+'</p>'+button(['Pasar página →','Quedan más recuerdos →','Ver los tres regalos →'][i],['travel(0)','hunt(0)','end()'][i]))
 celebrate()
}
const trips=[
 ['Turquía',[2,3],'Nuestro primer viaje solos. Qué bien suena eso de «nos vamos los dos».'],
 ['Nieve',[4,5],'Con tanto frío, cualquier excusa es buena para pegarme un poquito más a ti.'],
 ['Andorra',[6,7],'Entre tanta montaña, yo me quedo con la compañía. ♡'],
 ['Polonia',[8],'Una sola postal para Polonia. Menos mal que los recuerdos no ocupan sitio.'],
 ['Valencia',[11,12],'De Valencia nos falta la foto, así que he colado aquí dos recuerdos nuestros. ¿Volvemos a hacernos una?'],
 ['Lanzarote',[9,10],'Si pudiera repetir una escapada mañana mismo, volvería contigo a Lanzarote.']
]
function travel(i){
 const [place,ids,note]=trips[i]
 const single=ids.length===1
 page(1,place,'<small>Postales · '+(i+1)+' / '+trips.length+'</small><p>'+note+'</p><div class="stack"></div><p class="script" id="status">'+(single?'Da la vuelta a la postal.':'Da la vuelta a las postales.')+'</p><div id="result"></div>')
 let count=0
 ids.forEach((id,j)=>{
  const b=tile(j)
  if(single)b.style.gridColumn='1 / -1'
  b.style.minHeight='20svh'
  b.innerHTML='✧<br>Postal '+(j+1)+'<br>♡'
  b.onclick=()=>{
   b.classList.add('found')
   b.innerHTML='<img alt="Postal de '+place+'" src="'+photos[id]+'">'
   if(single)b.querySelector('img').style.cssText='height:32svh;object-fit:contain'
   b.onclick=()=>enlarge(id)
   if(++count===ids.length){
    document.querySelector('#status').textContent=single?'Toca la foto para ampliarla.':'Toca una foto para ampliarla.'
    result.innerHTML=i===trips.length-1?button('Jugar al memory','memory()'):button('Más postales →','travel('+(i+1)+')')
   }
  }
 })
}
function tile(j){
 const b=document.createElement('button');b.className='tile';b.style.setProperty('--turn',j%2?'4deg':'-4deg');book.querySelector('.stack').append(b);return b
}
function decorate(mark='',color=''){
 page(1,'Un plan tranquilo','Para esos días en los que nos apetece quedarnos en casa.<div class="cup">'+mark+'</div><small>'+(mark?'Elige el color del dibujo':'Elige un dibujo para la taza')+'</small><p id="choices"></p><div id="result"></div>')
 if(!mark)['♥','☀','✿','☾'].forEach(m=>{const b=document.createElement('button');b.textContent=m;b.onclick=()=>decorate(m);choices.append(b)})
 else{
 colors.forEach(c=>{const b=document.createElement('button');b.className='swatch';b.textContent=mark;b.style.setProperty('--c',c);b.onclick=()=>decorate(mark,c);choices.append(b)})
 book.querySelector('.cup').style.color=color
 result.innerHTML=button('Cambiar dibujo','decorate()')+(color?button('Abrir mi sobre →','envelope(1)'):'')
 if(color)window.mug={mark,color}
 }
}
function hunt(round){
 const msgs=['Por las veces que me haces reír.','Por nuestras ganas de conocer mundo.','Por ese idioma que solo entendemos tú y yo.','Por lo bien que se está contigo sin hacer nada.','Por todas las fotos que nos quedan por hacer.']
 const start=round?23:19, total=4, targets=shuffle([...Array(total).keys()]).slice(0,round?3:2)
 page(2,'Nuestro pequeño mundo','<small id="score"></small><p>Busca los corazones debajo de las fotos. Toca otra vez para ampliarlas.</p><div class="stack"></div><div id="result" aria-live="polite"></div>')
 let found=0
 const update=()=>score.textContent='Corazones · '+(found+(round?2:0))+' / 5'
 update()
 for(let j=0;j<total;j++){
  const id=start+j,b=tile(j);b.innerHTML='<img alt="Levantar foto '+(j+1)+'" src="'+photos[id]+'"><span>?</span>'
  b.onclick=()=>{
   b.onclick=()=>enlarge(id);b.classList.add('found')
   const win=targets.includes(j);b.querySelector('span').textContent=win?'♥':'✧'
   result.textContent=win?msgs[(round?2:0)+found++]:'Aquí solo hay una foto preciosa, goldita.'
   update()
   if(found===targets.length)result.innerHTML+='<p>'+button(round?'Leer la carta →':'Buscar los otros tres →',round?'envelope(2)':'hunt(1)')+'</p>'
   result.scrollIntoView({block:'nearest'})
  }
 }
}
function wrap(i){
 page(2,'Una última cosita…',['Desata el lazo de la caja.','Desliza el dedo para romper el papel.','Ya casi está. ¿Qué habrá dentro?'][i]+'<div class="box">'+[ '<div class="ribbon"></div>'+bow('wrap(1)','Tira del lazo'),canvasTag,'<button class="seal" onclick="gift(2)">♥</button>'][i]+'</div>'+(i===1?button('Quitar el papel','wrap(2)'):i===2?'<small>Toca el corazón para abrir</small>':''))
 if(i===1)foil(()=>wrap(2),true)
}
const finalPhotos = shuffle(trips.map(([,ids])=>shuffle([...ids])[0]))
function collage(){
 const prints=finalPhotos.map((id,i)=>
  '<button aria-label="Ampliar recuerdo '+(i+1)+'" onclick="enlarge('+id+')"><img loading="lazy" alt="" src="'+photos[id]+'"></button>'
 ).join('')
 return '<div class="collage">'+prints+'</div><p class="script">Quién diría que en un año cabría tanto. ♡</p>'
}
function end(){
 page(3,'Continuará…','<p>Feliz Navidad, goldita.</p>'+gifts.map((g,i)=>'<aside><small>0'+(i+1)+'　✦　Nuria</small>'+design(i)+g+'</aside>').join('')+'<p class="script">Aquí falta una foto. ¿La hacemos en Filipinas?</p><div id="last">'+button('Añadir una foto ♡','choosePhoto()')+'</div><p>'+button('Releer la carta','letter(true)')+' '+button('Volver a empezar','location.reload()')+'</p>'+collage())
}
function choosePhoto(){
 const input=document.createElement('input');input.type='file';input.accept='image/*'
 input.onchange=()=>{if(input.files[0]){last.innerHTML='<figure><img alt="Nuestra próxima foto"><figcaption>Otra página juntos ♡</figcaption></figure><small>Solo en esta pantalla · no se guarda</small>';last.querySelector('img').src=URL.createObjectURL(input.files[0])}}
 input.click()
}
