(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}
var U='c',GM=[[140,1],[150,2],[165,3],[180,4],[190,5],[200,6],[220,7],[230,8],[240,9]];
function toC(v){return U==='c'?v:U==='fan'?v+20:U==='f'?(v-32)*5/9:GM[Math.max(0,Math.min(8,Math.round(v)-1))][0];}
function gas(c){var b=GM[0];GM.forEach(function(g){if(Math.abs(g[0]-c)<Math.abs(b[0]-c))b=g;});return c<130?'½':b[1];}
function setRange(){var r=$('ov-v');if(U==='g'){r.min=1;r.max=9;r.step=1;r.value=4;}else if(U==='f'){r.min=200;r.max=480;r.step=5;r.value=350;}else if(U==='fan'){r.min=80;r.max=230;r.step=5;r.value=160;}else{r.min=100;r.max=250;r.step=5;r.value=180;}}
function ov(){var v=+$('ov-v').value;$('ov-vv').textContent=U==='g'?'Gas '+v:v+(U==='f'?' °F':' °C');var c=Math.round(toC(v)/5)*5;$('ov-c').textContent=c;$('ov-f').textContent=c-20;$('ov-fh').textContent=Math.round((c*9/5+32)/5)*5;$('ov-g').textContent=gas(c);
 $('ov-n').style.transform='rotate('+(-135+(Math.max(100,Math.min(250,c))-100)/150*270)+'deg)';
 $('ov-x').textContent=c<=150?'Low and slow: meringues, slow roasts and rich fruit cakes.':c<=175?'Moderate: sponge cakes, brownies and gentle roasting.':c<=200?'Moderately hot: cookies, muffins, pies and most roasts.':c<=225?'Hot: bread, puff pastry and crispy roast potatoes.':'Very hot: pizza, flatbreads and quick blistering.';}
function grp(id,fn,cb){[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(x){x.addEventListener('click',function(){fn(x.dataset.v);[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(y){y.classList.toggle('on',y===x);});cb();});});}
if($('ov-v')){$('ov-v').addEventListener('input',ov);grp('ov-u',function(v){U=v;setRange();},ov);ov();}
var SY=0,SZ=1;var RC=[[['Butter',9.4],['Brown sugar',8],['Caster sugar',4],['Egg',.08,'egg'],['Plain flour',12],['Bicarbonate of soda',.15],['Chocolate chips',8]],[['Butter',8],['Brown sugar',9],['Egg',.08,'egg'],['Plain flour',7],['Rolled oats',9],['Raisins',5],['Cinnamon',.15]],[['Butter',9],['Caster sugar',10],['Egg',.08,'egg'],['Plain flour',10],['Cocoa powder',2.5],['Dark chocolate chunks',8]],[['Butter',10],['Caster sugar',5],['Plain flour',15],['Cornflour',2]]];var TM=[[180,'10 to 12'],[180,'12 to 14'],[175,'10 to 12'],[160,'15 to 18']],SF=[.7,1,1.6],DC=['#3A2415','#7A3E2A','#2A160C','transparent'];
function ck(){var n=+$('ck-n').value;$('ck-nv').textContent=n;var f=n*SF[SZ];$('ck-t').innerHTML=Array(Math.min(n,24)+1).join('0').split('').map(function(_,i){return '<i style="animation-delay:'+(i*25)+'ms;--dc:'+DC[SY]+';transform:scale('+(.75+SZ*.15)+')"></i>';}).join('');
 var per=[16,12,6][SZ];$('ck-l').innerHTML=RC[SY].map(function(x){var q=x[1]*f;return '<li><span>'+x[0]+'</span><b>'+(x[2]?Math.max(1,Math.round(q))+(Math.round(q)>1?' eggs':' egg'):q>=1000?(q/1000).toFixed(2)+' kg':(q<5?q.toFixed(1):Math.round(q))+' g')+'</b></li>';}).join('')+'<li><span>Oven</span><b>'+TM[SY][0]+' °C, fan '+(TM[SY][0]-20)+' °C</b></li><li><span>Bake</span><b>'+TM[SY][1]+' minutes'+(SZ===2?', plus 2 to 3':'')+'</b></li><li><span>Trays</span><b>'+Math.ceil(n/per)+' trays of '+per+'</b></li>';}
if($('ck-n')){$('ck-n').addEventListener('input',ck);grp('ck-s',function(v){SY=+v;},ck);grp('ck-z',function(v){SZ=+v;},ck);ck();}
})();
