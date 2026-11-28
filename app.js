(function(){
document.documentElement.classList.add('js');
/* Настройки: URL Telegram-бота, CRM или серверной функции (принимает POST JSON) */
var ENDPOINT='';
var $=function(s){return document.querySelector(s)};
var OPT=['Компьютерная диагностика','Замена масла','Шиномонтаж и балансировка','Развал-схождение','Ремонт тормозной системы','Ремонт ходовой части','Ремонт двигателя','Замена ГРМ','Ремонт автоэлектрики','Полное сервисное обслуживание','Автомойка','Запчасти под заказ','Другое, нужна консультация'];
var DAYS=['Пн','Вт','Ср','Чт','Пт','Сб','Вс'];
$('#fs').innerHTML=OPT.map(function(o){return '<option>'+o+'</option>'}).join('');
var ho='';for(var i=0;i<14;i++){var a=i*Math.PI/7;ho+='<circle cx="'+(200+74*Math.cos(a)).toFixed(1)+'" cy="'+(200+74*Math.sin(a)).toFixed(1)+'" r="5.5"/>'}$('#holes').innerHTML=ho;
$('#tb').innerHTML=DAYS.map(function(d,i){return '<tr data-i="'+i+'"><td>'+d+'</td><td>'+(i>4?'выходной':'9:00–18:00')+'</td></tr>'}).join('');
$('#route').href='https://yandex.by/maps/?rtext=~'+encodeURIComponent('Город, улица, дом')+'&rtt=auto';
function now(){try{var p=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Minsk',weekday:'short',hour:'numeric',year:'numeric',month:'2-digit',day:'2-digit',hour12:false}).formatToParts(new Date()),g=function(t){return p.filter(function(x){return x.type==t})[0].value};
 return{d:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].indexOf(g('weekday')),h:(+g('hour'))%24,iso:g('year')+'-'+g('month')+'-'+g('day')}}catch(e){var n=new Date();return{d:(n.getDay()+6)%7,h:n.getHours(),iso:n.toISOString().slice(0,10)}}}
function status(){var n=now(),wk=n.d<5,open=wk&&n.h>=9&&n.h<18,t=open?'Открыто сейчас, до 18:00':wk&&n.h<9?'Закрыто, сегодня откроемся в 9:00':n.d<4?'Закрыто, откроемся завтра в 9:00':'Закрыто до понедельника, 9:00';
 $('#st').className='st'+(open?' o':'');$('#stt').textContent=t;
 [].forEach.call(document.querySelectorAll('#tb tr'),function(r){r.className=(+r.dataset.i===n.d)?'t':''});$('#fd').min=n.iso}
status();setInterval(status,60000);
[].forEach.call(document.querySelectorAll('svg.i'),function(s){s.setAttribute('aria-hidden','true');s.setAttribute('focusable','false')});
/* меню */
var mb=$('#mbtn'),mm=$('#mm');
function tg(o){mm.classList.toggle('o',o);mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'Закрыть меню':'Открыть меню');mb.innerHTML='<svg class="i" aria-hidden="true" focusable="false"><use href="#'+(o?'x':'menu')+'"/></svg>'}
mb.onclick=function(){tg(!mm.classList.contains('o'))};document.addEventListener('keydown',function(e){if(e.key==='Escape'&&mm.classList.contains('o')){tg(false);mb.focus()}});[].forEach.call(mm.querySelectorAll('a'),function(a){a.onclick=function(){tg(false)}});
/* появление блоков и вращение колеса */
var rv=document.querySelectorAll('.rv0');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.1});[].forEach.call(rv,function(x){io.observe(x)})}else{[].forEach.call(rv,function(x){x.classList.add('in')})}
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){var tk=0;addEventListener('scroll',function(){if(tk)return;tk=requestAnimationFrame(function(){tk=0;if(scrollY<1800)document.querySelector('.spin').setAttribute('transform','rotate('+(scrollY*.12).toFixed(1)+' 200 200)')})},{passive:true})}
/* блик стекла за курсором */
if(matchMedia('(hover:hover)').matches){document.addEventListener('pointermove',function(e){var c=e.target.closest&&e.target.closest('.sv article,.why div,.rv blockquote,.gc,.map,form');if(!c)return;var r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')},{passive:true})}
/* календарь: сб и вс недоступны */
(function(){var fd=$('#fd'),box=$('#cld'),grid=$('#cg'),lab=$('#cm'),btn=$('#dt'),val=$('#dtv'),vy,vm,MN=['январь','февраль','март','апрель','май','июнь','июль','август','сентябрь','октябрь','ноябрь','декабрь'];
function pad(n){return n<10?'0'+n:''+n}
function iso(y,m,d){return y+'-'+pad(m+1)+'-'+pad(d)}
function today(){return fd.min||now().iso}
function render(){var t=today().split('-'),ty=+t[0],tm=+t[1]-1;lab.textContent=MN[vm]+' '+vy;var h='';
 ['Пн','Вт','Ср','Чт','Пт','Сб','Вс'].forEach(function(d){h+='<span>'+d+'</span>'});
 var first=(new Date(vy,vm,1).getDay()+6)%7,n=new Date(vy,vm+1,0).getDate();
 for(var i=0;i<first;i++)h+='<span></span>';
 for(var d=1;d<=n;d++){var we=(first+d-1)%7>4,s=iso(vy,vm,d),off=we||s<today();
  h+='<button type="button" data-d="'+s+'"'+(off?' disabled':'')+(s==today()?' class="td"':'')+' aria-pressed="'+(fd.value==s)+'" aria-label="'+d+' '+MN[vm]+(we?', выходной':'')+'">'+d+'</button>'}
 grid.innerHTML=h;$('#cprev').disabled=(vy<ty||(vy==ty&&vm<=tm))}
function open(o){box.hidden=!o;btn.setAttribute('aria-expanded',o);if(o){var t=(fd.value||today()).split('-');vy=+t[0];vm=+t[1]-1;render()}}
btn.onclick=function(){open(box.hidden)};
$('#cprev').onclick=function(){vm--;if(vm<0){vm=11;vy--}render()};
$('#cn').onclick=function(){vm++;if(vm>11){vm=0;vy++}render()};
grid.onclick=function(e){var b=e.target.closest('button[data-d]');if(!b||b.disabled)return;fd.value=b.dataset.d;val.textContent=b.dataset.d.split('-').reverse().join('.');er('#ed','');open(false);btn.focus()};
box.addEventListener('keydown',function(e){if(e.key==='Escape'){open(false);btn.focus()}});
})();
/* форма */
var f=$('#f');
function er(id,t){var e=$(id);e.hidden=!t;e.textContent=t||'';var f2={'#en':'#fn','#ep':'#fp'}[id];if(f2)$(f2).setAttribute('aria-invalid',!!t)}
function txt(){var d=$('#fd').value;return 'Здравствуйте! Меня зовут '+$('#fn').value.trim()+'. Телефон: '+$('#fp').value.trim()+'. Интересует: '+$('#fs').value.toLowerCase()+'.'+(d?' Желаемая дата: '+d.split('-').reverse().join('.')+'.':'')}
f.addEventListener('submit',function(e){e.preventDefault();var bad=false;['#m1','#m2','#m3'].forEach(function(m){$(m).hidden=true});
 er('#en',$('#fn').value.trim().length<2?'Укажите имя':'');er('#ep',$('#fp').value.replace(/\D/g,'').length<9?'Укажите номер телефона целиком':'');
 var d=$('#fd').value,wk=d&&[0,6].indexOf(new Date(d+'T00:00').getDay())>-1;er('#ed',wk?'В выходные не работаем. Выберите день с понедельника по пятницу':'');
 if(!$('#en').hidden||!$('#ep').hidden||!$('#ed').hidden)return;
 if(!ENDPOINT){$('#m1').hidden=false;return}
 fetch(ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:$('#fn').value,phone:$('#fp').value,service:$('#fs').value,date:d})}).then(function(r){if(!r.ok)throw 0;$('#m2').hidden=false}).catch(function(){$('#m3').hidden=false})});
$('#cp').onclick=function(){var b=this,t=txt(),done=function(){b.querySelector('span').textContent='Скопировано';setTimeout(function(){b.querySelector('span').textContent='Скопировать заявку'},1800)};
 var fb=function(){var ta=document.createElement('textarea');ta.value=t;document.body.appendChild(ta);ta.select();try{document.execCommand('copy')}catch(e){}document.body.removeChild(ta);done()};
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(done,fb);else fb()};
})();
