"use strict";
const releaseURL = "";
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
const img=(path,ext='png')=>'img/'+path+'.'+ext;
const set=(el,prop,value)=>el.setAttribute('aria-'+prop,String(value));
const press=(container,idx)=>Array.from(container.children).forEach((b,i)=>set(b,'pressed',idx===i));
const loop=(i,n)=>(i+n)%n;
const buildings=[
 ['Совет города','gold','Пожертвуйте золото и выберите усиления для армии, героя или экономики. Улучшайте Дом старейшин до Капитолия, чтобы чаще получать редкие усиления.'],
 ['Кузница','ballista','Отдайте мастерам редкие ресурсы, чтобы увеличить урон и прочность баллисты или открыть её особые способности.'],
 ['Осадный инженер','engineer','Постройте Цитадель, чтобы нанять инженера. За золото, древесину и руду он укрепит стены, улучшит башни и поставит перед крепостью мины.'],
 ['Гильдия разведчиков','spy','Выясните, какое войско придёт завтра и какой босс придёт в конце недели. Ещё разведчики могут устроить диверсию и ослабить врага.'],
 ['Гильдия магов','sphere_light','Купленные заклинания сразу попадают в книгу героя, даже если он не изучал нужную школу магии. Чем дольше длится осада, тем сильнее предложения гильдии.'],
 ['Таверна','heart-imp','Астролог меняет эффект недели, Плотник строит и чинит баллисту, Ментор помогает переучить навыки, а Заклинатель душ превращает камни боссов в усиления героя.']
];
const panelNames=buildings.map(x=>x[0]);
const panelDetails=['Ратуша, выбор усиления','Мастерская баллист, выбор усиления','Осадный инженер','Гильдия разведчиков перед седьмой волной','Гильдия магов с дополнительной ячейкой','Таверна'];
const caption=i=>panelNames[i]+' · '+(i===4?'Пример с дополнительной ячейкой':'Пример интерфейса');
const abilities=[
 ['Логистика','За каждую отбитую волну вы получаете на 5%, 10% или 15% больше золота и ресурсов в зависимости от уровня навыка.'],
 ['Разведка','Разведчики бесплатно расскажут о враге, разведают его войско и назовут босса недели.'],
 ['Бесшумный преследователь','Диверсия становится бесплатной. Шанс успеха возрастает на 20%, а обзор героя увеличивается на 12 клеток.'],
 ['Управление казной','Горожане приносят на 10% больше золота после каждой отбитой волны.'],
 ['Сбор войск','Еженедельный прирост во всех жилищах увеличивается на 50% от базового. Бонус складывается с эффектами Цитадели и Замка.'],
 ['Дипломатия','После победы замена предложенных отрядов в окне пополнения обходится на 25% дешевле.'],
 ['Удача в пути','Каждая единица удачи героя увеличивает награду золотом и ресурсами на 2,5%. Максимальная прибавка — 10%.'],
 ['Некромантия','По мере роста мастерства герой поднимает от 20% до 50% павших живых врагов. На последнем уровне поднятие стоит на 30% меньше тёмной энергии.'],
 ['Вечное рабство','После сражения некромант восстанавливает здоровье всем пострадавшим отрядам нежити.'],
 ['Обитаемые шахты','Ежедневно в город поступают по две единицы древесины и руды и по одной единице каждого редкого ресурса.'],
 ['Ангел-хранитель','Теперь ангел приходит не только в случае поражения, но и в конце каждого боя и восстанавливает часть потерь всем отрядам в армии героя.'],
 ['Родные земли','Все существа в армии героя получают +2 к скорости перемещения в бою.']
];
const bosses=[
 ['imp','Повелитель чертей','В начале боя призывает орды чертей. Затем накрывает город волнами адского огня.','Адская волна'],
 ['shaman','Гоблин-шаман','Созывает к замку войска Великой Орды. «Ярость Орды» обрушивается на один из ваших отрядов.','Ярость предков'],
 ['pitlord','Пещерный владыка','Открывает врата ада перед стенами, обрушивает метеоритный дождь на все отряды и усиливает демонов магией Света.','Демонические врата'],
 ['banshee','Банши','«Волна смерти» ранит ваших воинов и исцеляет вражескую нежить. Проклятия Банши поражают даже тех, кто обычно защищён от магии разума.','Волна смерти'],
 ['highlich','Король мёртвых','Призывает нежить, проклинает гарнизон магией Тьмы и поднимает павших воинов своей армии.','Наследие лича'],
 ['sultan','Султан джиннов','Посылает горгулий, ускоряет свою армию и призывает магов. Пока султан жив, удача вашего героя снижена на 3.','Щит джинна'],
 ['ent','Древний энт','Удары по земле опутывают корнями всю армию. Корни ранят отряды в начале каждого раунда, и каждый новый удар усиливает этот урон.','Дубовая кожа'],
 ['waterel','Водный элементаль','Призывает элементалей, обрушивает «Ледяную глыбу» на гарнизон и баллисту, а затем замораживает отряды ледяной волной.','Ледяной щит']
];
const burger=$('.burger'),nav=$('nav');
function menu(open){set(burger,'expanded',open);set(burger,'label',open?'Закрыть меню':'Открыть меню');nav.classList.toggle('open',open)}
burger.onclick=()=>menu(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!burger.contains(e.target))menu(false)});
document.addEventListener('focusin',e=>{if(!e.target.closest('header'))menu(false)});
const sections=$$('main section[id]'),links=$$('nav a');
function highlight(){
 let active=sections.filter(el=>el.getBoundingClientRect().top<=window.innerHeight*.34).at(-1);
 if(!active)active=sections[0];
 if(window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-2)active=sections.at(-1);
 for(const a of links)if(a.hash==='#'+active.id)set(a,'current','location');else a.removeAttribute('aria-current');
}
window.addEventListener('scroll',highlight,{passive:true});highlight();
for(const h of $$('h2:not(#author-title)')){
 const mark=icon('flourish').replace('<svg ','<svg viewBox="0 0 174 22" ');
 h.insertAdjacentHTML('afterbegin',mark);h.insertAdjacentHTML('beforeend',mark);
}
function buttons(el,labels,fn,render=(name)=>name){
 el.replaceChildren();
 return labels.map((name,i)=>{
 const b=document.createElement('button');b.type='button';b.innerHTML=render(name,i);b.title=name;set(b,'label',name);b.onclick=()=>fn(i);el.append(b);return b;
 })
}
function pager(id,fn){
 const el=$(id);
 el.innerHTML='<button aria-label="Назад">'+icon('prev')+'</button><span></span><button aria-label="Вперёд">'+icon('next')+'</button>';
 el.firstChild.onclick=()=>fn(-1);el.lastChild.onclick=()=>fn(1);
 el.onkeydown=e=>keys(e,fn);
 return (i,n)=>el.children[1].textContent=(i+1)+' / '+n;
}
function keys(e,fn){if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();e.stopPropagation();fn(e.key==='ArrowRight'?1:-1)}}
function swipe(el,fn){
 let start;
 el.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
 el.addEventListener('touchend',e=>{if(!start||!e.changedTouches.length)return;
 const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
 if(Math.abs(dx)>45&&Math.abs(dx)>1.5*Math.abs(dy))fn(dx<0?1:-1);start=null},{passive:true});
}
let current=0;
const dialog=$('#viewer'),large=$('#large');
const showPage=pager('#img-pager',n=>draw(current+n));
function draw(i){
 current=loop(i,panelNames.length);
 large.alt=panelDetails[current];
 large.src=img('panel'+current,'webp');
 $('.viewer-label').textContent=caption(current);
 showPage(current,panelNames.length);
}
function openView(i){draw(i);dialog.showModal();$('.exit').focus({preventScroll:true})}
$('.exit').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog||e.target.classList.contains('viewer-body'))dialog.close()};
document.addEventListener('keydown',e=>{
 if(dialog.open)keys(e,n=>draw(current+n));
 else if(e.key==='Escape'&&nav.classList.contains('open')){menu(false);burger.focus()}
});
swipe(large,n=>draw(current+n));
let panel=0;
function pickBuilding(n){
 panel=n;
 $$('.building').forEach((row,i)=>{set(row.firstChild,'expanded',i===n);row.lastChild.hidden=i!==n});
 const im=$('#panelpic img');const sizes=[[1560,1144],[1560,1144],[900,572],[1920,1440],[1932,1260],[720,600]];
 [im.width,im.height]=sizes[n];im.src=img('panel'+n,'webp');im.alt=panelDetails[n];
 $('#panel-caption').textContent=caption(n);
}
buildings.forEach(([name,pic,body],i)=>{
 const el=document.createElement('div');el.className='building';
 el.innerHTML='<button aria-controls="building'+i+'"><img src="'+img(pic)+'" alt="" loading="lazy">'+name+'</button><p id="building'+i+'">'+body+'</p>';
 el.firstChild.onclick=()=>{
 if(panel===i&&!el.lastChild.hidden){
  el.lastChild.hidden=true;set(el.firstChild,'expanded',false);
 }else pickBuilding(i);
 };
 $('#structures').append(el);
});
pickBuilding(0);$('#panelpic').onclick=()=>openView(panel);
swipe($('#panelpic'),n=>pickBuilding(loop(panel+n,buildings.length)));
const groups=[[0,1,2,11],[3,6,5,9],[4,10,7,8]];
let group=0;
function pickSkill(i){
 group=loop(i,groups.length);press($('#skill-tabs'),group);
 $('#skill-list').innerHTML=groups[group].map(k=>'<div class="skill"><img loading="lazy" src="'+img('skill'+k)+'" alt=""><div><h3>'+abilities[k][0]+'</h3><p>'+abilities[k][1]+'</p></div></div>').join('');
}
buttons($('#skill-tabs'),['Логистика','Экономика','Армия'],pickSkill);
pickSkill(0);swipe($('#skill-list'),n=>pickSkill(group+n));
let visible=items,art=0;
const setArtPage=pager('#art-pager',n=>pickItem(art+n));
function pickItem(i){
 art=loop(i,visible.length);press($('.inventory'),art);
 const [key,title,desc,rarity]=visible[art];
 $('#relic-img').src=img(key);$('#relic-title').textContent=title;
 $('#relic-type').textContent=['Снаряжение','Легендарный артефакт','Магическая сфера'][rarity];
 $('#relic-desc').textContent=desc;setArtPage(art,visible.length);
}
function pickCat(i){
 press($('#categories'),i);
 visible=i===0?items:items.filter(x=>x[3]===[-1,1,0,2][i]);
 buttons($('.inventory'),visible.map(x=>x[1]),pickItem,(_,k)=>'<img src="'+img(visible[k][0])+'" alt="" loading="lazy">');
 pickItem(0);
}
buttons($('#categories'),['Все 29','Легендарные','Снаряжение','Сферы'],pickCat);
pickCat(0);swipe($('#relic-display'),n=>pickItem(art+n));
let boss=0;
const setBossPage=pager('#boss-pager',n=>pickBoss(boss+n));
function pickBoss(i){
 boss=loop(i,bosses.length);press($('.boss-row'),boss);
 const [key,title,desc,skill]=bosses[boss];$('#boss-name').textContent=title;$('#boss-text').textContent=desc;$('#soul').src=img('heart-'+key);$('#soul-skill').textContent=skill;
 setBossPage(boss,bosses.length);
}
buttons($('.boss-row'),bosses.map(x=>x[1]),pickBoss,(_,k)=>'<img loading="lazy" alt="" src="'+img('boss-'+bosses[k][0])+'">');
pickBoss(0);swipe($('.boss-info'),n=>pickBoss(boss+n));
for(const row of $$('[role=group]')){
 row.onkeydown=e=>keys(e,n=>{
 const index=Array.from(row.children).indexOf(document.activeElement);
 const b=row.children[loop(index+n,row.children.length)];b.focus({preventScroll:true});b.click();
 })
}
if(releaseURL){
 $('#file').replaceChildren();
 $('.action').setAttribute('href','#author');
 $('.action span').textContent='Скачать мод';
 $('.action use').setAttribute('href','#get');
 const a=document.createElement('a');a.href=releaseURL;a.className='btn red';a.innerHTML=icon('get')+'Скачать сборку';a.rel='noopener noreferrer';$('#file').append(a);
 const meta=document.createElement('small');meta.textContent='Heroes V Endless Siege · RAR · 1,95 ГБ';$('#file').append(meta);
 $('#first-step').prepend('Распакуйте архив в отдельную папку. ');
}
