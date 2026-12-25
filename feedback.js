(()=>{
'use strict';
const endpoint='https://endless-siege-feedback.3-14lot1997.workers.dev/';
const send=document.getElementById('send-review');
siegeQuestions.find(s=>s.step===4).fields.unshift(
 {id:'os',question:'Операционная система (по желанию)',answer:'one',required:false,show_if:{type:['bug']},options:['Windows 11','Windows 10','Windows 8 / 8.1','Windows 7','Linux / SteamOS','macOS','Другая','Не знаю'].map(label=>({label}))},
 {id:'os_detail',question:'Название и версия системы',answer:'text',required:false,placeholder:'Например, Windows XP',show_if:{type:['bug'],os:['Другая']}}
);
const steps=siegeQuestions.map(step=>step.step===6?{...step,title:'Сведения о вылете',show_if:{type:['bug']},fields:step.fields.filter(f=>!['att_save','att_shot'].includes(f.id))}:step), fields=steps.flatMap(s=>s.fields);
const $=id=>document.getElementById(id), form=$('survey'), result={value:''};
const sections=new Map(),fieldsUI=new Map();
let answers={}, crashManual=false;
function add(parent,tag,cls,text){
 const el=document.createElement(tag);
 if(cls)el.className=cls;
 if(text)el.textContent=text;
 parent.append(el);return el;
}
const value=o=>o.value??(o.code||o.label);
const variant=f=>f.variants?.[answers[f.options_by]];
const choices=f=>variant(f)?.options||f.options||[];
const chosen=id=>choices(fields.find(f=>f.id===id)).find(o=>value(o)===answers[id]);
const matches=c=>!c||Object.entries(c).every(([k,v])=>v.includes(answers[k]));
const question=f=>variant(f)?.question||f.question;
const visible=f=>!fieldsUI.get(f.id).box.hidden&&!sections.get(f.step).hidden;
function fillOptions(f,ui){
 const items=choices(f);
 if(ui.items!==items){
  ui.items=items;ui.group.replaceChildren();
  for(const o of items){
   const label=add(ui.group,'label'), radio=add(label,'input');
   radio.type='radio';radio.name='survey-'+f.id;radio.value=value(o);
   const name=add(label,'span','',o.label);
   if(o.note)add(name,'small','',o.note);
   radio.onchange=()=>{
    if(!radio.checked)return;
    answers[f.id]=radio.value;
    for(const child of fields)if(child.options_by===f.id)delete answers[child.id];
    if(!crashManual){
     const crash=fieldsUI.get('att_crash');
     const on=matches(crash.field.auto.check_when);
     answers.att_crash=crash.input.checked=on;
     crash.help.open=on;
    }
    refresh();
   };
  }
 }
 for(const i of ui.group.querySelectorAll('input'))i.checked=i.value===answers[f.id];
 const tip=chosen(f.id)?.hint;
 ui.tip.textContent=tip||'';ui.tip.hidden=!tip;
 ui.box.setAttribute('aria-label',question(f));
 if(f.id==='kind'){
  ui.heading.textContent=question(f);
  ui.hint.textContent=variant(f)?.hint||'';ui.hint.hidden=!ui.hint.textContent;
 }
}
function build(){
 for(const step of steps){
  const part=step.step===1?$('topics'):add($('questions'),'div','part');
  sections.set(step.step,part);
  let heading,hint,row;
  if(step.step!==1){
   heading=add(part,'h3','',step.title);
   if(step.note)add(heading,'small','',step.note);
   hint=add(part,'p','hint',step.hint);hint.hidden=!step.hint;

  }
  for(const f of step.fields){
   f.step=step.step;
   const one=f.answer==='one',check=f.answer==='checkbox';
   let parent=part;
   if(['version','wave','hero'].includes(f.id))parent=row??=add(part,'div','row');
   if(f.id==='wave_approx')parent=fieldsUI.get('wave').box;
   if(f.show_if?.att_crash)parent=fieldsUI.get('att_crash').help;
   const box=add(parent,one?'fieldset':'div','field');
   const ui={box,heading,hint,field:f};fieldsUI.set(f.id,ui);
   if(one){
    if(step.fields.length>1)add(box,'legend','',f.question);
    ui.group=add(box,'div','options');
    ui.tip=add(box,'div','tip');
   }else if(check){
    const label=add(box,'label','check');
    ui.input=add(label,'input');ui.input.type='checkbox';label.append(f.question);
    if(f.help){
     ui.help=add(box,'details');
     add(ui.help,'summary','',f.id==='att_crash'?'Где найти сведения о вылете?':f.id==='att_save'?'Где найти сохранение?':'Как сделать снимок?');
     add(ui.help,'div','',f.help);
     if(f.warning)add(ui.help,'div','tip',f.warning);
    }
   }else{
    if(f.hint)add(box,'p','hint',f.hint);
    const id='entry-'+f.id;
    if(f.id!=='contact'){
     const label=add(box,'label','prompt',f.question);label.htmlFor=id;
     if(f.note)add(label,'small','',' ('+f.note+')');
    }
    const input=ui.input=add(box,f.answer==='longtext'?'textarea':'input');
    input.id=id;input.placeholder=f.placeholder||'';
    if(f.id==='contact')input.setAttribute('aria-label',f.question);
    if(f.answer==='number'){input.type='number';input.min=f.min;input.max=f.max;input.inputMode='numeric'}
    if(f.answer==='number')input.onchange=()=>{if(!input.validity.valid){input.value='';answers[f.id]='';refresh()}};
    if(f.answer==='longtext')input.rows=2;
   }
   if(!one)ui.input.oninput=()=>{
    const i=ui.input;
    answers[f.id]=check?i.checked:i.value.trim();
    if(f.id==='att_crash'){crashManual=true;ui.help.open=i.checked}
    if(f.answer==='number'&&!i.validity.valid)answers[f.id]='';
    refresh();
   };
  }
 }
}
let pending=false;
function refresh(){
 send.disabled=!endpoint||pending;
 const a=answers;
 $('response').hidden=!a.type;$('copy-status').textContent='';$('confirm-reset').hidden=true;
 for(const step of steps){
  const part=sections.get(step.step);
  part.hidden=step.step!==1&&(!a.type||!matches(step.show_if));
  if(part.hidden)continue;
  for(const f of step.fields){
   const ui=fieldsUI.get(f.id);
   ui.box.hidden=!matches(f.show_if)||(!!f.options_by&&!variant(f));
   if(!ui.box.hidden&&f.answer==='one')fillOptions(f,ui);
  }
 }
 if(!a.type){result.value='';return}
 const t=chosen('type'),k=chosen('kind'),place=chosen('area'),sub=chosen('sub');
 const missing=fields.filter(f=>visible(f)&&f.required&&(!f.required_except||!matches(f.required_except))&&!a[f.id]);
 const todo=$('todo');todo.replaceChildren();
 if(missing.length){
  todo.append('Остались вопросы. ');
  const short={kind:'Тип сообщения',area:'Раздел игры',sub:'Уточнение',save:'Сохранение',bug_what:'Суть ошибки',bal_what:'Причина',idea_what:'Описание идеи',text_where:'Место в игре'};
  missing.forEach((f,i)=>{
   if(i)todo.append(' · ');
   const jump=add(todo,'button','',short[f.id]||question(f));
   jump.type='button';jump.onclick=()=>{
    const {box}=fieldsUI.get(f.id);box.scrollIntoView({block:'center'});
    box.querySelector('input,textarea')?.focus({preventScroll:true});
   };
  });
 }else todo.textContent='Все основные вопросы заполнены.';
 const wave=a.wave?(a.wave_approx?'~':'')+a.wave:'?';
 const tags=[t.code,k?.code,sub?.code||place?.place_code,chosen('city')?.tag,chosen('diff')?.tag,a.wave?'в'+a.wave:''].filter(Boolean).map(x=>'#'+x);
 const lines=['[Осада '+(a.version||'?')+'] '+tags.join(' '),'Вид: '+t.label+(k?' · '+k.code+' — '+k.label:'')];
 if(place||a.type!=='idea'){
  let where=place?.label||'—';
  if(sub)where+=' → '+sub.label+' ('+sub.code+')';
  if(place?.place_code)where+=' ('+place.place_code+')';
  if(a.area==='Б'&&a.boss)where+=', босс: '+a.boss;
  lines.push('Где: '+where);
 }
 lines.push('Версия: '+(a.version||'?')+' | Город: '+(a.city||'?')+' | Сложность: '+(a.diff||'?')+' | Волна: '+wave+(a.hero?' | Герой: '+a.hero:''));
 if(a.type==='bug'&&a.os)lines.push('ОС: '+(a.os==='Другая'&&a.os_detail?a.os_detail:a.os));
 if(a.type==='bug')lines.push('Игра: '+(chosen('save')?.label||'?')+' | Повторяется: '+(a.rep||'?')+' | Мешает: '+(a.imp||'?'));
 for(const f of fields)if(f.step===5&&visible(f))lines.push(f.out+': '+(a[f.id]||'—'));
 
 
 if(a.type==='bug'&&a.att_crash)lines.push('Вылет: модуль '+(a.crash_module||'?')+', код '+(a.crash_code||'?')+', смещение '+(a.crash_offset||'?'));
 if(a.contact)lines.push('Связь: '+a.contact);
 result.value=lines.join('\n');
}
form.onsubmit=e=>e.preventDefault();
const status=$('copy-status');
if(endpoint)$('delivery-note').textContent='Ответы получит автор в закрытом репозитории GitHub. Контакт для ответа указывать необязательно.';
send.onclick=async()=>{
 if(!endpoint||pending||!answers.type)return;
 const text=result.value;
 if(!fields.some(f=>f.step===5&&visible(f)&&answers[f.id])){
  status.textContent='Коротко опишите ситуацию своими словами.';
  fieldsUI.get(fields.find(f=>f.step===5&&visible(f)).id).input.focus();return;
 }
 if(text.length>4000){status.textContent='Сократите отзыв на '+(text.length-4000)+' символов.';return}
 pending=true;send.disabled=true;status.textContent='Отправляем…';
 try{
  const r=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text}),credentials:'omit',signal:AbortSignal.timeout(18000)});
  if(!r.ok||(await r.json()).ok!==true)throw Error();
  status.textContent='Спасибо! Отзыв доставлен.';
  send.disabled=text===result.value;
 }catch{status.textContent='Доставка не подтверждена. Ответы сохранены на странице. Попробуйте позже.';send.disabled=false}
 finally{pending=false}
};
$('reset-review').onclick=()=>{$('confirm-reset').hidden=false;$('no-reset').focus()};
$('no-reset').onclick=()=>{$('confirm-reset').hidden=true;$('reset-review').focus()};
$('yes-reset').onclick=()=>{
 answers={};crashManual=false;form.reset();
 for(const el of form.querySelectorAll('details'))el.open=false;
 refresh();$('feedback').scrollIntoView();$('topics').querySelector('input').focus({preventScroll:true});
};
build();refresh();
})();
