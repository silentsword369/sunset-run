const g=c.getContext('2d'),K={},$=id=>document.getElementById(id),R=(x,y,w,h,f)=>{g.fillStyle=f;g.fillRect(x,y,w,h)},P=(f,...a)=>{g.fillStyle=f;g.beginPath();for(let i=0;i<a.length;i+=2)g.lineTo(a[i],a[i+1]);g.fill()},dark='#180f32'
let W,H,M,Y,L,state=0,x=0,d=0,v=0,t=60,fuel=100,cars=[],flash=0,record=+localStorage.runTime||0,ac,osc,gain,on=false
function resize(){W=c.width=innerWidth;H=c.height=innerHeight;M=W/2;Y=H*.54;L=Math.min(W*.47,H*.8)}
resize();onresize=resize
function score(){best.textContent='★ BEST   '+(record?record.toFixed(2)+' S':'--.--')}
score()
sound.onclick=()=>{if(!ac){ac=new AudioContext();osc=ac.createOscillator();gain=ac.createGain();osc.type='triangle';osc.connect(gain);gain.connect(ac.destination);gain.gain.value=0;osc.start()}on=!on;sound.textContent='♫ '+(on?'ON':'OFF')}
function mode(n){state=n;menu.hidden=n===1;pause.hidden=n!==1;foot.style.visibility=n===1?'hidden':'visible';touch.style.visibility=n===1?'visible':'hidden';hud.textContent='';for(let k in K)K[k]=false}
start.onclick=()=>{if(state!==2){x=d=v=flash=0;t=60;fuel=100;cars=Array.from({length:31},(_,j)=>({z:105+j*70,l:Math.floor(Math.random()*3)-1}))}mode(1);start.blur()}
function stop(){if(state!==1)return;mode(2);$("title").innerHTML='PAUSED';info.textContent='Auto throttle • Brake to slow down';start.textContent='▶ RESUME'}
pause.onclick=stop;onblur=stop
onkeydown=e=>{if(e.code==='Escape')state===2?start.click():stop();if(e.code==='Enter'&&state!==1&&e.target.tagName!=='BUTTON')start.click();if(e.code==='Space')e.preventDefault();K[e.code]=true}
onkeyup=e=>K[e.code]=false
for(let b of touch.querySelectorAll('button')){b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);K[b.dataset.k]=true};b.onlostpointercapture=()=>K[b.dataset.k]=false}
function car(a,b,s,color){
g.save();g.translate(a,b);g.scale(s,s)
R(-95,-14,190,20,'#0d0923');R(-84,-30,168,33,dark)
P(color,-94,-17,-91,-52,-69,-58,-51,-88,51,-88,69,-58,91,-52,94,-17)
P('#25163f',-62,-59,-48,-84,48,-84,62,-59)
for(let j=0;j<5;j++)R(-47-j*2,-81+j*5,94+j*4,2,'#683562')
R(-90,-52,180,4,'#ffd1a7');R(-91,-46,182,26,'#451538');R(-87,-17,174,8,'#160f28')
for(let i of [-1,1]){g.shadowColor='#ff154e';g.shadowBlur=14;R(i*55-28,-42,56,13,'#ff2458');R(i*55-27,-40,54,4,'#fff1ae');g.shadowBlur=0;R(i*55-12,-13,24,6,'#746087')}
R(-19,-36,38,15,'#ffe8ac');g.fillStyle=dark;g.font='bold 10px monospace';g.fillText('SR-86',-15,-25);g.restore()}
function palm(a,b,s){
g.save();g.translate(a,b);g.scale(s,s);P(dark,-7,0,5,0,19,-220,13,-220);g.translate(16,-217)
for(let j=0;j<10;j++){g.rotate(.628);g.fillStyle=dark;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(46,-40,92,17);for(let k=9;k>0;k--){g.lineTo(k*9,17-(10-k)*3);g.lineTo(k*9-7,6)}g.fill()}g.restore()}
let last=performance.now()
function frame(now){
let dt=Math.min(.05,(now-last)/1000);last=now
if(state===1){
let boost=K.Space&&fuel>1
fuel=Math.max(0,Math.min(100,fuel+dt*(boost?-32:K.Space?0:5)))
v+=((K.ArrowDown||K.KeyS?45:boost?290:K.ArrowUp||K.KeyW?220:198)-v)*dt*2
x=Math.max(-1.26,Math.min(1.26,x+dt*3*((K.ArrowRight||K.KeyD||0)-(K.ArrowLeft||K.KeyA||0))))
d+=v*dt/3.6;t-=dt;flash=Math.max(0,flash-dt)
for(let o of cars){o.z+=dt*23;if(Math.abs(o.z-d)<5&&Math.abs(x-o.l)<.54&&!o.hit){v=52;flash=.35;o.hit=true}}
hud.innerHTML=Math.ceil(t)+' S　 <b>'+Math.max(0,3000-Math.floor(d))+' M</b>　 '+Math.round(v)+' KM/H<br>⚡ '+Math.round(fuel)+'%'
if(d>=3000||t<=0){let win=d>=3000;mode(3);$("title").innerHTML=win?'FINISH':'TIME UP';info.textContent=win?(60-t).toFixed(2)+' SECONDS':Math.floor(d)+' M / 3000 M';start.textContent='↻ RUN AGAIN';if(win&&(!record||60-t<record)){localStorage.runTime=record=60-t;score()}}
}
if(ac){gain.gain.value=on&&state===1?.045:0;osc.frequency.value=50+v*.55}
let sky=g.createLinearGradient(0,0,0,Y);['#241344','#733275','#ef5282','#ff9764','#ffe38b'].forEach((f,i)=>sky.addColorStop(i/4,f));R(0,0,W,Y,sky)
for(let i=1;i<100;i++)R((i*731.38)%W,(i*i*11)%(.3*H),2,1,'#ffffff88')
let r=H*.125
for(let i=-r;i<r;i++){let w=Math.sqrt(r*r-i*i);if(i<0||i%12<8)R(M-w,Y-r*.72+i,2*w,1.2,'#fff49b')}
R(0,Y,W,H,'#ac4276')
for(let i=0;i<90;i++)R((i*173)%W,Y+i*i*.06,30+i,2,'#ff997d')
for(let j=0;j<2;j++)for(let i=0;i<W;i+=24){let h=H*(.02+.24*Math.abs(i-M)/M)*(.4+.6*Math.sin(i*43+j)**2)*(1-j*.28);R(i,Y-h,26,h+1,j?dark:'#883364');if(j)for(let u=6;u<h;u+=9)R(i+4,Y-h+u,12,2,u%5?'#ff756688':'#75dce2')}
function road(w,f){P(f,M-4,Y,M+4,Y,M+L*w,H,M-L*w,H)}
road(1.32,dark);road(1.13,'#ff5482');road(1.08,'#382445');road(1,'#fcb097');road(.987,'#29203e')
for(let j=38;j>=-2;j--){let z=j*14+28-d%28,q=12/(12+Math.max(0,z)),b=Y+q*(H-Y)
if(z<0)continue;for(let sign of [-1,1]){let a=M+sign*q*L/3;P('#f9bebe',a-q*4,b,a+q*4,b,M+sign*q*L*.265,b-q*(H-Y)*.2)
if(j%2===0)palm(M+sign*q*L*1.35,b,q*H/360)}}
for(let o of [...cars].reverse()){let z=o.z-d;if(z>=-6&&z<350){let q=12/(15+z);car(M+o.l*q*L*.66,Y+q*(H-Y),q*L/460,o.l?'#37cfe4':'#ffac43')}}
car(M+x*L*.53,H*.895,L/460,'#ff286d')
if(flash)R(0,0,W,H,'#ff235944')
requestAnimationFrame(frame)}
requestAnimationFrame(frame)
