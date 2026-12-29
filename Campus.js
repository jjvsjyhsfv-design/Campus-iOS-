// Campus · версия 2.0.27
// Создатель проекта — Толкачев Кирилл Юрьевич.
// © Толкачев Кирилл Юрьевич, 2026. Уведомление относится к созданным им оригинальным элементам Campus, права на которые ему принадлежат.
// Ответственность пользователя
// Перед первым запуском ознакомьтесь с условиями использования Campus. Начиная пользоваться приложением, вы принимаете на себя ответственность за свои решения и действия на основе его данных.
// В работе Campus возможны сбои. Расписание, сведения о преподавателях и оценки могут содержать ошибки или устареть. Расчёт рейтинга приблизительный и не гарантирует получение зачёта или допуска.
// Перед занятием или аттестацией сверяйте даты, время, оценки и требования с официальными источниками университета.
// Эти условия не ограничивают права пользователя и ответственность разработчика в случаях, когда такое ограничение запрещено законом.
// Кому разрешено пользоваться
// Устанавливать и запускать Campus на своих устройствах для собственной учёбы могут только те пользователи, которым Толкачев Кирилл Юрьевич лично разрешил это. Получение файла от другого студента само по себе такого разрешения не даёт.
// Для этого предоставляется безвозмездная простая (неисключительная) лицензия. Передавать это разрешение другим лицам нельзя. Началом использования и принятием этих условий считается первый запуск полученной с разрешения копии после ознакомления с условиями.
// Ограничения
// Без отдельного письменного разрешения правообладателя нельзя рассылать копии Campus, выкладывать скрипт в открытый доступ, продавать копии, предоставлять платный доступ или встраивать охраняемые части программы в другие продукты. Это касается и переработанных версий.
// Нельзя выдавать чужую работу за свою. Сохраняйте сведения об авторстве при разрешённом копировании. Возможности, которые закон прямо предоставляет пользователю без согласия правообладателя, сохраняются.
// Границы прав
// Campus — независимый студенческий проект. Условия не распространяются на сами идеи и методы расчёта, материалы университета, Scriptable и другие сторонние продукты. Разработчик не заявляет прав на личные записи, оценки и QR-пропуска пользователей.
// Правовые основания
// Гражданский кодекс Российской Федерации, часть IV.
// Статьи 1228 и 1265 — авторство и право на имя. Статьи 1259 и 1261 — охрана программ для ЭВМ, включая исходный код.
// Статьи 1270 и 1271 — исключительное право и знак охраны авторского права. Пункт 5 статьи 1286 — условия простой лицензии на программу.
// Статья 1273 (подпункт 3) и статья 1280 — пределы копирования в личных целях и права законного пользователя программы.
// Campus Offline • Scriptable • отдельная локальная база
function widgetLessons(d,now){
const group=d?.profile?.group
return (d?.lessons||[]).filter(l=>l&&l.term===d.term&&(!group||!l.importGroup||group===l.importGroup)&&l.name)
.map(l=>({...l,a:Date.parse(l.date+'T'+l.start),b:Date.parse(l.date+'T'+l.end)}))
.filter(l=>l.b>now&&l.a<l.b).sort((a,b)=>a.a-b.a)
}
function campusWidget(d){
const now=Date.now(),list=widgetLessons(d,now),l=list[0],small=config.widgetFamily==='small',big=config.widgetFamily==='large'
const w=new ListWidget(),g=new LinearGradient()
const tones=[['#286854','#12372F','#B4F5D7'],['#893D50','#431A29','#FFD1D7'],['#795919','#402E10','#FFE2A3'],['#536271','#212C37','#D6EAFF'],['#6032ED','#291454','#D6FF63']][d?.color]||['#286854','#12372F','#B4F5D7']
g.colors=tones.slice(0,2).map(h=>new Color(h));g.locations=[0,1];g.startPoint=new Point(0,0);g.endPoint=new Point(1,1)
w.backgroundGradient=g;w.url=URLScheme.forRunningScript()
w.setPadding(13,15,13,15)
const mint=new Color(tones[2]),white=Color.white()
function txt(box,value,size,color=white,lines=1){
 const t=box.addText(String(value));t.font=Font.semiboldSystemFont(size);t.textColor=color;t.lineLimit=lines;t.minimumScaleFactor=.72;return t
}
function day(row){
 const date=new Date(row.a)
 return ['Вс','Пн','Вт','Ср','Чт','Пт','Сб'][date.getDay()]+', '+date.getDate()+' '+ 'янв фев мар апр мая июн июл авг сен окт ноя дек'.split(' ')[date.getMonth()]
}
const top=w.addStack()
txt(top,'CAMPUS',11,mint);top.addSpacer()
if(l)txt(top,day(l),11,mint)
w.addSpacer()
if(!l){
 txt(w,d?.lessons?.length?'Ближайших пар нет':'Добавь расписание',small?16:21,white,2)
 w.addSpacer(6);txt(w,'Открыть Campus ›',13,mint)
 w.refreshAfterDate=new Date(now+900000)
}else{
 const live=l.a<=now,target=live?l.b:l.a
 txt(w,live?'Сейчас':small?'Дальше':'Следующая пара',12,mint)
 w.addSpacer(3);txt(w,l.name,small?17:21,white,2)
 w.addSpacer(4);txt(w,l.start+' – '+l.end+(!small&&l.type?'   ·   '+l.type:''),small?14:15)
 if(target-now<=86400000){
 w.addSpacer(5)
 const row=w.addStack()
 txt(row,live?'Конец ':'Начало ',12,mint)
 const r=row.addDate(new Date(target));r.applyRelativeStyle();r.textColor=mint;r.font=Font.semiboldSystemFont(12)
 }
 if(big&&list.length>1){
 w.addSpacer(17);txt(w,'ДАЛЕЕ',11,mint)
 for(const x of list.slice(1,4)){w.addSpacer(9);txt(w,(x.date===l.date?'':day(x)+'  ·  ')+x.start+'   '+x.name,14)}
 }
 w.refreshAfterDate=new Date(Math.min(target+1000,now+1800000))
}
w.addSpacer()
Script.setWidget(w)
}

const accessURL="https://script.google.com/macros/s/AKfycbw_ZiNL5aiSRDDpLdRZi458xM8cncz2OX2R-VpqVkeRMVmexRN1vxfYjhW1aEF123Kj/exec"
const accessID='campus2.'+accessURL.split('/')[5]
const exitID=accessID+'.logout'
const widgetMode=config.runsInWidget
const vault={get(){return Keychain.contains(accessID)?JSON.parse(Keychain.get(accessID)):null},put(v){Keychain.set(accessID,JSON.stringify(v))}}
async function warning(title,msg){
 if(widgetMode){
 const w=new ListWidget();w.backgroundColor=new Color('#164737')
 for(let v of ['CAMPUS',title,'Открыть Campus ›']){let t=w.addText(v);t.textColor=Color.white();t.font=Font.semiboldSystemFont(14);w.addSpacer(7)}
 w.url=URLScheme.forRunningScript();w.refreshAfterDate=new Date(Date.now()+900000);Script.setWidget(w)
 }else{
 const a=new Alert();a.title=title;a.message=msg;a.addAction('Закрыть');a.addAction('Связаться с автором')
 if(await a.presentAlert()===1)Safari.open('https://t.me/SB2633zzz')
 }
 return false
}
async function bounded(task,ms,fallback){
 let timer
 const timeout=new Promise(resolve=>{timer=Timer.schedule(ms,false,()=>resolve(fallback))})
 try{return await Promise.race([task,timeout])}
 finally{if(timer)timer.invalidate()}
}
function requestAccess(record,join){
 return bounded(fetchPermission(record,join),join?14000:8000,'network').catch(()=>'network')
}
async function fetchPermission(record,join){
 const req=new Request(accessURL)
 req.method='POST';req.headers={'Content-Type':'application/json'}
 req.body=JSON.stringify({action:join?'join':'check',key:record.key,widget:widgetMode,...(join||{})})
 req.timeoutInterval=join?10:6
 try{
 const obj=await req.loadJSON()
 if(obj?.campus===2&&['ok','unknown','pending','blocked','paused','closed','invalid','busy','error'].includes(obj.status))return obj.status
 }catch(e){}
 return 'network'
}
async function gate(){
 let record=vault.get()
 if(!record&&widgetMode)return warning('Открой Campus для входа')
 let result=record?await requestAccess(record):'unknown'
 if(record&&vault.get()?.key!==record.key)return false
 if(result==='unknown'){
 if(record){record.until=0;vault.put(record)}
 if(widgetMode)return warning('Нужен вход в Campus')
 const a=new Alert();a.title='Доступ к Campus'
 a.message='Для проверки приглашения администратору @SB2633zzz через Google передаются введённые данные, идентификатор доступа, версия и время запуска. Можно указать псевдоним и оставить группу пустой. Оценки, QR и пароль ЛК не передаются. Для удаления заявки свяжись с автором.'
 a.addTextField('Одноразовый код');a.addTextField('Имя или псевдоним');a.addTextField('Группа, например 1.1.65 (необязательно)')
 a.addAction('Согласен, отправить заявку');a.addCancelAction('Отмена')
 if(await a.presentAlert()!==0)return false
 const code=a.textFieldValue(0).trim().toUpperCase(),name=a.textFieldValue(1).trim(),group=a.textFieldValue(2).trim()
 if(!/^C-[A-F0-9]{24}$/.test(code)||!/^[А-Яа-яЁёA-Za-z][А-Яа-яЁёA-Za-z .'-]{1,89}$/.test(name)||!/^(\d{1,2}\.\d{1,2}\.\d{1,3})?$/.test(group))return warning('Проверь данные','Вставь код целиком. В имени нужны минимум две буквы. Группа в формате 1.1.65 или пустая.')
 record={key:(UUID.string()+UUID.string()).replace(/-/g,'').toLowerCase(),until:0}
 vault.put(record)
 result=await requestAccess(record,{code,name,group})
 }
 const now=Date.now()
 if(result==='ok'){
 record.until=now+43200000;vault.put(record);return true
 }
 if(['network','busy','error'].includes(result)){
 const cached=vault.get()
 if(cached?.key===record.key&&cached.until>now&&cached.until<=now+43200000)return true
 return warning('Нет подтверждения доступа','Нет ответа от сервера доступа. Если включён VPN, попробуй другой сервер и открой Campus снова.')
 }
 record.until=0;vault.put(record)
 const messages={pending:['Заявка на проверке','После одобрения снова открой Campus.'],blocked:['Доступ ограничен','Обратись к администратору @SB2633zzz.'],paused:['Вход временно закрыт','Попробуй позже.'],closed:['Регистрация закрыта','Приём новых заявок приостановлен.'],invalid:['Код не принят','Проверь код. Возможно, его уже использовали.']}
 return warning(...(messages[result]||['Вход не подтверждён','Открой Campus снова.']))
}
async function verifyCampus(){
 try{return await gate()}catch(e){return warning('Ошибка проверки','Проверь доступ к связке ключей и интернет.')}
}

function fastRecord(){
 if(widgetMode)return null
 try{
  const r=vault.get(),left=r?.until-Date.now()
  if(typeof r?.key==='string'&&/^[a-f0-9]{64}$/.test(r.key)&&Number.isFinite(r.until)&&left>0&&left<=43200000)return r
 }catch(_){}
 return null
}
async function refreshAccess(record,onDeny){
 let status='network'
 try{status=await requestAccess(record)}catch(_){}
 let current
 try{current=vault.get()}catch(_){}
 if(!current||current.key!==record.key||!current.until)return onDeny('unknown')
 const now=Date.now()
 if(status==='ok'){
  current.until=now+43200000
  try{vault.put(current)}catch(_){}
  return
 }
 if(['network','busy','error'].includes(status)&&current.until>now&&current.until<=now+43200000)return
 current.until=0
 try{vault.put(current)}catch(_){}
 return onDeny(status)
}
async function clearCampus(){
 const key=Keychain.get(exitID), f=FileManager.local()
 if(Keychain.contains(accessID))Keychain.remove(accessID)
 for(const name of f.listContents(f.libraryDirectory()))if(name.startsWith('campus-manual-1-'))f.remove(f.joinPath(f.libraryDirectory(),name))
 if(f.listContents(f.libraryDirectory()).some(n=>n.startsWith('campus-manual-1-')))return false
 const status=await requestAccess({key},{action:'logout'})
 if(!['ok','unknown'].includes(status))return false
 Keychain.remove(exitID)
 return true
}
async function startCampus(){
if(Keychain.contains(exitID)){
 if(widgetMode)return warning('Выход из Campus')
 if(!await clearCampus())return warning('Доступ закрыт','Подключись к интернету и открой Campus снова для завершения выхода.')
}
const fast=fastRecord()
let renewal=null,opening=null,dismissed=false
if(!fast&&!widgetMode){
 try{
 const r=vault.get()
 if(r&&typeof r.key==='string'&&/^[a-f0-9]{64}$/.test(r.key)&&Number.isFinite(r.until)&&r.until>0&&r.until<=Date.now())renewal=r
 }catch(_){}
}
if(!fast&&!renewal&&!await verifyCampus())return
const fm=FileManager.local()
const path=n=>fm.joinPath(fm.libraryDirectory(),'campus-manual-1-'+n)
const file=path('student.json'),bak=path('backup.json'),qr=path('pass.png')
const valid=d=>d&&d.version===1&&d.profile&&d.dates&&Array.isArray(d.subjects)&&Array.isArray(d.lessons)
function read(p){try{let d=JSON.parse(fm.readString(p));if(valid(d))return d}catch(_){}return null}
let data=read(file)||read(bak)
if(config.runsInWidget){campusWidget(data);return}
if(!data&&(fm.fileExists(file)||fm.fileExists(bak))){
let a=new Alert();a.title='Не удалось прочитать данные';a.message='Копии оставлены без изменений.';a.addAction('Закрыть');await a.presentAlert();return}
if(!data)data={version:1,profile:{},subjects:[],lessons:[],dates:{},term:1,dark:Device.isUsingDarkAppearance(),color:0}
const web=new WebView()
if(renewal){
 const screen='<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><style>body{margin:0;padding:24vh 8vw;background:#142f29;color:white;font:17px/1.45 system-ui}b{color:#adebd4;letter-spacing:2px}h2{font-size:26px;margin:10px 0}p{color:#d9ebe4}i{display:block;width:34%;height:4px;background:#a5eacf;border-radius:4px;animation:pulse 1.5s infinite alternate}@keyframes pulse{to{opacity:.25}}</style><b>CAMPUS</b><h2 id="title">Проверяю доступ…</h2><i></i><p id="msg">Срок последнего подтверждения истёк. Подключаюсь к серверу.</p>'
 await web.loadHTML(screen)
 opening=web.present(true).then(()=>{dismissed=true})
 await bounded(opening,300,false)
 if(dismissed)return
 const show=(a,b)=>web.evaluateJavaScript('document.getElementById("title").textContent='+JSON.stringify(a)+';document.getElementById("msg").textContent='+JSON.stringify(b)+';true')
 for(let n=0;!dismissed;n++){
 const status=await Promise.race([requestAccess(renewal),opening])
 if(dismissed)return
 const latest=vault.get()
 if(!latest||latest.key!==renewal.key||!latest.until){
 await show('Доступ изменился','Закрой окно и запусти Campus заново.');await opening;return
 }
 if(status==='ok'){
 latest.until=Date.now()+43200000;vault.put(latest);break
 }
 if(!['network','busy','error'].includes(status)){
 latest.until=0;vault.put(latest)
 await show(({blocked:'Доступ ограничен',pending:'Заявка на проверке',paused:'Вход временно закрыт',unknown:'Нужен повторный вход'})[status]||'Доступ не подтверждён','Закрой окно. Если нужна помощь, напиши @SB2633zzz.');await opening;return
 }
 const seconds=Math.min(30,2**Math.min(5,n+1))
 await show(status==='network'?'Сервер не отвечает':'Сервер занят','Повтор через '+seconds+' с. Если включён VPN, попробуй другой сервер. Данные на iPhone сохранены.')
 await bounded(opening,seconds*1000,false)
 if(dismissed)return
 await show('Проверяю доступ…','Попытка '+(n+2))
 }
 if(dismissed)return
}
const invoke=(fn,arg)=>web.evaluateJavaScript('window.'+fn+'('+JSON.stringify(arg)+');true')
let saving=Promise.resolve()
async function persist(){
if(revoked)return
let ok=false
try{
const raw=await web.evaluateJavaScript('window.snapshot()')
if(revoked)return
if(!valid(JSON.parse(raw)))throw Error()
if(read(file))fm.writeString(bak,read(file).lk&&!JSON.parse(raw).lk?raw:fm.readString(file))
fm.writeString(file,raw)
ok=fm.readString(file)===raw
}catch(_){}
try{await invoke('saved',ok)}catch(_){}
}
let activeJob=null,closed=false,revoked=false
const cardJS="(function readStudent(){\n const done=(state,fields={})=>completion(JSON.stringify({state,fields}))\n const clean=x=>String(x||'').replace(/[\\u200B-\\u200F\\uFEFF]/g,'').replace(/\\s+/g,' ').trim()\n const labels={\n campusName:'Ф\\\\.?\\\\s*И\\\\.?\\\\s*О\\\\.?|Фамилия Имя Отчество|Студент(?:ка)?|Обучающийся|Здравствуйте|Добро пожаловать',\n nameStatus:'Институт|Факультет|Структурное подразделение',\n groupName:'(?:Номер |№ )?(?:учебная |учебной )?групп[аы]',\n yearName:'Курс(?: обучения)?',streamName:'(?:Учебный )?поток',\n majorName:'Специальность(?: обучения)?|Направление подготовки|Образовательная программа|Направление обучения|Код и наименование специальности',\n bookNumber:'(?:Номер |№ )?(?:зач[её]тн(?:ой книжки|ая книжка|ки|ка)|зач[её]тка|зач[её]тки)'\n }\n const entries=Object.entries(labels).map(([k,x])=>[k,new RegExp('^(?:'+x+')(?:\\\\s*[:№,—–-]\\\\s*|\\\\s+|$)(.*)$','i')])\n const full=s=>/^[А-ЯЁ][а-яё-]{1,39}(?: [А-ЯЁ][а-яё-]{1,39}){1,3}$/i.test(s)&&!/^(?:пироговский|личный|медицинский|учебный|российский|институт|факультет|кафедра|министерство|основная|высшее|лечебное|студенческий|расписание|электронная|номер|система|образовательная|первый|здра[вс])/i.test(s)\nfunction studyFields(lines,visible,clean){\n const kinds={groupName:/(?:(?:номер|№|код)\\s*)?(?:(?:учебн|академическ|студенческ)(?:ая|ой)\\s+)?(?:групп[аы]|гр\\.)/i,streamName:/(?:(?:номер|№|код)\\s*)?(?:учебн(?:ый|ого)\\s+)?(?:поток[а]?|пот\\.)/i}\n const found={},weight={}\n const trim=x=>clean(x).replace(/^[\\s:№#=,;«\"'–—‑-]+|[\\s:;,»\"')]+$/g,'').trim()\n const field=s=>Object.keys(kinds).find(k=>new RegExp('^'+kinds[k].source+'$','i').test(trim(s)))\n function add(k,raw,w){\n if(!k||!raw)return\n const v=trim(raw).replace(/\\s*\\.\\s*/g,'.').replace(/^\\(\\s*/,'')\n if(!v||field(v)||/^(?:курс|филиал|институт|имя|пол|дата|год|нет|фио|профиль|класс|форма|уровень)$/i.test(v))return\n if(k==='groupName'?!/^(?=.{1,26}$)(?=.*\\d)[а-яёa-z0-9._/–—-]+(?: [а-яёa-z0-9._/–—-]+)?$/i.test(v):!/^(?:[А-ЯЁA-Z]{1,3}|\\d{1,3}(?:[./-]\\d{1,3}){1,3}|\\d{1,3}(?:-?[а-яёa-z]{1,3})?|[а-яёa-z]{1,3}[-.]?\\d{1,3})$/i.test(v))return\n if(w>(weight[k]||0)){found[k]=v;weight[k]=w}\n }\n function parse(s){\n if(!s||s.length>200)return\n for(const [k,re] of Object.entries(kinds)){\n const m=s.match(new RegExp('(?:^|[\\\\s;,(/])'+re.source+'(?=[\\\\s:=№#–—-]|[0-9]|$)(.*)$','i'))\n if(m&&m[1])add(k,m[1].split(/[,;|()]|\\s+(?:поток|группа|курс|специальность|факультет|институт|учебный поток)(?=[\\s:=–—-]|$)/i)[0],6)\n const back=s.match(new RegExp('^(.{1,26}?)\\\\s+'+re.source+'$','i'))\n if(back)add(k,back[1],5)\n }\n }\n for(let i=0;i<lines.length;i++){\n const heads=[]\n while(i+heads.length<lines.length){\n const value=lines[i+heads.length]\n const k=field(value)||(/^(?:курс|институт|факультет|специальность|ф\\.?и\\.?о\\.?)$/i.test(trim(value))?'other':'')\n if(!k)break\n heads.push(k)\n }\n if(heads.includes('groupName')&&heads.includes('streamName')){\n for(const k of ['streamName','groupName'])add(k,lines[i+heads.length+heads.indexOf(k)],10)\n i+=heads.length-1\n }\n }\n for(const [i,s] of lines.entries()){\n parse(s)\n const k=field(s)\n if(k){add(k,lines[i+1],2);if(!lines[i+1]||field(lines[i+1]))add(k,lines[i-1],1)}\n \n }\n for(const el of visible){\n const s=clean(el.innerText)\n if(/групп|поток|гр\\.|пот\\./i.test(s))parse(s)\n const k=field(s)\n if(!k)continue\n add(k,el.nextElementSibling?.innerText,7)\n const pair=el.closest('dt,label,th,td')||el\n add(k,pair.nextElementSibling?.innerText,7)\n const input=pair.control||pair.parentElement?.querySelector('input[readonly],select')\n if(input)add(k,input.selectedOptions?.[0]?.text||input.value,6)\n const node=el.parentElement\n if(node&&node.children.length===2&&node.lastElementChild===el)add(k,node.firstElementChild.innerText,7)\n if(!el.nextElementSibling)add(k,el.previousElementSibling?.innerText,3)\n const parent=el.parentElement\n if(parent&&clean(parent.innerText)===s)add(k,parent.nextElementSibling?.innerText,5)\n const row=el.closest?.('tr')\n if(row&&el.tagName==='TH'){\n const rows=el.closest('table')?.querySelectorAll('tbody tr')\n if(rows?.length===1)add(k,rows[0].cells[el.cellIndex]?.innerText,8)\n }\n }\n return found\n}\n function studentCard(lines,result){\n const str=lines.join(' ').replace(/\\s+/g,' ')\n const marker=/карточка студента\\s*[:–—]?\\s*/i.exec(str)\n if(!marker)return\n const body=str.slice(marker.index+marker[0].length).split(/карточка студента/i)[0].slice(0,1300)\n const head=body.split(/уровень образования|специальность|институт\\s*\\/\\s*факультет|курс\\s*:/i)[0].trim()\n const hit=head.match(/(?:^|\\s)(?:группа\\s*[:№]?\\s*)?(\\d{1,2}\\s*\\.\\s*\\d{1,2}\\s*\\.\\s*\\d{1,3}[а-яёa-z]?)(?=\\s|$)/i)\n if(hit){\n result.groupName=hit[1].replace(/\\s/g,'')\n const name=head.slice(0,hit.index).trim().replace(/^(?:ФИО|Ф\\.И\\.О\\.)\\s*:?\\s*/i,'')\n if(/^[А-ЯЁA-Z][а-яёa-zА-ЯЁA-Z-]+(?: [А-ЯЁA-Z][а-яёa-zА-ЯЁA-Z-]+){1,4}$/.test(name))result.campusName=name\n }\n const labels=/(?:^|\\s)(уровень образования|специальность|профиль|институт\\s*\\/\\s*факультет|институт|факультет|курс|форма обучения|номер зач[её]тной книжки|поток|группа)\\s*:/gi\n const list=Array.from(body.matchAll(labels))\n for(let i=0;i<list.length;i++){\n const h=list[i],label=h[1].toLowerCase(),val=body.slice(h.index+h[0].length,list[i+1]?.index).trim()\n if(!val)continue\n if(label==='специальность'&&val.length<110)result.majorName=val\n if(/^(институт|факультет)/.test(label)&&val.length<110)result.nameStatus=val\n if(label==='курс'&&/^[1-9](?:\\s|$)/.test(val))result.yearName=val[0]\n if(label.startsWith('номер')&&/^\\d{4,20}(?:\\s|$)/.test(val))result.bookNumber=val.split(' ')[0]\n if(label==='поток'&&/^[а-яёa-z0-9]{1,3}(?:\\s|$)/i.test(val))result.streamName=val.split(' ')[0]\n }\n const group=/^1\\.1\\.(\\d{1,2})$/.exec(result.groupName||'')\n const now=Date.now()+10800000\n if(!result.streamName&&group&&/^1(?:$|[- ])/.test(result.yearName||'')&&/лечебное дело/i.test(result.majorName||'')&&now>=Date.UTC(2026,8,1)&&now<Date.UTC(2027,1,1)){\n const n=Number(group[1])\n if(n>=1&&n<=97)result.streamName=n<=26?'А':n<=52?'Б':n<=78?'В':'Г'\n }\n}\n let count=0, gathered={}\n function poll(){\n try{\n if(location.origin!=='https://lks.rsmu.ru'||document.querySelector('input[type=password]'))return done('login')\n const lines=(document.body?.innerText||'').split(/\\n|\\t|\\s*[|•·]\\s*/).map(clean).filter(Boolean)\n const result={}\n const visible=Array.from(document.querySelectorAll('dt,dd,td,th,label,span,p,strong,b,h1,h2,h3,h4,div,[itemprop=name]')).filter(e=>e.getClientRects().length)\n const pairs=lines.map((s,i)=>[s,lines[i+1]])\n for(const e of visible){\n const s=clean(e.innerText)\n if(!s||s.length>130)continue\n pairs.push([s,clean(e.nextElementSibling?.innerText)])\n if(!result.campusName&&full(s)&&e.matches('[itemprop=name],.profile-name,.user-name,.account-name,[class*=\"userName\"],[class*=\"profileName\"]'))result.campusName=s\n }\n for(const [s,next] of pairs){\n for(const [key,re] of entries){\n if(key==='groupName'||key==='streamName'||result[key])continue\n const m=s.match(re)\n if(!m)continue\n const val=clean(m[1]||next).replace(/^[№: ]+/,'').replace(/[!]$/,'')\n if(!val||val.length>110||/[<>@]/.test(val)||entries.some(([,rx])=>rx.test(val)))continue\n if(key==='campusName'&&!full(val))continue\n if(key==='bookNumber'&&!/^(?=.*\\d)[А-ЯЁA-Z0-9./-]{4,24}$/i.test(val))continue\n if(key==='groupName'&&(!/\\d/.test(val)||val.length>26))continue\n if(key==='majorName'&&!/[а-яё]{3}/i.test(val))continue\n if(key==='yearName'&&!/^[1-9](?:-й| курс| год)?$/i.test(val))continue\n if(key==='streamName'&&val.length>10)continue\n result[key]=key==='nameStatus'&&/^(институт|факультет)\\s+[а-яё]/i.test(s)?s:val\n }\n }\n for(const line of lines){\n const group=line.match(/^([\\d.а-яё-]{2,18})\\s+группа$/i),yr=line.match(/^([1-9])(?:-й)?\\s+курс$/i)\n if(!result.yearName&&yr)result.yearName=yr[1]+'-й'\n if(!result.groupName&&group&&/\\d/.test(group[1]))result.groupName=group[1]\n if(!result.nameStatus&&/^(институт|факультет) [а-яё -]{4,90}$/i.test(line))result.nameStatus=line\n }\n if(!result.campusName){\n const parts=['Фамилия','Имя','Отчество'].map(label=>{\n const i=lines.findIndex(t=>t===label||t.startsWith(label+':'))\n return i<0?'':clean(lines[i].slice(label.length).replace(/^:/,'')||lines[i+1])\n })\n const joined=parts.filter(Boolean).join(' ')\n if(parts[0]&&parts[1]&&full(joined))result.campusName=joined\n }\n if(!result.campusName){\n const candidates=lines.filter((s,i)=>full(s)&&s.split(' ').length===3&&lines.slice(Math.max(0,i-5),i+6).some(l=>/группа|курс|зач[её]тн|факультет|институт/i.test(l)))\n if(new Set(candidates).size===1)result.campusName=candidates[0]\n }\n Object.assign(result,studyFields(lines,visible,clean))\n const header=s=>({институт:'nameStatus',факультет:'nameStatus',поток:'streamName',группа:'groupName',курс:'yearName',специальность:'majorName','направление подготовки':'majorName','образовательная программа':'majorName'})[clean(s).toLowerCase().replace(/[:.]+$/,'')]\n for(let i=0;i<lines.length;i++){\n const heads=[]\n while(header(lines[i+heads.length]))heads.push(header(lines[i+heads.length]))\n if(heads.length>=3&&new Set(heads).size===heads.length){\n for(const [j,key] of heads.entries()){\n const value=lines[i+heads.length+j]||''\n if(key==='majorName'&&/[а-яё]{3}/i.test(value)&&!header(value)&&value.length<=110)result[key]=value\n if(key==='yearName'&&/^[1-9](?:-й| курс)?$/.test(value))result[key]=value\n if(key==='nameStatus'&&/^[а-яёa-z][а-яёa-z .()-]{1,100}$/i.test(value))result[key]=value\n }\n i+=heads.length-1\n }\n }\n studentCard(lines,result)\n if(result.bookNumber&&gathered.bookNumber&&result.bookNumber!==gathered.bookNumber)gathered={}\n Object.assign(gathered,result)\n if((count>=2&&gathered.bookNumber)||++count>=34||Object.keys(gathered).length===7||(count>=3&&gathered.bookNumber&&gathered.campusName&&gathered.groupName&&gathered.streamName&&gathered.yearName&&gathered.majorName))return done(Object.keys(gathered).length?'ok':'empty',gathered)\n setTimeout(poll,250)\n }catch{done('error')}\n }\n setTimeout(poll,300)\n})()"
const termJS="(function readTerm(term,catalog){\n const clean=s=>(s||'').replace(/\\s+/g,' ').trim(),vis=e=>e.getClientRects().length\n const all=()=>Array.from(document.querySelectorAll('button,a,span,div,label,li,h1,h2,h3,h4,h5,h6,b,strong,p,summary')).filter(vis)\n const rows=[],names=[],started=Date.now()\n let done=false,selected=false,step=0,tries=0\n let reply=completion\n function publish(record){\n rows.push(record)\n window.__campusResume=cb=>{reply=cb;delete window.__campusResume;later(next,35)}\n reply(JSON.stringify({reason:'progress',rows:[record],names}))\n }\n function end(reason){if(!done){done=true;reply(JSON.stringify({reason,rows,names,seen:Array.from(seen)}))}}\n function later(fn,ms){setTimeout(()=>{if(done)return\n try{if(!/^\\/edu\\/performance\\/?$/.test(location.pathname)||location.origin!=='https://lks.rsmu.ru'||document.querySelector('input[type=password]'))return end('login')\n if(Date.now()-started>65000)return end('timeout')\n fn()}catch(e){end('error')}},ms)}\n function headers(){\n const els=all(),out=new Map()\n for(const e of els){\n const t=clean(e.innerText)\n if(!/^(?:кафедра|каф\\.|центр|отделение)\\s/i.test(t))continue\n for(let b=e.parentElement;b&&b!==document.body;b=b.parentElement){\n const a=clean(b.innerText).split(/(?:кафедра|каф\\.|центр|отделение)\\s/i)[0].trim()\n if(!a)continue\n if(a.length>140||/семестр|рейтинг|[<>]/i.test(a))break\n const head=Array.from(b.querySelectorAll('*')).find(x=>vis(x)&&clean(x.innerText)===a)\n if(head&&!out.has(a))out.set(a,head)\n break\n }\n }\n return out\n }\n let lastNames='',stable=0\n const seen=new Set()\n function findTerm(){\n const norm=x=>clean(x).replace(/[\\u200B-\\u200F\\uFEFF\\u00AD]/g,'').toLowerCase()\n function number(t){\n const s=norm(t)\n const m=s.match(/^семестр\\s*№?\\s*(1[0-2]|[1-9])$/)||s.match(/^(1[0-2]|[1-9])(?:-?й)?\\s*семестр$/)\n return m?Number(m[1]):0\n }\n const targets=[]\n for(const e of document.querySelectorAll('body *')){\n if(!vis(e)||/^(SCRIPT|STYLE|OPTION|SELECT)$/.test(e.tagName))continue\n const n=number(e.innerText)||number(e.textContent)||number(e.getAttribute('aria-label'))||number(e.title)\n if(!n)continue\n seen.add(n)\n if(n!==term)continue\n let t=e.closest('button,a,label,[role=\"tab\"],[role=\"button\"],[aria-selected],li')||e\n if(t!==e&&number(t.innerText)!==n&&number(t.textContent)!==n)t=e\n if(typeof t.click==='function')targets.push(t)\n }\n for(const s of document.querySelectorAll('select')){\n if(!vis(s))continue\n const option=Array.from(s.options).find(o=>number(o.text)===term)\n if(option)return {choose(){s.selectedIndex=option.index;s.dispatchEvent(new Event('change',{bubbles:true}))}}\n }\n if(!targets.length)return\n const target=targets.sort((a,b)=>a.childElementCount-b.childElementCount)[0]\n return {choose(){\n target.scrollIntoView?.({block:'nearest',inline:'center'})\n if(target.getAttribute('aria-selected')!=='true'&&target.getAttribute('aria-pressed')!=='true'&&!target.querySelector('input:checked'))target.click()\n }}\n}\n function start(){\n if(!selected){\n const tab=findTerm()\n if(tab){selected=true;tries=0;tab.choose();return later(start,420)}\n }else{\n const list=headers()\n const keys=JSON.stringify([...list.keys()]);stable=keys===lastNames?stable+1:0;lastNames=keys\n if(list.size&&stable>=2){names.push(...list.keys());return next()}\n }\n if(++tries>=(selected?23:40))return end(selected?'empty':'tab')\n later(start,240)\n }\nfunction lessons(box){\n const out=[]\n for(const table of box.querySelectorAll('table')){\n const readCell=c=>clean(c.innerText||c.textContent||c.querySelector('[aria-label],[title]')?.getAttribute('aria-label')||c.querySelector('[title]')?.title)\n const heads=Array.from(table.querySelectorAll('thead tr:last-child th,thead tr:last-child td')).map(readCell)\n if(!heads.length)heads.push(...Array.from(table.querySelectorAll('tr:first-child th')).map(readCell))\n if(!heads.length&&table.rows?.length)heads.push(...Array.from(table.rows[0].cells).map(readCell))\n const idx=re=>heads.findIndex(t=>re.test(t))\n const gi=idx(/^(?:итоговая |текущая |выставленная )?(оценка|отметка|результат)(?:[\\s(/]|$)/i)\n const pi=idx(/^(?:количество |рейтинг.*? |набранные )?балл|^баллы за занятие/i)\n const labels=['неудовлетворительно','удовлетворительно','хорошо','отлично']\n const pending={}\n for(const tr of table.querySelectorAll('tr')){\n const cells=[],values=Array.from(tr.cells||tr.querySelectorAll('td,th'))\n if(!values.length)continue\n for(const [col,span] of Object.entries(pending)){\n cells[+col]=span.text\n if(--span.left===0)delete pending[col]\n }\n let col=0\n for(const cell of values){\n while(cells[col]!==undefined)col++\n cells[col]=readCell(cell)\n if(cell.rowSpan>1)pending[col]={text:cells[col],left:cell.rowSpan-1}\n col+=cell.colSpan||1\n }\n const cell=re=>cells[idx(re)]||''\n const when=cell(/дата/i)||cells[0]||''\n const d=when.match(/(\\d{1,2})[./-](\\d{1,2})[./-](20\\d\\d)/)\n if(!d)continue\n const date=d[1].padStart(2,'0')+'.'+d[2].padStart(2,'0')+'.'+d[3]\n const time=(when+' '+cell(/^время/i)).match(/\\b\\d\\d?:\\d\\d\\b/)?.[0]?.padStart(5,'0')||''\n const title=cell(/^(занятие|тема|наименование занятия|название занятия)/i)||cells[1]||''\n const type=cell(/^(вид|тип|форма) занятия/i)||cells[2]||''\n const control=cell(/(?:вид|форма|тип|метод) контроля|оценочное средство/i)\n const person=cell(/преподаватель|педагог/i)\n const val=(cells[gi]||'').toLowerCase().replace(/^оценка\\s*[:–-]?\\s*/,'').replace(/\\s*\\(\\d+\\s*балл[а-я]*\\)$/,'')\n const word=labels.findIndex(l=>new RegExp('^(?:[2-5]\\\\s*[-–—(]?\\\\s*)?'+l+'(?:$|[\\\\s()])','i').test(val))\n const fallback=cells.slice(2).map(x=>clean(x).toLowerCase().replace(/^оценка\\s*[:–-]?\\s*/,'').replace(/^(?:[2-5]\\s*[-–—(]?\\s*)/,'').replace(/[\\s()\\d.,]+$/,'')).find(x=>labels.includes(x))\n const grade=word>=0?word+2:/^[2-5]$/.test(val)?Number(val):fallback?labels.indexOf(fallback.toLowerCase())+2:null\n const points=pi>=0&&/^\\d+(?:[.,]\\d+)?$/.test(cells[pi])?Number(cells[pi].replace(',','.')):null\n const kind=/лекци/i.test(type)?-1:/колл?оквиум|рубежн|модульн/i.test(type+' '+control)||/колл?оквиум|(?:модульн|рубежн).{0,30}контроль/i.test(title)?1:0\n const blank=!grade&&gi>=0&&cells[gi]!==undefined&&/^(?:[-–—]?|нет оценки|не выставлена|не оценено)$/.test(val)&&!points\n const assessment=!!grade||!!control&&!/^[-—–]$/.test(control)||kind===1\n out.push([date,grade,time,/^[а-яёА-ЯЁ .-]{5,95}$/.test(person)?person:'',kind,blank,assessment,title.slice(0,400),type.slice(0,100),control.slice(0,100),points,false,false,!!(!grade&&gi>=0&&val&&!blank&&!/^(?:н\\/а|не выставлено|нет|не оценено|нет данных|ожидается|не выставлена оценка|0|[.·–—-]+)$/i.test(val))])\n }\n }\n return out\n}\nfunction scale(root){\n const grades=[],limits=[]\n for(const tr of root.querySelectorAll('tr')){\n const cells=Array.from(tr.querySelectorAll('td,th')).map(e=>clean(e.innerText||e.textContent).toLowerCase().replace(/^(\\d+)\\s*балл[а-я]*$/,'$1'))\n const label=(cells[0]||'').replace(/^[2-5]\\s*[-–—.]?\\s*/,'').replace(/[^а-яё]/g,'')\n const i=['неудовлетворительно','удовлетворительно','хорошо','отлично'].indexOf(label)\n if(i>=0&&cells.length>=3&&cells.slice(1,3).every(x=>/^\\d+$/.test(x)))grades[i]=cells.slice(1,3).map(Number)\n if((cells[0]||'').replace(/^семестр\\s*/,'')===String(term)&&cells.length>=4&&cells.slice(1,4).every(x=>/^\\d+$/.test(x)))limits.push(cells.slice(1,4).map(Number))\n }\n if([1,2,3].every(i=>grades[i])&&grades[3].some(x=>x>0)){\n grades[0]=grades[0]||[0,0]\n return {grades,limits:limits.length&&limits.every(v=>v.join()===limits[0].join())?limits[0]:null}\n }\n}\nfunction pages(record,box){\n let page=0\n function advance(){\n const b=Array.from(box.querySelectorAll('button,a,[role=button]')).find(e=>vis(e)&&!e.disabled&&e.getAttribute('aria-disabled')!=='true'&&!e.matches('.disabled,.p-disabled')&&(/^(?:следующая страница|next page|следующая|next)$/i.test(clean(e.getAttribute('aria-label')||e.title||e.innerText))||e.matches('.p-paginator-next,.v-pagination__next button')))\n if(!b||++page>15)return collect(record,box)\n const prev=JSON.stringify(lessons(box))\n b.click()\n let tries=0\n function poll(){\n const more=lessons(box)\n if(!more.length||JSON.stringify(more)===prev||box.querySelector('[aria-busy=true]')){\n if(++tries<10)return later(poll,260)\n record.incomplete=true;return collect(record,box)\n }\n const seen=new Set(record.lessons.map(l=>JSON.stringify(l)))\n const extra=more.filter(l=>!seen.has(JSON.stringify(l)))\n if(!extra.length)return collect(record,box)\n record.lessons.push(...extra);later(advance,220)\n }\n later(poll,500)\n }\n advance()\n}\nfunction collect(record,box){\n const direct=scale(box)\n if(direct){record.scale=direct;if(direct.limits)return publish(record)}\n const btn=Array.from(box.querySelectorAll('button,a,[role=button],.btn')).find(e=>vis(e)&&/^(справка|расч[её]т рейтинга|как рассчитывается рейтинг)[ ?ⓘ]*$/i.test(clean(e.innerText||e.title||e.getAttribute('aria-label')||'')))\n if(!btn){return publish(record)}\n let tries=0\n btn.click()\n function inspect(){\n let modal=Array.from(document.querySelectorAll('[role=dialog],.modal,.p-dialog,.v-dialog,.el-dialog,dialog,.ant-modal,.q-dialog,.modal-content')).find(e=>vis(e)&&/рейтинговых баллов|расч[её]т рейтинга/i.test(e.innerText))\n if(!modal){\n const possible=Array.from(document.querySelectorAll('table')).filter(vis).find(t=>/текущий\\s+контроль/i.test(t.innerText)&&/рубежный\\s+контроль/i.test(t.innerText))\n for(let a=possible?.parentElement;a&&a!==document.body&&!a.contains(box);a=a.parentElement){\n if(scale(a)?.limits&&a.querySelector('button,.close,[aria-label]')){modal=a;break}\n }\n }\n if(modal){\n const info=scale(modal)\n if(!info?.limits&&++tries<6)return later(inspect,200)\n if(info)record.scale=info\n const close=modal.querySelector('[aria-label*=\"Close\" i],[aria-label*=\"закрыть\" i],.btn-close,.close,.p-dialog-header-close,.ant-modal-close,.el-dialog__headerbtn,[data-bs-dismiss=\"modal\"]')||Array.from(modal.querySelectorAll('button')).find(b=>/^(×|✕|закрыть|ok)$/i.test(clean(b.innerText)))\n if(close)close.click()\n }else if(++tries<4)return later(inspect,170)\n publish(record)\n }\n later(inspect,165)\n}\nfunction ratingOf(t,label){\n const m=t.match(new RegExp(label+'\\\\s*[:–—]?\\\\s*(\\\\d+(?:[.,]\\\\d+)?)\\\\s*(?:/|из)\\\\s*(\\\\d+(?:[.,]\\\\d+)?)(?:\\\\s*балл[а-яё]*)?(?:\\\\s*[:·(]?\\\\s*(\\\\d+(?:[.,]\\\\d+)?)\\\\s*%)?','i'))\n if(!m)return null\n const [score,max,raw]=m.slice(1).map(x=>x===undefined?null:Number(x.replace(',','.')))\n if(!max)return null\n return {score,max,pct:raw??score*100/max,computed:raw===null}\n}\nfunction next(){\n if(step>=names.length){\n const extra=[...headers().keys()].filter(x=>!names.includes(x))\n if(!extra.length)return end('done')\n names.push(...extra)\n }\n const name=names[step++],el=headers().get(name)\n if(!el)return later(next,50)\n let attempts=0,last='',same=0\n function check(){\n const heads=headers(),current=heads.get(name)\n let found=null,box=null\n for(let b=current&&current.parentElement;b&&b!==document.body;b=b.parentElement){\n if([...heads].some(([n,e])=>n!==name&&b.contains(e)))break\n const t=clean(b.innerText)\n const rating=ratingOf(t,'Семестр\\\\s*'+term+'(?!\\\\d)')\n if(!rating&&!b.querySelector('table'))continue\n if(!rating&&/Семестр\\s*\\d/i.test(t)&&!new RegExp('Семестр\\\\s*'+term+'(?!\\\\d)','i').test(t))continue\n const overall=ratingOf(t,'Общий\\\\s+рейтинг')\n const details=lessons(b)\n if(!rating&&!details.length)continue\n if(found&&found.lessons.length>details.length)continue\n box=b\n found={name,...rating,overall,total:overall?'Общий рейтинг · '+overall.score+' / '+overall.max+' · '+overall.pct.toFixed(2).replace('.',',')+'%':'',lessons:details}\n if(details.length&&rating&&/справка|расч[её]т рейтинга/i.test(t))break\n }\n if(found){\n const sig=JSON.stringify(found.lessons)\n same=sig===last?same+1:0;last=sig\n if((same>=2&&found.lessons.length&&(found.lessons.some(l=>l[1])||!found.score)||attempts>=13)&&!box.querySelector('[aria-busy=true]'))return pages(found,box)\n }\n if(++attempts<14)return later(check,155)\n later(next,60)\n }\n if(!el.closest('[aria-expanded=\"true\"]'))el.click()\n later(check,180)\n}\n later(start,0)\n})("
const scheduleCode="(function readTeachers(target,wanted){\nconst DAY=86400000, days='понедельник вторник среда четверг пятница суббота воскресенье'.split(' '), short='пн вт ср чт пт сб вс'.split(' '),months='янв фев мар апр ма июн июл авг сен окт ноя дек'.split(' ')\nconst rows=[],miss=[],seen=new Set(),until=Date.now()+85000\nlet done=false,base=0,waiting=0,tries=0,i=0\nfunction finish(reason){if(done)return;done=true;completion(JSON.stringify({weeks:base===target?[target]:[],rows,reason,miss}))}\nconst plain=x=>String(x||'').replace(/[\\u00a0\\u202f\\t]/g,' ').replace(/[\\u200b\\u00ad]/g,'').trim()\nconst norm=x=>plain(x).replace(/\\s+/g,' ').toLowerCase()\nconst body=()=>plain(document.body?.innerText)\nconst elements=()=>Array.from(document.querySelectorAll('button,a,[role=button],div,span,strong,p,h2,h3,h4,b,label,summary,li,td')).filter(x=>x.getClientRects().length)\nfunction later(fn,ms){setTimeout(()=>{if(done)return\ntry{\nif(location.origin!=='https://lks.rsmu.ru'||!/^\\/edu\\/schedule(?:\\/|$)/.test(location.pathname))return finish('login')\nif(Date.now()>until)return finish('timeout')\nfn()\n}catch(e){finish('format')}},ms)}\nfunction stamps(text){\nconst re=new RegExp('(?:^|[^а-яё])('+days.concat(short).join('|')+')\\\\.?[ ,\\\\s]*(?:(?:сегодня|завтра|вчера)[ ,\\\\s]*)?(\\\\d{1,2})[ .\\\\s/]+([а-яё]{3,9}|\\\\d{1,2})(?!\\\\d)','gi')\nreturn Array.from(text.matchAll(re)).map(m=>{let day=m[1].toLowerCase(),k=days.includes(day)?days.indexOf(day):short.indexOf(day)\nreturn {k,index:m.index,num:+m[2],month:!isNaN(+m[3])?+m[3]-1:months.indexOf(m[3].slice(0,3).toLowerCase())}})}\nfunction matches(m,b){let d=new Date(b+m.k*DAY);return d.getUTCDate()===m.num&&d.getUTCMonth()===m.month}\nfunction week(t){\nlet m=norm(t).match(/(\\d{1,2})[ .\\/]+([а-яё]{3,9}|\\d{1,2})\\.?\\s*\\.?\\s*(20\\d\\d)(?:\\s*г\\.?)?\\s*[-–—−‑]\\s*\\d{1,2}[ ./]/)\nif(m){let month=isNaN(+m[2])?months.indexOf(m[2].slice(0,3)):+m[2]-1\nlet b=Date.UTC(+m[3],month,+m[1]);if(month>=0&&new Date(b).getUTCDay()===1)return b}\nlet marks=stamps(t)\nif(new Set(marks.filter(x=>matches(x,target)).map(x=>x.k)).size>=2&&(!/20\\d\\d/.test(t)||t.includes(String(new Date(target).getUTCFullYear()))||t.includes(String(new Date(target+6*DAY).getUTCFullYear()))))return target\nreturn 0}\nfunction start(){\nlet t=body(),b=week(t)\nif(!b||waiting&&waiting!==b||!stamps(t).some(m=>matches(m,b))){\n if(++tries<34)return later(start,350)\n return finish(waiting?'navigation':'week')}\nif(b===target){base=b;return later(next,300)}\nconst step=b<target?1:-1,title=step>0?'следующая неделя':'предыдущая неделя'\nlet el=elements().find(x=>[x.innerText,x.getAttribute('aria-label')].some(z=>norm(z)===title))\nif(!el||el.disabled||seen.has(b)||Math.abs(b-target)>55*7*DAY)return finish('navigation')\nseen.add(b);waiting=b+step*7*DAY;tries=0;el.click();later(start,500)}\nfunction section(k){\nconst t=body(),marks=stamps(t),j=marks.findIndex(x=>x.k===k&&matches(x,target))\nif(j<0)return ''\nreturn t.slice(marks[j].index,marks[j+1]?.index)}\nfunction label(k){\nreturn elements().filter(x=>{let s=norm(x.innerText)\nreturn s===days[k]||s===short[k]||s.length<110&&stamps(s).some(m=>m.k===k&&matches(m,target))}).sort((x,y)=>x.innerText.length-y.innerText.length)[0]}\nfunction parse(t,date){\nconst pair=/([012]?\\d[:.][0-5]\\d)(?:\\s*[-–—−‑]\\s*|\\s+)([012]?\\d[:.][0-5]\\d)(?!\\d)/g\nconst list=[...t.matchAll(pair)],result=[]\nconst fmt=x=>x.replace('.',':').padStart(5,'0')\nfor(let j=0;j<list.length;j++){\n const m=list[j],a=fmt(m[1]),b=fmt(m[2]);if(a>=b)continue\n let chunk=t.slice(m.index+m[0].length,list[j+1]?.index).trim()\n if(!chunk)continue\n let lines=chunk.split(/\\n+/).map(plain).filter(Boolean)\n let title=lines.join('\\n').replace(/^(?:колл?оквиум|рубежный контроль|модульный контроль|консультация|лекция|лабораторно[-–‑\\s]+практическое занятие|практическое занятие|семинар|занятие|экзамен|зач[её]т|практика|лабораторная работа|лабораторное занятие|практическая работа)(?:[\\s:·,–—-]+|$)/i,'').trim()\n const name=plain(title.split('\\n')[0]).replace(/\\s+/g,' ')\n if(!name||name.length>145||/аудитори|кабинет|этаж|^\\d|[<>]/i.test(name))continue\n let parts=title.split(/\\n+/).slice(1).map(x=>plain(x).replace(/^(?:преподаватель|лектор|доцент|профессор)\\s*[:–-]?\\s*/i,'')).filter(Boolean)\n let person=''\n for(let z=parts.length-1;z>=0&&!person;z--)for(let n=1;n<=3&&z+n<=parts.length;n++){\n let candidate=parts.slice(z,z+n).join(' ').replace(/\\s+/g,' ').replace(/[‑–]/g,'-')\n if(/^[А-ЯЁ][а-яё]+(?:-[А-ЯЁа-яё]+)* (?:[А-ЯЁ][а-яё-]+ [А-ЯЁ][а-яё-]+(?: (?:оглы|кызы))?|[А-ЯЁ]\\.\\s*[А-ЯЁ]\\.)$/.test(candidate)){person=candidate;break}\n }\n result.push({date,a,b,name,person})\n}\nreturn result}\nfunction next(){\nif(i>=7)return finish('done')\nlet k=i++,date=base+k*DAY\nif(!wanted.includes(k))return later(next,0)\nlet count=0,clicked=false,stable=''\nfunction scan(){\nlet t=section(k),items=parse(t,date),got=items.filter(x=>x.person)\nif(got.length&&stable===t){rows.push(...got);return later(next,60)}\nstable=t\nif(!items.length&&!clicked&&t&&count>=1){\nlet e=label(k);if(e&&e.closest('[aria-expanded]')?.getAttribute('aria-expanded')!=='true'){clicked=true;e.click()}}\nif(++count<12)return later(scan,300)\nif(got.length)rows.push(...got);else miss.push(k)\nlater(next,40)}\nscan()}\nlater(start,0)\n})("

const bookCheck=String.raw`(function(){
 let attempts=0,previous=''
 function scan(){
  try{
   if(location.origin!=='https://lks.rsmu.ru'||document.querySelector('input[type=password]'))return completion('login')
   const text=(document.body?.innerText||'').replace(/[\u200B-\u200F\uFEFF]/g,'').replace(/\s+/g,' ')
   const values=Array.from(text.matchAll(/(?:номер|№)\s*зач[её]тной\s+книжки\s*[:№\-–—]*\s*([А-ЯЁA-Z0-9.\/-]{4,24})(?=\s|$)/gi),m=>m[1]).filter(x=>/\d/.test(x))
   if(new Set(values).size>1)return completion('ambiguous')
   if(values[0]&&values[0]===previous)return completion('book:'+previous)
   previous=values[0]||''
   if(++attempts>=28)return completion('empty')
   setTimeout(scan,300)
  }catch(e){completion('empty')}
 }
 scan()
})();void 0`
async function importAll(token,term,target){
 if(activeJob||closed||revoked)return
 const j={token};activeJob=j
 const live=()=>activeJob===j&&!closed&&!revoked
 const event=async obj=>live()?await web.evaluateJavaScript('window.syncEvent('+JSON.stringify({token,...obj})+')'):'stop'
 const info=message=>event({message})
 const pause=ms=>web.evaluateJavaScript('setTimeout(()=>completion(true),'+ms+');void 0',true)
 const edu='https://lks.rsmu.ru/edu'
 let owner='',grades=false,teachers=false,skip='',delay=3,loginShown=false
 let batch=null,staff=null
 async function identify(){
 const v=new WebView()
 const loaded=await bounded(v.loadURL(edu).then(()=>true).catch(()=>false),15000,false)
 if(!live())return ''
 if(!loaded){
 await event({stop:'ЛК не загрузился за 15 секунд. Открой «Личный кабинет РНИМУ», войди и повтори обновление.'})
 if(live())activeJob=null
 return ''
 }
 const check=await bounded(v.evaluateJavaScript(bookCheck,true).catch(()=> 'empty'),15000,'empty')
 if(!live())return ''
 if(check==='ambiguous'){await event({stop:'В ЛК несколько зачётных книжек. Выбери свой профиль.'});if(live())activeJob=null;return ''}
 if(check==='login'||check==='empty'){
 if(!loginShown&&live()){
 loginShown=true
 await info('Войди на сайте РНИМУ и закрой окно ЛК крестиком')
 if(live())await v.present(true)
 }
 return ''
 }
 if(check?.startsWith('book:'))return check.slice(5)
 const card=JSON.parse(await v.evaluateJavaScript(cardJS,true))
 const b=String(card.fields?.bookNumber||'').trim()
 return card.state==='ok'&&b.length>=4&&b.length<=40?b:''
 }
 async function checked(){
 const b=await identify()
 if(!live()||!b)return false
 loginShown=false
 if(owner&&b!==owner){await event({stop:'В ЛК другая зачётная книжка. Проверь аккаунт.'});if(live())activeJob=null;return false}
 owner=b;return true
 }
 async function readGrades(){
 const view=new WebView(),records=[]
 await info('Читаю оценки · семестр '+term)
 if(!live())return
 await view.loadURL(edu+'/performance')
 if(!live())return
 let a=JSON.parse(await view.evaluateJavaScript(termJS+term+',[])',true))
 while(live()&&a.reason==='progress'&&records.length<150){
 const r=a.rows[0]
 if(!r?.name||!Array.isArray(r.lessons))break
 records.push(r)
 await info('Оценки · '+records.length+' из '+a.names.length)
 if(!live())return
 a=JSON.parse(await view.evaluateJavaScript("if(typeof window.__campusResume==='function'){window.__campusResume(completion)}else{completion(JSON.stringify({reason:'timeout'}))};void 0",true))
 }
 if(records.length)batch={records,names:a.names||[],full:a.reason==='done'}
 }
 async function readPeople(wanted){
 const view=new WebView()
 await info('Читаю ФИО преподавателей за неделю')
 if(!live())return
 await view.loadURL(edu+'/schedule')
 if(!live())return
 const part=JSON.parse(await view.evaluateJavaScript(scheduleCode+target+','+JSON.stringify(wanted)+')',true))
 if(part.weeks?.includes(target)&&part.rows?.length)staff={people:part.rows}
 }
 try{
 const prev=JSON.parse(await web.evaluateJavaScript('window.snapshot()'))
 if(!live())return
 const group=prev.profile.group,book=String(prev.profile.book||'').trim()
 owner=prev.lk?.owner||book
 if(book&&owner!==book)return await event({stop:'Проверь номер зачётной книжки в профиле.'})
 const wanted=[...new Set(prev.lessons.filter(l=>l.term===term&&(!l.importGroup||l.importGroup===group)&&!l.teacher).map(l=>(Date.parse(l.date)-target)/86400000).filter(n=>Number.isInteger(n)&&n>=0&&n<7))]
 if(!group||!wanted.length){teachers=true;skip=!group?'для ФИО укажи группу':'нет пар для обновления на неделе'}
 while(live()){
 try{
 if(grades&&teachers){
 if(await event({finish:true,skip})!=='wait')return
 await pause(300);continue
 }
 if(await info('Сверяю аккаунт РНИМУ…')==='stop')return
 if(!live())return
 if(await checked()&&live()){
 if(!grades&&!batch)try{await readGrades()}catch(_){}
 if(!teachers&&!staff&&live())try{await readPeople(wanted)}catch(_){}
 if(live()&&(batch||staff)){
 await info('Сверяю аккаунт перед сохранением…')
 if(live()&&await checked()&&live()){
 if(batch){
 const r=await event({owner,...batch})
 if(r==='stop')return
 grades=r==='done';batch=null
 }
 if(staff&&live()){
 const r=await event({owner,...staff})
 if(r==='stop')return
 teachers=r==='done';staff=null
 }
 if(grades&&teachers)continue
 }
 }
 }
 }catch(_){}
 if(!live())return
 if(loginShown){await event({stop:'Войди в личный кабинет РНИМУ и снова нажми «Обновить».'});return}
 const label=loginShown?'Нужен вход в ЛК':(batch||staff)?'Сверка аккаунта':grades?'Жду ФИО преподавателей':teachers?'Жду оценки':'Жду данные ЛК'
 if(await info(label+' · повтор через '+delay+' с')==='stop')return
 if(live())await pause(delay*1000)
 delay=Math.min(60,delay*2)
 }
 }catch(_){try{await event({stop:'Открой Campus заново для подключения к ЛК.'})}catch(_){}}
 finally{if(activeJob===j)activeJob=null}
}










































































































































async function handle(cmd){
try{

if(cmd==='photo'){
let img
try{img=await Photos.fromLibrary()}catch(_){await invoke('report','Выбор отменён или нет доступа к Фото');return}
if(!img||revoked||closed)return
fm.write(qr,Data.fromPNG(img))
await invoke('photoDone',fm.fileExists(qr))
}
if(cmd==='delqr'){if(fm.fileExists(qr))fm.remove(qr);await invoke('photoDone',false)}
if(cmd==='qr')await invoke('showQR',fm.fileExists(qr)?'data:image/png;base64,'+fm.read(qr).toBase64String():'')
}catch(_){try{await invoke('report','Не удалось открыть изображение. Проверь доступ к Фото.')}catch(_){}}
}
const shell="<!doctype html><html lang=\"ru\"><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1,viewport-fit=cover\"><meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:\"><style>[class^='campus-ny-bran']{position:relative;overflow:visible}[class^='campus-ny-bran']::before,[class^='campus-ny-bran']::after{content:'';position:absolute;display:block;width:3px;height:3px;border-radius:50%;pointer-events:none;z-index:5;opacity:0;background:#f1c766;transform-origin:center;animation-name:campus-ny-firework-v1;animation-timing-function:cubic-bezier(.15,.55,.35,1);animation-fill-mode:both}[class^='campus-ny-bran']::before{left:29%;top:-19px;animation-duration:1.75s;animation-delay:.35s;box-shadow:0 -17px #e9b64d,9px -15px #e6bc62,15px -9px #5fad88,18px 0 #d9a746,15px 9px #6aa9cc,9px 15px #dfaf53,0 18px #76bfa1,-9px 15px #deac48,-15px 9px #6aa9cc,-18px 0 #d9a746,-15px -9px #5fad88,-9px -15px #e7bb55,0 -10px #ffe4a0,10px 0 #e9c574,-10px 0 #e9c574,0 10px #ffe4a0}[class^='campus-ny-bran']::after{left:77%;top:-23px;width:2.5px;height:2.5px;background:#9bdac1;animation-duration:1.65s;animation-delay:1.05s;box-shadow:0 -14px #78c5a4,10px -10px #e6b74e,14px 0 #72c4ab,10px 10px #e6b74e,0 14px #78c5a4,-10px 10px #dcb653,-14px 0 #72c4ab,-10px -10px #e6b74e,5px 0 #ffe2a1,-5px 0 #ffe2a1,0 -6px #b5e7d6,0 6px #b5e7d6}@keyframes campus-ny-firework-v1{0%{opacity:0;transform:translate(-50%,10px) scale(.04)}15%{opacity:1;transform:translate(-50%,-50%) scale(.12)}35%{opacity:1;transform:translate(-50%,-50%) scale(.82)}65%{opacity:.9;transform:translate(-50%,-50%) scale(1.13)}100%{opacity:0;transform:translate(-50%,-35%) scale(1.48)}}.campus-ny-tree{animation:campus-ny-twinkle 2.8s .15s ease-in-out 1}@keyframes campus-ny-twinkle{0%,30%,100%{filter:drop-shadow(0 1px 1px #16362630)}45%,70%{filter:brightness(1.3) drop-shadow(0 0 3px #f4cb7180)}}@media(prefers-reduced-motion:reduce){[class^='campus-ny-bran']::before,[class^='campus-ny-bran']::after,.campus-ny-tree{animation:none}[class^='campus-ny-bran']::before,[class^='campus-ny-bran']::after{opacity:0}}\n*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}body{--bg:#f3f6f4;--card:white;--ink:#172521;--dim:#586b65;--p:#245c4e;--accent:var(--p);--red:#bb283d;background:var(--bg);color:var(--ink);font:16px/1.35 -apple-system,system-ui;margin:0;padding:calc(68px + env(safe-area-inset-top)) 16px calc(124px + env(safe-area-inset-bottom));overflow-wrap:anywhere}\nbody.dark{--bg:#17201d;--card:#25322d;--ink:#f7faf9;--dim:#c1ceca;--accent:#a9e3ce;--red:#ff9eab;color-scheme:dark}\nmain,header{max-width:620px;margin:auto}header,.row{display:flex;align-items:center;justify-content:space-between;gap:9px}header{font-weight:800;letter-spacing:1px;color:var(--accent)}header small{letter-spacing:0;font-weight:500}h1{font-size:32px;line-height:1.1;letter-spacing:-1px;margin:18px 0}h2{font-size:19px;margin:21px 0 10px}p{margin:8px 0}small,label{display:block;color:var(--dim);font-size:14px}section,.tile{background:var(--card);border-radius:23px;margin:10px 0;padding:17px;box-shadow:0 3px 14px #112c2305}button,input,select{font:inherit;border:0;border-radius:14px;min-height:44px;background:var(--bg);color:var(--ink);padding:10px;width:100%;min-width:0}button{font-weight:650;cursor:pointer;touch-action:manipulation}button:active{opacity:.72}button:disabled{opacity:.52}button.tile{text-align:left;display:flex;align-items:center;justify-content:space-between;gap:8px}button.primary,.on,.hero{background:var(--p);color:white}.hero small{color:#ffffffe0}.hero strong{display:block;font-size:30px;margin:8px 0}.warn{color:var(--red)}.hero .warn{color:#ffc1be}.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.grid button{margin:0}.row>*{min-width:0}.row button{flex:1}label{margin:10px 0}label input,label select{display:block;margin-top:5px;font-size:16px}input[type=date],input[type=time]{appearance:none}form button,section>button{margin-top:9px}.track{background:#ffffff42;height:8px;border-radius:10px;overflow:hidden;margin:13px 0}.track i{display:block;height:100%;background:#c1ebda}.mark{font-size:20px;font-weight:750;color:var(--accent);white-space:nowrap}body:after{content:\"\";position:fixed;inset:auto 0 0;height:calc(106px + env(safe-area-inset-bottom));background:linear-gradient(transparent,var(--bg));pointer-events:none;z-index:4;opacity:.62}\n#nav{\n --tint:rgba(252,253,253,.47);--glass-edge:rgba(255,255,255,.92);--active:rgba(38,49,55,.095);--shine:.78;--spot:12.5%;\n position:fixed;bottom:calc(10px + env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);width:min(92%,484px);\n display:flex;align-items:center;padding:5px;border:1px solid rgba(255,255,255,.63);border-radius:48px;\n background:var(--card);box-shadow:0 6px 21px #0f211c22,0 1px 5px #0b182011,inset 0 1px 1px var(--glass-edge),inset 0 -1px 2px #142c3026;\n z-index:5;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}\n.dark #nav{--tint:rgba(32,34,37,.55);--glass-edge:rgba(255,255,255,.26);--active:rgba(255,255,255,.135);--shine:.46;border-color:#eeeeff30;box-shadow:0 6px 22px #0005,0 1px 4px #0004,inset 0 1px 1px #fff3,inset 0 -1px 1px #fff2}\n@supports ((-webkit-backdrop-filter:blur(1px)) or (backdrop-filter:blur(1px))){\n #nav{background:linear-gradient(176deg,#ffffff14,transparent 45%,#ffffff08),var(--tint);-webkit-backdrop-filter:saturate(170%) blur(7px);backdrop-filter:saturate(170%) blur(7px)}\n}\n#nav:before,#nav:after,#pill:after{content:\"\";position:absolute;inset:-1px;pointer-events:none;border-radius:inherit}\n#nav:before{background:linear-gradient(125deg,#fff9,transparent 15%,transparent 84%,#fff5),radial-gradient(ellipse 29% 56% at var(--spot) 0%,#fff7,transparent);opacity:var(--shine)}\n#nav:after,#pill:after{padding:1.4px;background:linear-gradient(155deg,#fff 3%,#ffffff33 32%,#ffffff05 52%,#fff9 78%,#fff2);-webkit-mask:linear-gradient(white 0 0) content-box,linear-gradient(white 0 0);-webkit-mask-composite:xor;mask-composite:exclude;opacity:var(--shine)}\n#nav button{position:relative;flex:1 1 0;min-width:0;display:grid;place-items:center;align-content:center;gap:3px;height:56px;padding:0;z-index:1;touch-action:none;color:var(--ink);background:none;border-radius:40px;font-size:clamp(10px,2.77vw,12px);line-height:1.1;letter-spacing:-.18px;font-weight:600;white-space:nowrap;transition:color .12s,transform .18s;text-shadow:0 0 5px #fff9}\n.dark #nav button{text-shadow:0 1px 4px #0009}\n#nav button.current{color:var(--accent);font-weight:730}\n#nav svg{width:25px;height:25px;display:block;fill:currentColor;fill-rule:evenodd;pointer-events:none}\n#pill{position:absolute;top:5px;left:5px;height:calc(100% - 10px);width:calc((100% - 10px)/4);pointer-events:none;border-radius:40px;background:var(--active);transition:transform .32s cubic-bezier(.24,1.34,.4,1),box-shadow .16s,background .16s}\n#pill:after{opacity:0;transition:opacity .15s}\n#nav.drag #pill{background:linear-gradient(160deg,#fff4,transparent 55%,#fff2),var(--active);box-shadow:0 3px 13px #12281f2b,inset 0 1px 3px #fff9,inset 0 -1px 2px #fff6}\n#nav.drag #pill:after{opacity:.9}\n#nav.drag button.current{transform:scale(1.06)}\n@media(prefers-reduced-motion:reduce){#nav button,#pill,#pill:after{transition:none}#nav.drag button.current{transform:none}}\n@media(prefers-reduced-transparency:reduce){#nav{background:var(--card);-webkit-backdrop-filter:none;backdrop-filter:none}}\n@supports not ((-webkit-mask-composite:xor) or (mask-composite:exclude)){#nav:after,#pill:after{display:none}}\n#idx{position:sticky;top:calc(62px + env(safe-area-inset-top));z-index:2}#pass{position:fixed;inset:0;background:white;z-index:8;padding:calc(75px + env(safe-area-inset-top)) 14px 40px}#pass img{width:100%;height:78%;object-fit:contain}#note{position:fixed;bottom:calc(95px + env(safe-area-inset-bottom));left:5%;width:90%;z-index:10;background:#242a28;color:white;border-radius:18px;padding:12px;text-align:center}#note:empty{display:none}hr{border:0;border-top:1px solid #8883;margin:17px 0}\n#campusNews[hidden]{display:none}\n#campusNews{display:flex;align-items:center;text-align:left;gap:10px;padding:10px 13px;margin:10px 0 14px;background:var(--card);color:var(--accent);border-radius:16px;box-shadow:0 2px 8px #112c2308;font-size:15px;line-height:1.4}\n#campusNews svg{flex:none}\n.newsWindow{display:block;flex:1;min-width:0;overflow:hidden;-webkit-mask-image:linear-gradient(to right,transparent,#000 8px,#000 calc(100% - 8px),transparent)}\n.newsLine{display:block;width:max-content;white-space:nowrap;animation:campusLine 14s linear infinite}\n@keyframes campusLine{from{transform:translateX(var(--travel))}to{transform:translateX(-100%)}}\n#campusNews.unfold .newsLine{animation:none;width:auto;white-space:normal;overflow-wrap:anywhere}\n#campusNews.unfold .newsWindow{-webkit-mask-image:none}\n@media(prefers-reduced-motion:reduce){.newsLine{animation:none;width:auto;white-space:normal;overflow-wrap:anywhere}.newsWindow{-webkit-mask-image:none}}\n#root>button:is([data-a=\"back\"],[data-a=\"prefBack\"]){width:auto;display:inline-flex;align-items:center;justify-content:flex-start;gap:8px;min-height:44px;padding:8px 14px 8px 4px;margin:0;color:var(--accent);background:transparent;font-size:17px;font-weight:550}\n#root>button:is([data-a=\"back\"],[data-a=\"prefBack\"]):before,#edgeHint:before{content:\"\";display:block;width:10px;height:10px;border-left:2.5px solid currentColor;border-bottom:2.5px solid currentColor;transform:rotate(45deg);border-radius:1px}\n#root>button:is([data-a=\"back\"],[data-a=\"prefBack\"])+h1{margin-top:5px}\n#edgeHint{pointer-events:none;position:fixed;left:5px;top:46%;z-index:9;width:42px;height:42px;display:grid;place-items:center;padding-left:4px;border-radius:50%;background:var(--card);color:var(--accent);box-shadow:0 3px 14px #0002;opacity:0;transform:translateX(-56px);transition:transform .18s,opacity .18s}\n.edge-active #edgeHint{opacity:1;transform:translateX(var(--swipeX));transition:none}\n@media(prefers-reduced-motion:reduce){#edgeHint{display:none}}\nbody.ruby{--risk:#92152c;--wash:#ffe3e8}body.ruby.dark{--risk:#ffd8df;--wash:#692233}\n.ruby .mark .rating{color:var(--ink)}\n.ruby .mark .rating.warn,.ruby .lowGrade,.ruby button.on[data-a^=\"grade:\"][data-a$=\":2\"]{color:var(--risk);background:var(--wash);font-weight:800}\n.ruby .lowGrade,.ruby .rating.warn,.ruby #idx b.warn{display:inline-block;padding:4px 8px;border-radius:10px}\n.ruby .lowGrade{margin:6px 0}\n.ruby #idx .row{flex-wrap:wrap}\n.ruby #idx strong.warn{color:white}\n.ruby #idx b.warn{color:#86122a;background:#fff2f4}\n.ruby button[data-a^=\"grade:\"]{padding-inline:3px;font-weight:750}\n.ruby button[data-a^=\"grade:\"]:disabled{opacity:1;-webkit-text-fill-color:currentColor;cursor:default}\n.ruby button.on[data-a^=\"grade:\"]{color:white}\n.ruby button.on[data-a^=\"grade:\"] small{color:inherit}\n.ruby button.on[data-a^=\"grade:\"][data-a$=\":2\"]{box-shadow:inset 0 0 0 2px var(--red)}\n#refreshAll{flex:none;width:auto;margin:0;padding:7px 13px;border-radius:22px;font-size:15px}header{flex-wrap:wrap;gap:6px}header #state{font-size:12px;letter-spacing:0}#syncStatus{max-width:620px;margin:6px auto 10px;color:var(--ink)}#syncStatus[hidden]{display:none}\nbutton[data-a=\"tone:4\"]{grid-column:1/-1;background:#6032ed;color:white;border:2px solid #18112d;font-weight:850;box-shadow:3px 4px #18112d}\nbutton[data-a=\"tone:4\"] span{background:linear-gradient(90deg,#d6ff63 33%,#ff65aa 33% 66%,#70d6ff 66%)!important;width:32px!important;border-radius:8px!important}\nbody.dopa{--bg:#fcf1fa;--card:#fff;--ink:#18112d;--dim:#51435c;--red:#a60b37;--line:#18112d;--lime:#d6ff63;--pink:#f3579e;--sky:#70d5fb;--sun:#ffdf60;font-family:ui-rounded,\"SF Pro Rounded\",-apple-system,system-ui}\nbody.dopa.dark{--bg:#191429;--card:#302643;--ink:#fff8ff;--dim:#e3d6ef;--red:#ffadbf;--line:#090618}\n.dopa :is(h1,h2,.hero strong,.tile>b){font-weight:900;letter-spacing:-.035em;line-height:1.08}\n.dopa h1{margin-bottom:14px}\n.dopa .hello{font-size:clamp(29px,8.5vw,39px);margin:14px 0 3px}\n.dopa .hello+small{font-size:16px;color:var(--ink);font-weight:550;margin-bottom:16px}\n.dopa :is(section,.tile,#campusNews,#refreshAll){border:2.5px solid var(--line);box-shadow:4px 5px 0 var(--line);margin-bottom:17px}\n.dopa #refreshAll{background:white;color:#18112d;border-radius:20px;margin:0 4px 4px 0;font-weight:850;box-shadow:3px 4px var(--line)}\n.dopa header{color:var(--ink);font-weight:950}\n.dopa #state{color:var(--dim)}\n.dopa #next .hero{padding:21px 18px;border-radius:29px;box-shadow:5px 6px var(--line)}\n.dopa #next .hero strong{font-size:clamp(29px,8.6vw,42px);margin:17px 0 10px;text-wrap:balance}\n.dopa #next p:empty{display:none}\n.dopa #next .hero small{display:inline-block;background:var(--lime);color:#18112d;transform:rotate(-2deg);border-radius:24px;padding:6px 12px;font-weight:850}\n.dopa :is(.tile[data-a=\"qr\"],.tile[data-a=\"badge\"],.tile[data-a=\"settings\"],.tile[data-a=\"legal\"],.tile[data-a^=\"lesson:\"],.tile[data-a^=\"detail:\"]),.dopa #campusNews{--ink:#18112d;--dim:#36253f;--accent:#18112d;color:#18112d;background:var(--sky);font-weight:800}\n.dopa :is(.tile[data-a=\"qr\"],.tile[data-a=\"badge\"]){background:var(--pink);font-size:21px;font-weight:900}\n.dopa :is(.tile[data-a^=\"lesson:\"],.tile[data-a=\"settings\"]){background:var(--sun)}\n.dopa .tile small{font-weight:550;margin-top:3px}\n.dopa .tile[data-a=\"qr\"] .mark{font-size:29px}\n.dopa #campusNews{background:var(--lime);border-radius:20px;padding:14px}\n.dopa .tile .rating.warn,.dopa .hero .warn,.dopa button.on[data-a^=\"grade:\"][data-a$=\":2\"]{background:#fff1f5;color:#90052f;border-radius:12px;padding:4px 6px}\n.dopa #idx .row{flex-wrap:wrap}\n.dopa .on small{color:inherit}\n.dopa button[data-a^=\"grade:\"]{padding-inline:3px;font-weight:800;opacity:1}\n.dopa button[data-a^=\"grade:\"]:disabled{-webkit-text-fill-color:currentColor}\n.dopa .track i{background:var(--lime)}\n.dopa #nav{--active:var(--lime);background:#18112d;border:2px solid var(--line);box-shadow:0 4px 14px #15092236}\n.dopa #nav button{color:white;text-shadow:none;font-weight:750}\n.dopa #nav button.current{color:#18112d;font-weight:900}\n.dopa #nav #pill{background:var(--lime);box-shadow:none}\n.dopa #nav:before,.dopa #nav:after,.dopa #pill:after{opacity:0}\n.dopa .tile:active,.dopa #refreshAll:active{box-shadow:1px 2px var(--line)}\n.dayTests{padding:16px}.dayTests>b{font-size:19px}.dayTests button{display:flex;align-items:center;justify-content:space-between;text-align:left;gap:12px;padding:13px;color:var(--accent);font-weight:750}.dopa .dayTests button{background:#ffdf60;color:#18112d;border:2px solid #18112d}.dayTests button span:last-child{font-size:21px}.weekNav{display:grid;grid-template-columns:44px minmax(0,1fr) 44px;gap:4px;align-items:center;margin:14px 0;background:var(--card);border-radius:21px;padding:4px}.weekNav button{background:transparent;color:var(--accent);font-size:30px;font-weight:600;line-height:1.15;padding:0;min-width:0}.weekNav button[data-a=\"today\"]{font-size:clamp(15px,4.35vw,19px);color:var(--ink);padding:7px 0}.weekNav small{font-size:12px;font-weight:550;margin-top:4px;color:var(--accent)}.dopa .weekNav{border:2px solid var(--line);box-shadow:3px 4px var(--line);background:var(--lime);--ink:#18112d;--accent:#18112d}\n#campus-nav-dock{\n position:fixed;\n left:0;\n right:0;\n bottom:10px;\n display:flex;\n justify-content:center;\n align-items:flex-start;\n z-index:5;\n pointer-events:none;\n padding-bottom:env(safe-area-inset-bottom,0px);\n padding-bottom:clamp(0px,env(safe-area-inset-bottom,0px),44px);\n transform:none;\n}\n#campus-nav-dock>#nav{\n position:relative;\n left:auto;\n right:auto;\n top:auto;\n bottom:auto;\n transform:none;\n width:92%;\n max-width:484px;\n margin:0;\n pointer-events:auto;\n}\n</style><i id=\"edgeHint\" aria-hidden=\"true\"></i><header>CAMPUS <small id=\"state\">Офлайн</small><button type=\"button\" class=\"primary\" id=\"refreshAll\" aria-label=\"Обновить оценки и преподавателей\">Обновить</button></header><script id='campus-ny-tap-replay'>(function(){const q='[class^=campus-ny-bran]';const logo=document.querySelector(q);if(!logo)return;logo.setAttribute('role','button');logo.setAttribute('tabindex','0');logo.setAttribute('aria-label','Campus: повторить салют');logo.style.cursor='pointer';function replay(b){const n=b.cloneNode(true);b.replaceWith(n);}document.addEventListener('click',e=>{const b=e.target.closest?.(q);if(b)replay(b);});document.addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;const b=e.target.closest?.(q);if(b){e.preventDefault();replay(b);}});})();</script><small id=\"syncStatus\" role=\"status\" hidden></small><main id=\"root\">Открываем Campus…</main><div id=\"campus-nav-dock\"><nav id=\"nav\"></nav></div><script id=\"campus-nav-fix-v1\">(function dockRuntime(){\n const dock=document.getElementById(\"campus-nav-dock\")\n if(!dock)return\n\n let scheduled=false,full=0\n\n function update(){\n  scheduled=false\n  const v=window.visualViewport\n  const layout=document.documentElement.clientHeight||window.innerHeight\n  const h=v&&v.height>0?v.height:layout\n\n  if(!Number.isFinite(h)||h<1)return\n\n  const offset=v&&Number.isFinite(v.offsetTop)?v.offsetTop:0\n  const el=document.activeElement\n  const editing=!!(el&&(\n   el.isContentEditable||\n   /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)\n  ))\n\n  if(!editing)full=h\n\n  const keyboard=editing&&Math.max(layout,full)-h>100\n  dock.style.visibility=keyboard?\"hidden\":\"\"\n\n  const top=Math.max(\n   0,Math.round(offset+h-dock.offsetHeight-10)\n  )+\"px\"\n\n  if(dock.style.top!==top)dock.style.top=top\n  if(dock.style.bottom!==\"auto\")dock.style.bottom=\"auto\"\n }\n\n function queue(){\n  if(!scheduled){\n   scheduled=true\n   requestAnimationFrame(update)\n  }\n }\n\n function settle(){\n  queue()\n  ;[80,300,800].forEach(t=>setTimeout(queue,t))\n }\n\n window.addEventListener(\"resize\",settle,{passive:true})\n window.addEventListener(\"orientationchange\",()=>{\n  full=0\n  settle()\n },{passive:true})\n\n window.addEventListener(\"scroll\",queue,{passive:true})\n window.addEventListener(\"pageshow\",settle)\n\n document.addEventListener(\"visibilitychange\",settle)\n document.addEventListener(\"focusin\",settle)\n document.addEventListener(\"focusout\",settle)\n\n if(window.visualViewport){\n  window.visualViewport.addEventListener(\"resize\",queue,{passive:true})\n  window.visualViewport.addEventListener(\"scroll\",queue,{passive:true})\n }\n\n if(typeof ResizeObserver===\"function\")\n  new ResizeObserver(queue).observe(dock)\n\n settle()\n})();</script><div id=\"pass\" hidden><img alt=\"Личный QR\"><button class=\"primary\" onclick=\"document.getElementById('pass').hidden=true\">Закрыть</button></div><div id=\"note\"></div><script>window.onerror=function(m){document.getElementById('note').textContent='Ошибка интерфейса • '+m}</script>"
const client="function campus(data,hasQR){\nconst $=id=>document.getElementById(id),root=$('root'),nav=$('nav'),esc=x=>String(x??'').replace(/[&<>\"']/g,c=>'&#'+c.charCodeAt(0)+';')\nconst day=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-'),today=()=>day(new Date()),date=x=>new Date(x+'T12:00:00'),add=(x,n)=>{let d=date(x);d.setDate(d.getDate()+n);return day(d)},pretty=x=>x?date(x).toLocaleDateString('ru-RU',{weekday:'short',day:'numeric',month:'long'}):'Без даты',uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7)\nlet tab=0,page='',id='',mode=0,week=today(),timer,serial=0,busy=false,pending=false,tries=0,backup=null\nconst p=data.profile,subjects=()=>data.subjects.filter(s=>s.term===data.term),current=()=>(official?officialList():subjects()).find(s=>s.id===id),lessons=()=>data.lessons.filter(l=>l.term===data.term).sort((a,b)=>(a.date+a.start).localeCompare(b.date+b.start))\nfunction say(t){$('note').textContent=t;clearTimeout(timer);timer=setTimeout(()=>$('note').textContent='',3500)}\nfunction send(action){location.href='campusmanual://'+action+'/'+(++serial)}\nfunction write(){if(busy)return;busy=true;pending=false;$('state').textContent='Сохраняю…';send('save')}\nfunction save(){pending=true;tries=0;write()}\nwindow.snapshot=()=>JSON.stringify(data)\nwindow.saved=ok=>{busy=false;if(!ok){$('state').textContent='Не сохранено';if(++tries<3)setTimeout(write,500);else say('Ошибка записи. Нажми «Не сохранено» для повтора.');return}if(pending)write();else $('state').textContent='Сохранено на iPhone'}\n$('state').onclick=save\nwindow.photoDone=v=>{if(v===null)return;hasQR=v;if(!v){$('pass').hidden=true;$('pass').querySelector('img').removeAttribute('src')};render();say(v?'Пропуск сохранён':'Пропуск удалён')}\nwindow.showQR=src=>{if(!src){say('Добавь QR в профиле');return}$('pass').querySelector('img').src=src;$('pass').hidden=false}\nwindow.report=say\nconst btn=(t,a,c='')=>'<button type=\"button\" class=\"'+c+'\" data-a=\"'+a+'\">'+t+'</button>',tile=(t,a,m='›')=>btn('<span>'+t+'</span><span class=\"mark\">'+m+'</span>',a,'tile')\nconst field=(l,k,v='',type='text',extra='')=>'<label>'+l+'<input name=\"'+k+'\" type=\"'+type+'\" value=\"'+esc(v)+'\" '+extra+'></label>',num=(l,k,v,min=0,max=99999)=>field(l,k,v,'number','required min=\"'+min+'\" max=\"'+max+'\" step=\"1\"'),grid=(...x)=>'<div class=\"grid\">'+x.join('')+'</div>',sel=(l,k,v,opts)=>'<label>'+l+'<select name=\"'+k+'\">'+opts.map(([key,t])=>'<option value=\"'+esc(key)+'\" '+(String(key)===String(v)?'selected':'')+'>'+esc(t)+'</option>').join('')+'</select></label>',form=(k,h)=>'<form id=\"'+k+'\"><section>'+h+'<button class=\"primary\">Сохранить</button></section></form>',back=()=>btn('Назад','back'),track=x=>'<div class=\"track\"><i style=\"width:'+Math.min(100,Math.max(0,x))+'%\"></i></div>'\nconst colors=['#245c4e','#8f3543','#79570f','#4b5560','#5e2eed'],lights=['#a9e3ce','#ffaeb8','#ffe09b','#d4dce6','#d6ff63']\nconst dopamine=()=>Number(data.color)===4\nfunction hello(){return 'Йо, '+['воскресенье','понедельник','вторник','среда','четверг','пятница','суббота'][new Date().getDay()]+'!'}\nfunction theme(){document.body.classList.toggle('dopa',dopamine());document.body.classList.toggle(\"ruby\",Number(data.color)===1);document.body.classList.toggle('dark',!!data.dark);document.body.style.setProperty('--p',colors[data.color]);document.body.style.setProperty('--accent',data.dark?lights[data.color]:colors[data.color])}\nfunction term(){return '<section>'+sel('Семестр','term',data.term,Array.from({length:12},(_,i)=>[i+1,'Семестр '+(i+1)]))+'</section>'}\nfunction finalSlot(l){\nif(l.term!==1||!l.importGroup)return false\nconst dental=/^4\\.1\\.\\d\\d$/.test(l.importGroup)\nif(!dental&&!/^1\\.1\\.\\d\\d$/.test(l.importGroup))return false\nconst n=Number(l.importGroup.slice(-2)),d=1+(Date.parse(l.date)-Date.parse(dental?'2027-01-11':'2027-01-18'))/86400000\nif(!(d>=1&&d<=5))return false\nconst time=t=>t.replace('.',':').padStart(5,'0')\nreturn (dental?dentalTemplate:template).some(([lo,hi,day,a,b,name,w,type])=>type===l.type&&lo<=n&&hi>=n&&day===d&&time(a)===l.start&&time(b)===l.end&&name===l.name&&w.split(',').map(x=>x.trim()).includes(dental?'20':'21'))\n}\nfunction isClass(l){\nif(l.progressChoice==='skip')return false\nconst exam=/(?:^|[^а-яё])(?:зач[её]т|диф[. ]?зач[её]т|экзамен|пересдача|промежуточная аттестация|сессия)(?=$|[^а-яё])/i\nif(exam.test(l.type||''))return false\nif(l.progressChoice==='include')return true\nreturn !finalSlot(l)&&![l.name,l.topic].some(x=>exam.test(x||'')&&!/подготовка к|консультация перед/i.test(x))\n}\nfunction progress(){\nlet t=data.dates[data.term]||{},ls=lessons().filter(l=>l.date&&(!l.importGroup||!p.group||l.importGroup===p.group)&&(!t.start||l.date>=t.start)&&isClass(l))\nif(!ls.length)return '<section><b>До конца занятий</b><p>В этом семестре пока нет учебных пар.</p>'+btn('Открыть расписание','go:2')+'</section>'\nlet a=t.start||ls[0].date,b=ls[ls.length-1].date\nlet total=(Date.parse(b)-Date.parse(a))/86400000+1,n=Math.max(0,Math.min(total,(Date.parse(today())-Date.parse(a))/86400000+1)),pct=n*100/total\nlet label=x=>x.split('-').reverse().join('.')\nlet left=Math.max(0,(Date.parse(b)-Date.parse(today()))/86400000)\nlet status=left?'До последнего занятия · '+left+' дн.':today()===b?'Сегодня последнее занятие':'Занятия завершены'\nreturn '<section class=\"hero\"><small>Семестр '+data.term+' · '+label(a)+' — '+label(b)+'</small><strong>'+pct.toFixed(2).replace('.',',')+'%</strong>'+track(pct)+n+' из '+total+' дней<small>'+status+'</small></section>'}\nfunction refreshProgress(){let box=$('period');if(box)box.innerHTML=progress()}\nfunction homeDate(){return dopamine()?new Date().toLocaleDateString('ru-RU',{day:'numeric',month:'long'}):pretty(today())}\nfunction next(){\nlet now=Date.now(),l=lessons().find(x=>Date.parse(x.date+'T'+x.end)>now)\nif(!l)return '<section>Нет предстоящих пар.'+btn('Добавить занятие','lesson')+'</section>'\nlet diff=Date.parse(l.date+'T'+l.start)-now,live=diff<=0,min=Math.ceil((live?Date.parse(l.date+'T'+l.end)-now:diff)/60000)\nreturn '<section class=\"hero\"><small>'+(live?'Сейчас':'Следующее занятие')+' - '+pretty(l.date)+'</small><strong>'+esc(l.name)+(dopamine()?(/латин/i.test(l.name)?' 🏛️':/хими/i.test(l.name)?' 🧪':/биолог/i.test(l.name)?' 🧬':/анатом/i.test(l.name)?' 🦴':/физик/i.test(l.name)?' ⚡':''):'')+'</strong>'+l.start+' – '+l.end+' · '+esc(l.type)+'<p>'+esc(teacherOf(l))+'</p>'+(diff>86400000?'':'<b>До '+(live?'конца':'начала')+' '+(min>=60?Math.floor(min/60)+' ч ':'')+min%60+' мин</b>')+'</section>'}\nconst preferences=['legal','settings','identity','appearance','calendar','badge','contact']\nfunction openSetting(name){\ntab=3;page=name;id='';render();window.scrollTo(0,0)\n}\nfunction profile(){\nlet summary=[p.group&&'Группа '+p.group,p.stream&&'Поток '+p.stream,p.year&&p.year+' курс'].filter(Boolean).map(esc).join(' · ')\nreturn '<h1>Профиль</h1><section><b style=\"font-size:20px\">'+esc(p.name||'Мой профиль')+'</b><small style=\"margin-top:5px\">'+(summary||'Заполни личные данные в настройках')+'</small></section><div id=\"period\">'+progress()+'</div>'+tile(hasQR?'QR-пропуск':'Добавить QR-пропуск',hasQR?'qr':'badge')+tile('Настройки','settings')+tile('Правовая информация','legal')+tile('Войти в РНИМУ','loginLK')+tile('<span style=\"color:var(--red)\">Выйти из аккаунта</span>','logout')\n}\nfunction settings(){\nif(page==='legal')return btn('Профиль','prefBack')+'<h1 style=\"font-size:27px\">Правовая информация</h1>'+ \"<section><b>Campus · версия 2.0.27</b><p>Создатель проекта — Толкачев Кирилл Юрьевич.</p><p>© Толкачев Кирилл Юрьевич, 2026. Уведомление относится к созданным им оригинальным элементам Campus, права на которые ему принадлежат.</p></section><section><b>Ответственность пользователя</b><p>Перед первым запуском ознакомьтесь с условиями использования Campus. Начиная пользоваться приложением, вы принимаете на себя ответственность за свои решения и действия на основе его данных.</p><p>В работе Campus возможны сбои. Расписание, сведения о преподавателях и оценки могут содержать ошибки или устареть. Расчёт рейтинга приблизительный и не гарантирует получение зачёта или допуска.</p><p>Перед занятием или аттестацией сверяйте даты, время, оценки и требования с официальными источниками университета.</p><p>Эти условия не ограничивают права пользователя и ответственность разработчика в случаях, когда такое ограничение запрещено законом.</p></section><section><b>Кому разрешено пользоваться</b><p>Устанавливать и запускать Campus на своих устройствах для собственной учёбы могут только те пользователи, которым Толкачев Кирилл Юрьевич лично разрешил это. Получение файла от другого студента само по себе такого разрешения не даёт.</p><p>Для этого предоставляется безвозмездная простая (неисключительная) лицензия. Передавать это разрешение другим лицам нельзя. Началом использования и принятием этих условий считается первый запуск полученной с разрешения копии после ознакомления с условиями.</p></section><section><b>Ограничения</b><p>Без отдельного письменного разрешения правообладателя нельзя рассылать копии Campus, выкладывать скрипт в открытый доступ, продавать копии, предоставлять платный доступ или встраивать охраняемые части программы в другие продукты. Это касается и переработанных версий.</p><p>Нельзя выдавать чужую работу за свою. Сохраняйте сведения об авторстве при разрешённом копировании. Возможности, которые закон прямо предоставляет пользователю без согласия правообладателя, сохраняются.</p></section><section><b>Границы прав</b><p>Campus — независимый студенческий проект. Условия не распространяются на сами идеи и методы расчёта, материалы университета, Scriptable и другие сторонние продукты. Разработчик не заявляет прав на личные записи, оценки и QR-пропуска пользователей.</p></section><section><b>Правовые основания</b><p>Гражданский кодекс Российской Федерации, часть IV.</p><p>Статьи 1228 и 1265 — авторство и право на имя. Статьи 1259 и 1261 — охрана программ для ЭВМ, включая исходный код.</p><p>Статьи 1270 и 1271 — исключительное право и знак охраны авторского права. Пункт 5 статьи 1286 — условия простой лицензии на программу.</p><p>Статья 1273 (подпункт 3) и статья 1280 — пределы копирования в личных целях и права законного пользователя программы.</p></section>\"\n\nlet head=btn(page==='badge'&&qrOrigin!==null?'Назад':page==='settings'?'Профиль':'Настройки','prefBack')\nif(page==='contact')return head+'<h1 style=\"font-size:27px\">Связь и предложения</h1><section><b>Написать автору Campus</b><p>Есть идея, вопрос или заметили ошибку? Напишите в Telegram.</p><p><strong>@SB2633zzz</strong></p><p>Отвечаю с 09:00 до 17:00 по Москве.</p>'+btn('Написать в Telegram','telegram','primary')+'</section>'\nif(page==='settings')return head+'<h1>Настройки</h1>'+tile('Личные данные','identity')+tile('Оформление','appearance')+tile('Семестр и даты','calendar')+tile('QR-пропуск','badge')+tile('Связь и предложения','contact')+(data.lk?'<details><summary>Данные РНИМУ</summary>'+btn('Удалить копию оценок ЛК','forgetLK','warn')+'</details>':'')+'<small>Campus 2.0.27 · Данные хранятся на устройстве</small>'\nif(page==='identity')return head+'<h1>Личные данные</h1>'+form('profile',field('Фамилия, имя, отчество','name',p.name)+grid(field('Группа','group',p.group),field('Поток','stream',p.stream),field('Курс','year',p.year),field('Зачётная книжка','book',p.book))+field('Институт','institute',p.institute)+field('Специальность','specialty',p.specialty))\nif(page==='badge')return head+'<h1>QR-пропуск</h1>'+'<section><b>Личный QR-пропуск</b><small>Выбери готовое изображение из Фото. Используй свой действующий пропуск.</small>'+btn(hasQR?'Заменить изображение':'Загрузить из Фото','photo','primary')+(hasQR?grid(btn('Показать','qr'),btn('Удалить','delqr','warn')):'')+'</section>'\nif(page==='calendar'){\nlet t=data.dates[data.term]||{}\nreturn head+'<h1>Семестр и даты</h1>'+term()+form('dates','<small>В профиле отсчёт идёт от начала семестра или первой пары до последнего занятия без зачётов и экзаменов. Дата конца семестра нужна для планирования повторов.</small>'+field('Начало','start',t.start,'date')+field('Конец','end',t.end,'date'))}\nreturn head+'<h1>Оформление</h1><section><b>Тема</b><div class=\"row\" style=\"margin:12px 0\">'+btn('Светлая','lightMode',data.dark?'':'on')+btn('Тёмная','darkMode',data.dark?'on':'')+'</div><b>Основной цвет</b><div class=\"grid\" style=\"margin-top:12px\">'+['Зелёный','Красный','Жёлтый','Серый','Дофамин'].map((l,i)=>btn('<span style=\"display:inline-block;width:14px;height:14px;border-radius:50%;background:'+(data.dark?lights:colors)[i]+';vertical-align:middle\"></span> '+l+(i===data.color?' ✓':''),'tone:'+i)).join('')+'</div></section>'\n}\nasync function parsePDF(bytes){\nconst str=b=>{let s='';for(let i=0;i<b.length;i+=8192)s+=String.fromCharCode(...b.subarray(i,i+8192));return s}\nlet pdf=str(bytes),objects=new Map(),budget=26000000\nif(!pdf.startsWith('%PDF-')||pdf.includes('/Encrypt'))throw Error('Нужен PDF без пароля.')\nlet re=/(\\d+)\\s+\\d+\\s+obj\\b/g,m\nwhile((m=re.exec(pdf))){\n let j=pdf.indexOf('endobj',re.lastIndex);if(j<0)break\n let block=pdf.slice(re.lastIndex,j),off=block.match(/\\bstream\\r?\\n/),o={h:off?block.slice(0,off.index):block}\n if(off)o.b=bytes.subarray(re.lastIndex+off.index+off[0].length,re.lastIndex+block.lastIndexOf('endstream'))\n objects.set(+m[1],o);re.lastIndex=j+6\n}\nasync function stream(o){\n if(!o?.b)return ''\n if(o.s!=null)return o.s\n if(/\\/Filter/.test(o.h)&&!/FlateDecode/.test(o.h))return ''\n let b=o.b\n if(/FlateDecode/.test(o.h)){\n let reader=new Blob([b]).stream().pipeThrough(new DecompressionStream('deflate')).getReader(),s=''\n while(true){let a=await reader.read();if(a.done)break;budget-=a.value.length;if(budget<0){reader.cancel();throw Error('Слишком большой документ. Сохрани нужную страницу отдельно.')}s+=str(a.value)}\n return o.s=s}\n return o.s=str(b)\n}\nfor(let o of [...objects.values()])if(/\\/Type\\s*\\/ObjStm/.test(o.h)){\n let s=await stream(o),n=+o.h.match(/\\/First\\s+(\\d+)/)?.[1],pairs=s.slice(0,n).trim().split(/\\s+/).map(Number)\n for(let i=0;i<pairs.length;i+=2)objects.set(pairs[i],{h:s.slice(n+pairs[i+1],i+3<pairs.length?n+pairs[i+3]:undefined)})\n}\nlet refs=s=>[...s.matchAll(/(\\d+)\\s+\\d+\\s+R\\b/g)].map(x=>objects.get(+x[1])).filter(Boolean)\nlet fonts=new Map()\nfor(let o of objects.values()){\n let ref=o.h.match(/\\/ToUnicode\\s+(\\d+)\\s+\\d+\\s+R/)\n if(!ref)continue\n let s=await stream(objects.get(+ref[1])),map=new Map(),size=2\n for(let section of s.matchAll(/beginbf(char|range)([\\s\\S]*?)endbf/g)){\n let words=section[2].match(/\\[[^\\]]*\\]|<[\\da-fA-F]+>/g)||[]\n let num=x=>parseInt(x.slice(1,-1),16)\n for(let i=0;i<words.length;){\n let a=words[i++],start=num(a),end=section[1]==='range'?num(words[i++]||''):start,b=words[i++]||'',list=b.startsWith('[')?b.match(/<[^>]+>/g):null\n size=(a.length-2)/2\n if(end-start>8192||size<1||size>2)continue\n for(let x=start;x<=end;x++)map.set(x,String.fromCharCode(list?num(list[x-start]||''):num(b)+x-start))\n }}\n fonts.set(o,{map,size})\n}\nlet pages=[]\nfor(let o of objects.values()){\n if(!/\\/Type\\s*\\/Page\\b/.test(o.h))continue\n if(pages.length>=30)throw Error('Выбери PDF только со своим потоком.')\n let res=o.h\n for(let tag of ['Parent','Resources','Font']){\n let ref=res.match(new RegExp('/'+tag+'\\\\s+(\\\\d+)\\\\s+\\\\d+\\\\s+R'))\n if(ref)res+=' '+(objects.get(+ref[1])?.h||'')\n }\n let ff={}\n for(let x of res.matchAll(/\\/([\\w.+-]+)\\s+(\\d+)\\s+\\d+\\s+R/g)){let f=fonts.get(objects.get(+x[2]));if(f)ff[x[1]]=f}\n let items=refs(o.h.match(/\\/Contents\\s*(\\[[^\\]]*\\]|\\d+\\s+\\d+\\s+R)/)?.[1]||'')\n if(items.length===1&&!items[0].b)items=refs(items[0].h)\n let raw=(await Promise.all(items.map(stream))).join('\\n')\n pages.push(drawPDF(raw,ff))\n}\nif(!pages.length)throw Error('Не вижу страниц PDF.')\nreturn pages\n}\nfunction drawPDF(s,fonts){\nlet lines=[],texts=[],stack=[],args=[],matrix=[1,0,0,1,0,0],font=null,pos=[1,0,0,1,0,0],point=null,run=null\nconst pt=(x,y)=>[matrix[0]*x+matrix[2]*y+matrix[4],matrix[1]*x+matrix[3]*y+matrix[5]]\nfunction edge(a,b){if(Math.abs(a[0]-b[0])<1||Math.abs(a[1]-b[1])<1)lines.push([Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])])}\nfunction decode(x){\n let binary=x[0]==='<'?(x.slice(1,-1).replace(/\\s/g,'').match(/../g)||[]).map(h=>parseInt(h,16)):Array.from(x.slice(1,-1).replace(/\\\\([0-7]{1,3}|[\\s\\S])/g,(_,a)=>/^[0-7]/.test(a)?String.fromCharCode(parseInt(a,8)):({n:'\\n',t:'\\t',r:'\\r',f:'\\f',b:'\\b'}[a]??a)),v=>v.charCodeAt(0))\n let out=''\n for(let i=0;i<binary.length;){let n=binary[i++];if(font?.size===2)n=n*256+binary[i++];out+=font?.map.get(n)??String.fromCharCode(n)}\n return out\n}\nlet re=/%[^\\r\\n]*|\\((?:\\\\[\\s\\S]|[^\\\\()])*\\)|<[\\da-fA-F\\s]+>|\\/[\\w.+-]+|[-+]?(?:\\d*\\.?\\d+)|[a-zA-Z*'\"]+/g,x\nwhile((x=re.exec(s))){\n let t=x[0];if(t[0]==='%')continue\n if(/^[-+.\\d]/.test(t)){args.push(+t);continue}\n if('/(<'.includes(t[0])){args.push(t);continue}\n let [a,b,c,d,e,f]=args\n switch(t){\n case 'q':stack.push([matrix,font]);break\n case 'Q':if(stack.length)[matrix,font]=stack.pop();break\n case 'cm':{let [A,B,C,D]=matrix;matrix=[A*a+C*b,B*a+D*b,A*c+C*d,B*c+D*d,...pt(e,f)];break}\n case 'm':point=pt(a,b);break\n case 'l':if(point)edge(point,pt(a,b));point=pt(a,b);break\n case 're':if(Math.abs(c)<3||Math.abs(d)<3){edge(pt(a,b),pt(a+c,b));edge(pt(a,b),pt(a,b+d))}else if(/^\\s*[Ss]/.test(s.slice(re.lastIndex,re.lastIndex+10))){edge(pt(a,b),pt(a+c,b));edge(pt(a,b+d),pt(a+c,b+d));edge(pt(a,b),pt(a,b+d));edge(pt(a+c,b),pt(a+c,b+d))}break\n case 'BT':pos=[1,0,0,1,0,0];run=null;break\n case 'Tf':font=fonts[String(a).slice(1)];break\n case 'Tm':pos=args;run=null;break\n case 'Td':case 'TD':pos[4]+=a*pos[0]+b*pos[2];pos[5]+=a*pos[1]+b*pos[3];run=null;break\n case 'TJ':case 'Tj':{let value=args.filter(v=>typeof v==='string').map(decode).join('')\n if(!run){let [x,y]=pt(pos[4],pos[5]);run={x,y,t:''};texts.push(run)}\n run.t+=value;break}\n }\n args=[]\n if(lines.length+texts.length>50000)throw Error('Слишком сложная страница.')\n}\nreturn {texts:texts.map(r=>({...r,t:r.t.replace(/\\s+/g,' ').trim()})).filter(r=>r.t),lines}\n}\nfunction tableRows(page,group){\nlet {texts,lines}=page,compact=s=>s.toLowerCase().replace(/\\s/g,''),days=['понедельник','вторник','среда','четверг','пятница','суббота','воскресенье']\nlet labels=texts.filter(r=>days.includes(compact(r.t))).sort((a,b)=>b.y-a.y)\nlet groups=texts.filter(r=>/^\\d+(?:\\.\\d+){1,3}[а-яa-z]?$/i.test(compact(r.t)))\nlet g=groups.find(q=>compact(q.t)===compact(group))\nif(!g)return null\nif(labels.length<2)throw Error('Не распознаны дни недели в PDF.')\nlet vx=lines.filter(q=>q[3]-q[1]>2&&q[2]-q[0]<1),hy=lines.filter(q=>q[2]-q[0]>2&&q[3]-q[1]<1)\nlet xs=vx.filter(q=>q[1]-1<=g.y&&q[3]+1>=g.y).map(q=>q[0])\nlet left=Math.max(...xs.filter(x=>x<g.x)),right=Math.min(...xs.filter(x=>x>g.x))\nif(!isFinite(left+right)||right-left<4)throw Error('Не найдены границы столбца группы.')\nlet target=(left+right)/2,out=[],warnings=0\nfor(let tag of labels){\n let cuts=hy.filter(q=>q[0]<=tag.x+1&&q[2]>=tag.x-1).map(q=>q[1])\n let bottom=Math.max(...cuts.filter(y=>y<tag.y-0.8)),top=Math.min(...cuts.filter(y=>y>tag.y+0.8))\n if(!isFinite(top+bottom))throw Error('Не найдены границы дня.')\n let selected=[]\n for(let a of texts.filter(r=>r.y>bottom&&r.y<top&&r.x>tag.x+2)){\n let bars=vx.filter(q=>q[1]<=a.y+0.2&&q[3]>=a.y-0.2).map(q=>q[0])\n let lo=Math.max(...bars.filter(x=>x<target)),hi=Math.min(...bars.filter(x=>x>target))\n if(!isFinite(lo+hi)||lo<tag.x)throw Error('Не удалось проверить объединённые ячейки.')\n if(a.x>=lo-0.6&&a.x<hi-0.6)selected.push(a)\n }\n let content=selected.sort((a,b)=>Math.abs(a.y-b.y)<1?a.x-b.x:b.y-a.y).map(q=>q.t).join(' ').replace(/[–—−]/g,'-').replace(/(\\d)\\s*[.:]\\s*(\\d\\d)/g,'$1:$2')\n let starts=[...content.matchAll(/(\\d{1,2}:\\d\\d)\\s*-\\s*(\\d{1,2}:\\d\\d)/g)]\n if(content&&!starts.length)warnings++\n for(let i=0;i<starts.length;i++){\n let h=starts[i],rest=content.slice(h.index+h[0].length,starts[i+1]?.index)\n for(let part of rest.split(/\\s*\\/\\s*(?=Лекция)/i)){\n let v=part.match(/^(.*?)\\(\\s*([\\d,\\s-]+)\\s*н(?:ед)?\\.?\\s*\\)/i)\n if(!v){warnings++;continue}\n let name=v[1].trim().replace(/^лекция\\s*:\\s*/i,'').trim()\n if(name)out.push([group,days.indexOf(compact(tag.t))+1,h[1],h[2],name,v[2],/лекция/i.test(v[1])?'Лекция':'Практика',''])\n }\n }\n}\nreturn {out,warnings}\n}\nfunction csvRows(s){\nlet sep=s.split(/\\r?\\n/)[0].includes('\\t')?'\\t':';'\nreturn s.replace(/^\\uFEFF/,'').split(/\\r?\\n/).filter(x=>x.trim()).map(line=>line.split(sep).map(v=>v.trim().replace(/^\"|\"$/g,'').trim())).filter(row=>!/^группа$/i.test(row[0]))\n}\nfunction expand(rows,group,start,end,skip,term){\nlet monday=add(start,-((date(start).getDay()+6)%7)),ls=[],seen=new Set(),key=x=>x.replace(/\\s+/g,'').toLowerCase(),clock=t=>t.replace('.',':').padStart(5,'0')\nif(start>end||end>add(start,370))throw Error('Проверь границы семестра.')\nfor(let [gr,d,a,b,name,w,type,teacher] of rows){\n if(!gr.split(',').some(g=>key(g)===key(group)||key(g)==='*'))continue\n if(!name||!w||!a||!b||!(/^[1-7]$/.test(d)))throw Error('Нужны день 1–7, время, название и недели.')\n a=clock(a);b=clock(b)\n if(![a,b].every(t=>/^([01]\\d|2[0-3]):[0-5]\\d$/.test(t))||a>=b)throw Error('Проверь время занятий.')\n let nums=new Set()\n for(let item of w.replace(/\\s+/g,'').replace(/[–—]/g,'-').split(',')){\n if(!/^\\d{1,2}(-\\d{1,2})?$/.test(item))throw Error('Не распознаны номера недель.')\n let [u,v=u]=item.split('-').map(Number)\n if(u<1||v<u||v>54)throw Error('Проверь номера недель.')\n for(let n=u;n<=v;n++)nums.add(n)\n }\n for(let n of nums){\n let when=add(monday,(n-1)*7+Number(d)-1)\n if(when<start||when>end||skip.includes(when))continue\n let sig=[when,a,b,name,type].join('|')\n if(seen.has(sig))continue\n seen.add(sig)\n ls.push({id:uid(),date:when,start:a,end:b,name,type:type||'Практика',topic:'',teacher:teacher||'',term,importGroup:group})\n if(ls.length>1500)throw Error('Слишком много пар. Проверь файл.')\n }\n}\nif(!ls.length)throw Error('Пар для этой группы и периода не найдено. Проверь номер и даты.')\nreturn ls.sort((a,b)=>(a.date+a.start).localeCompare(b.date+b.start))\n}\nlet preview=null\nconst template=[[53,60,1,\"8.30\",\"10.10\",\"Иностранный язык\",\"3-16, 21\",\"Практика\"],[53,60,1,\"10.30\",\"12.10\",\"Латинский язык\",\"3-16, 21\",\"Практика\"],[61,68,1,\"8.30\",\"10.10\",\"Латинский язык\",\"3-16, 21\",\"Практика\"],[61,68,1,\"10.30\",\"12.10\",\"Иностранный язык\",\"3-16, 21\",\"Практика\"],[69,76,1,\"12.30\",\"14.10\",\"Иностранный язык\",\"3-16, 21\",\"Практика\"],[69,76,1,\"14.30\",\"16.10\",\"Латинский язык\",\"3-16, 21\",\"Практика\"],[77,78,1,\"10.20\",\"12.00\",\"История медицины\",\"3, 5, 7, 9, 11, 13, 15, 21\",\"Практика\"],[77,78,1,\"12.30\",\"14.10\",\"Латинский язык\",\"3-16, 21\",\"Практика\"],[77,78,1,\"14.30\",\"16.10\",\"Иностранный язык\",\"3-16, 21\",\"Практика\"],[53,58,2,\"12.30\",\"14.10\",\"История медицины\",\"3, 5, 7, 9, 11, 13, 15, 21\",\"Практика\"],[59,64,2,\"12.30\",\"14.10\",\"История медицины\",\"2, 4, 6, 8, 10, 12, 14, 21\",\"Практика\"],[65,70,2,\"14.30\",\"16.10\",\"История медицины\",\"3, 5, 7, 9, 11, 13, 15, 21\",\"Практика\"],[71,76,2,\"14.30\",\"16.10\",\"История медицины\",\"2, 4, 6, 8, 10, 12, 14, 21\",\"Практика\"],[77,78,2,\"14.30\",\"17.00\",\"Общая и биоорганическая химия\",\"2-16, 21\",\"Практика\"],[53,54,2,\"14.30\",\"16.10\",\"Коммуникативные навыки\",\"8-10\",\"Практика\"],[55,64,2,\"14.30\",\"16.10\",\"Безопасность жизнедеятельности\",\"2-14, 21\",\"Практика\"],[65,76,2,\"16.30\",\"18.10\",\"Безопасность жизнедеятельности\",\"2-14, 21\",\"Практика\"],[77,78,2,\"17.30\",\"20.00\",\"Биология\",\"2-16, 21\",\"Практика\"],[53,64,3,\"8.30\",\"11.00\",\"Физика, математика\",\"2-9, 11-17, 21\",\"Практика\"],[53,64,3,\"11.30\",\"14.00\",\"Анатомия человека\",\"2-9, 11-17, 21\",\"Практика\"],[65,78,3,\"8.30\",\"11.00\",\"Анатомия человека\",\"2-9, 11-17, 21\",\"Практика\"],[65,78,3,\"11.30\",\"14.00\",\"Физика, математика\",\"2-9, 11-17, 21\",\"Практика\"],[55,60,3,\"14.30\",\"16.10\",\"Коммуникативные навыки\",\"2-4\",\"Практика\"],[61,66,3,\"14.30\",\"16.10\",\"Коммуникативные навыки\",\"5-7\",\"Практика\"],[67,72,3,\"14.30\",\"16.10\",\"Коммуникативные навыки\",\"8-9, 11\",\"Практика\"],[73,78,3,\"14.30\",\"16.10\",\"Коммуникативные навыки\",\"12-14\",\"Практика\"],[53,64,4,\"8.30\",\"11.00\",\"Общая и биоорганическая химия\",\"2-16, 21\",\"Практика\"],[53,64,4,\"11.30\",\"14.00\",\"Биология\",\"2-16, 21\",\"Практика\"],[65,76,4,\"8.30\",\"11.00\",\"Биология\",\"2-16, 21\",\"Практика\"],[65,76,4,\"11.30\",\"14.00\",\"Общая и биоорганическая химия\",\"2-16, 21\",\"Практика\"],[77,78,4,\"16.30\",\"18.10\",\"Безопасность жизнедеятельности\",\"2-14, 21\",\"Практика\"],[53,54,4,\"16.30\",\"18.10\",\"Безопасность жизнедеятельности\",\"2-14, 21\",\"Практика\"],[53,78,4,\"14.30\",\"16.10\",\"Физическая культура и спорт\",\"2-15, 21\",\"Практика\"],[1,97,5,\"8.30\",\"10.10\",\"Коммуникативные навыки\",\"21\",\"Практика\"],[1,97,5,\"8.30\",\"10.10\",\"Коммуникативные навыки\",\"2-13\",\"Лекция\"],[1,97,5,\"10.30\",\"12.10\",\"Введение в специальность\",\"21\",\"Практика\"],[1,97,5,\"10.30\",\"12.10\",\"Введение в специальность\",\"2-16\",\"Лекция\"],[1,97,5,\"12.30\",\"14.10\",\"Анатомия человека\",\"2, 5, 8, 11, 14\",\"Лекция\"],[1,97,5,\"12.30\",\"14.10\",\"Общая и биоорганическая химия\",\"4, 7, 10, 13, 16\",\"Лекция\"],[1,97,5,\"12.30\",\"14.10\",\"Физика, математика\",\"3, 6, 9, 12, 15\",\"Лекция\"],[1,97,5,\"14.30\",\"16.10\",\"Биология\",\"2, 4, 6, 8, 10\",\"Лекция\"],[1,97,5,\"14.30\",\"16.10\",\"История медицины\",\"3, 5, 7, 9, 11-14\",\"Лекция\"],[1,97,5,\"16.30\",\"18.10\",\"Безопасность жизнедеятельности\",\"2-6\",\"Лекция\"],[1,97,5,\"16.30\",\"18.10\",\"Физическая культура и спорт\",\"7\",\"Лекция\"],[1,12,1,\"08:30\",\"11:00\",\"Физика, математика\",\"3-17,21\",\"Практика\"],[1,12,1,\"11:30\",\"14:00\",\"Анатомия человека\",\"3-17,21\",\"Практика\"],[13,26,1,\"08:30\",\"11:00\",\"Анатомия человека\",\"3-17,21\",\"Практика\"],[13,26,1,\"11:30\",\"14:00\",\"Физика, математика\",\"3-17,21\",\"Практика\"],[1,6,1,\"14:30\",\"16:10\",\"Коммуникативные навыки\",\"3-5\",\"Практика\"],[7,12,1,\"14:30\",\"16:10\",\"Коммуникативные навыки\",\"6-8\",\"Практика\"],[13,18,1,\"14:30\",\"16:10\",\"Коммуникативные навыки\",\"9-11\",\"Практика\"],[19,24,1,\"14:30\",\"16:10\",\"Коммуникативные навыки\",\"12-14\",\"Практика\"],[25,26,1,\"14:30\",\"16:10\",\"История медицины\",\"3,5,7,9,11,13,15,21\",\"Практика\"],[1,8,2,\"08:30\",\"10:10\",\"Латинский язык\",\"2-15,21\",\"Практика\"],[1,8,2,\"10:30\",\"12:10\",\"Иностранный язык\",\"2-15,21\",\"Практика\"],[9,16,2,\"08:30\",\"10:10\",\"Иностранный язык\",\"2-15,21\",\"Практика\"],[9,16,2,\"10:30\",\"12:10\",\"Латинский язык\",\"2-15,21\",\"Практика\"],[17,26,2,\"12:30\",\"14:10\",\"Иностранный язык\",\"2-15,21\",\"Практика\"],[17,24,2,\"14:30\",\"16:10\",\"Латинский язык\",\"2-15,21\",\"Практика\"],[25,26,2,\"14:30\",\"16:10\",\"Коммуникативные навыки\",\"2-4\",\"Практика\"],[1,12,3,\"08:30\",\"11:00\",\"Общая и биоорганическая химия\",\"2-9,11-17,21\",\"Практика\"],[1,12,3,\"11:30\",\"14:00\",\"Биология\",\"2-9,11-17,21\",\"Практика\"],[13,24,3,\"08:30\",\"11:00\",\"Биология\",\"2-9,11-17,21\",\"Практика\"],[13,24,3,\"11:30\",\"14:00\",\"Общая и биоорганическая химия\",\"2-9,11-17,21\",\"Практика\"],[25,26,3,\"14:30\",\"17:00\",\"Биология\",\"2-9,11-17,21\",\"Практика\"],[25,26,3,\"17:30\",\"20:00\",\"Общая и биоорганическая химия\",\"2-9,11-17,21\",\"Практика\"],[1,24,3,\"14:30\",\"16:10\",\"Физическая культура и спорт\",\"2-9,11-16,21\",\"Практика\"],[1,6,4,\"14:30\",\"16:10\",\"История медицины\",\"3,5,7,9,11,13,15,21\",\"Практика\"],[7,12,4,\"14:30\",\"16:10\",\"История медицины\",\"2,4,6,8,10,12,14,21\",\"Практика\"],[13,18,4,\"12:30\",\"14:10\",\"История медицины\",\"3,5,7,9,11,13,15,21\",\"Практика\"],[19,24,4,\"12:30\",\"14:10\",\"История медицины\",\"2,4,6,8,10,12,14,21\",\"Практика\"],[25,26,4,\"12:30\",\"14:10\",\"Физическая культура и спорт\",\"2-15,21\",\"Практика\"],[1,12,4,\"16:30\",\"18:10\",\"Безопасность жизнедеятельности\",\"2-14,21\",\"Практика\"],[13,26,4,\"14:30\",\"16:10\",\"Безопасность жизнедеятельности\",\"2-14,21\",\"Практика\"],[25,26,4,\"16:30\",\"18:10\",\"Латинский язык\",\"2-15,21\",\"Практика\"],[27,28,1,\"14:30\",\"16:10\",\"История медицины\",\"3,5,7,9,11,13,15,21\",\"Практика\"],[27,28,1,\"16:30\",\"18:10\",\"Безопасность жизнедеятельности\",\"3-15,21\",\"Практика\"],[29,40,1,\"08:30\",\"11:00\",\"Биология\",\"3-17,21\",\"Практика\"],[29,40,1,\"11:30\",\"14:00\",\"Общая и биоорганическая химия\",\"3-17,21\",\"Практика\"],[41,52,1,\"08:30\",\"11:00\",\"Общая и биоорганическая химия\",\"3-17,21\",\"Практика\"],[41,52,1,\"11:30\",\"14:00\",\"Биология\",\"3-17,21\",\"Практика\"],[29,52,1,\"14:30\",\"16:10\",\"Физическая культура и спорт\",\"3-16,21\",\"Практика\"],[45,45,1,\"16:30\",\"18:10\",\"Иностранный язык\",\"3-15,21\",\"Практика\"],[45,45,1,\"17:10\",\"18:50\",\"Иностранный язык\",\"16\",\"Практика\"],[46,52,1,\"16:30\",\"18:10\",\"Иностранный язык\",\"3-16,21\",\"Практика\"],[27,40,2,\"08:30\",\"11:00\",\"Физика, математика\",\"2-16,21\",\"Практика\"],[27,40,2,\"11:30\",\"14:00\",\"Анатомия человека\",\"2-16,21\",\"Практика\"],[41,52,2,\"08:30\",\"11:00\",\"Анатомия человека\",\"2-16,21\",\"Практика\"],[41,52,2,\"11:30\",\"14:00\",\"Физика, математика\",\"2-16,21\",\"Практика\"],[27,30,2,\"14:30\",\"16:10\",\"Коммуникативные навыки\",\"2-4\",\"Практика\"],[31,36,2,\"14:30\",\"16:10\",\"Коммуникативные навыки\",\"5-7\",\"Практика\"],[37,40,2,\"14:30\",\"16:10\",\"Коммуникативные навыки\",\"8-10\",\"Практика\"],[41,46,2,\"14:30\",\"16:10\",\"Коммуникативные навыки\",\"11-13\",\"Практика\"],[47,52,2,\"14:30\",\"16:10\",\"Коммуникативные навыки\",\"14-16\",\"Практика\"],[27,28,3,\"14:30\",\"17:00\",\"Биология\",\"2-9,11-17,21\",\"Практика\"],[27,28,3,\"17:30\",\"20:00\",\"Общая и биоорганическая химия\",\"2-9,11-17,21\",\"Практика\"],[29,34,3,\"12:30\",\"14:10\",\"История медицины\",\"3,5,7,9,11,13,15,21\",\"Практика\"],[35,40,3,\"12:30\",\"14:10\",\"История медицины\",\"2,4,6,8,14,16,21\",\"Практика\"],[41,46,3,\"14:30\",\"16:10\",\"История медицины\",\"3,5,7,9,11,13,15,21\",\"Практика\"],[47,52,3,\"14:30\",\"16:10\",\"История медицины\",\"2,4,6,8,14,16,21\",\"Практика\"],[29,40,3,\"14:30\",\"16:10\",\"Безопасность жизнедеятельности\",\"2-9,11-14,16,21\",\"Практика\"],[41,52,3,\"16:30\",\"18:10\",\"Безопасность жизнедеятельности\",\"2-9,11-14,16,21\",\"Практика\"],[27,36,4,\"08:30\",\"10:10\",\"Латинский язык\",\"2-15,21\",\"Практика\"],[27,36,4,\"10:30\",\"12:10\",\"Иностранный язык\",\"2-15,21\",\"Практика\"],[37,44,4,\"08:30\",\"10:10\",\"Иностранный язык\",\"2-15,21\",\"Практика\"],[37,44,4,\"10:30\",\"12:10\",\"Латинский язык\",\"2-15,21\",\"Практика\"],[45,52,4,\"12:30\",\"14:10\",\"Латинский язык\",\"2-15,21\",\"Практика\"],[27,28,4,\"12:30\",\"14:10\",\"Физическая культура и спорт\",\"2-15,21\",\"Практика\"],[79,79,1,\"10:20\",\"12:00\",\"История медицины\",\"3,5,7,9,11,13,15,21\",\"Практика\"],[80,82,1,\"10:20\",\"12:00\",\"История медицины\",\"4,6,8,10,12,14,16,21\",\"Практика\"],[83,88,1,\"12:30\",\"14:10\",\"История медицины\",\"3,5,7,9,11,13,15,21\",\"Практика\"],[89,94,1,\"12:30\",\"14:10\",\"История медицины\",\"4,6,8,10,12,14,16,21\",\"Практика\"],[95,97,1,\"14:30\",\"16:10\",\"История медицины\",\"3,5,7,9,11,13,15,21\",\"Практика\"],[79,82,1,\"12:30\",\"14:10\",\"Латинский язык\",\"3-16,21\",\"Практика\"],[79,82,1,\"14:30\",\"16:10\",\"Иностранный язык\",\"3-16,21\",\"Практика\"],[83,94,1,\"14:30\",\"16:10\",\"Безопасность жизнедеятельности\",\"3-15,21\",\"Практика\"],[95,97,1,\"16:30\",\"18:10\",\"Безопасность жизнедеятельности\",\"3-15,21\",\"Практика\"],[79,80,2,\"14:30\",\"17:00\",\"Общая и биоорганическая химия\",\"2-16,21\",\"Практика\"],[81,81,2,\"14:20\",\"16:50\",\"Общая и биоорганическая химия\",\"21\",\"Практика\"],[81,81,2,\"14:30\",\"17:00\",\"Общая и биоорганическая химия\",\"2-16\",\"Практика\"],[82,82,2,\"14:30\",\"17:00\",\"Общая и биоорганическая химия\",\"2-16,21\",\"Практика\"],[79,82,2,\"17:30\",\"20:00\",\"Биология\",\"2-16,21\",\"Практика\"],[83,94,2,\"08:30\",\"11:00\",\"Общая и биоорганическая химия\",\"2-16,21\",\"Практика\"],[83,94,2,\"11:30\",\"14:00\",\"Биология\",\"2-16,21\",\"Практика\"],[95,97,2,\"08:30\",\"11:00\",\"Биология\",\"2-16,21\",\"Практика\"],[95,97,2,\"11:30\",\"14:00\",\"Общая и биоорганическая химия\",\"2-16,21\",\"Практика\"],[83,97,2,\"14:30\",\"16:10\",\"Физическая культура и спорт\",\"2-15,21\",\"Практика\"],[79,82,3,\"14:30\",\"16:10\",\"Физическая культура и спорт\",\"2-9,11-16,21\",\"Практика\"],[79,82,3,\"16:30\",\"18:10\",\"Безопасность жизнедеятельности\",\"2-9,11-15,21\",\"Практика\"],[83,90,3,\"08:30\",\"10:10\",\"Иностранный язык\",\"2-9,11-16,21\",\"Практика\"],[83,90,3,\"10:30\",\"12:10\",\"Латинский язык\",\"2-9,11-16,21\",\"Практика\"],[91,97,3,\"08:30\",\"10:10\",\"Латинский язык\",\"2-9,11-16,21\",\"Практика\"],[91,97,3,\"10:30\",\"12:10\",\"Иностранный язык\",\"2-9,11-16,21\",\"Практика\"],[79,92,4,\"08:30\",\"11:00\",\"Физика, математика\",\"2-16,21\",\"Практика\"],[79,92,4,\"11:30\",\"14:00\",\"Анатомия человека\",\"2-16,21\",\"Практика\"],[93,97,4,\"08:30\",\"11:00\",\"Анатомия человека\",\"2-16,21\",\"Практика\"],[93,97,4,\"11:30\",\"14:00\",\"Физика, математика\",\"2-16,21\",\"Практика\"],[79,84,4,\"14:30\",\"16:10\",\"Коммуникативные навыки\",\"2-4\",\"Практика\"],[85,90,4,\"14:30\",\"16:10\",\"Коммуникативные навыки\",\"5-7\",\"Практика\"],[91,96,4,\"14:30\",\"16:10\",\"Коммуникативные навыки\",\"8-10\",\"Практика\"],[97,97,4,\"14:30\",\"16:10\",\"Коммуникативные навыки\",\"11-13\",\"Практика\"]]\nconst dentalTemplate=[[1,13,1,\"8.30\",\"10.10\",\"Анатомия человека\",\"3,5,7,9,11,13-15\",\"Лекция\"],[1,13,1,\"12.20\",\"14.00\",\"Физическая культура и спорт\",\"3-16,20\",\"Практика\"],[1,2,1,\"14.30\",\"17.00\",\"Биология\",\"3-17,20\",\"Практика\"],[3,4,1,\"14.30\",\"16.10\",\"Иностранный язык\",\"3-16,20\",\"Практика\"],[5,6,1,\"14.30\",\"17.00\",\"Биология\",\"3-17,20\",\"Практика\"],[7,10,1,\"14.30\",\"17.00\",\"Химия\",\"3-17,20\",\"Практика\"],[11,12,1,\"14.30\",\"17.00\",\"Латинский язык\",\"3-17,20\",\"Практика\"],[13,13,1,\"14.30\",\"16.10\",\"Иностранный язык\",\"3-16,20\",\"Практика\"],[1,13,1,\"18.30\",\"20.10\",\"Биология\",\"4,6,8,10-11\",\"Лекция\"],[1,13,1,\"18.30\",\"20.10\",\"Физическая культура и спорт\",\"12\",\"Лекция\"],[1,6,2,\"10.20\",\"12.00\",\"Биоэтика\",\"3,5,7,9,11,13,15,20\",\"Практика\"],[1,6,2,\"12.20\",\"15.40\",\"История России\",\"2-17\",\"Практика\"],[7,10,2,\"8.30\",\"11.50\",\"Анатомия человека\",\"2-15,20\",\"Практика\"],[7,10,2,\"12.20\",\"14.00\",\"Иностранный язык\",\"2-15,20\",\"Практика\"],[11,12,2,\"12.20\",\"14.00\",\"Медицинская информатика\",\"2-14,20\",\"Практика\"],[13,13,2,\"11.30\",\"14.00\",\"Биология\",\"2-16,20\",\"Практика\"],[11,13,2,\"14.30\",\"17.00\",\"Химия\",\"2-16,20\",\"Практика\"],[1,13,2,\"18.30\",\"20.10\",\"История России\",\"12-16\",\"Лекция\"],[1,13,2,\"18.30\",\"20.10\",\"Медицинская информатика\",\"3,5,7,9,11\",\"Лекция\"],[1,13,2,\"18.30\",\"20.10\",\"Физика, математика\",\"2,4,6,8,10\",\"Лекция\"],[1,2,3,\"8.30\",\"11.00\",\"Латинский язык\",\"2-9,11-17,20\",\"Практика\"],[3,4,3,\"8.30\",\"11.00\",\"Биология\",\"2-9,11-17,20\",\"Практика\"],[5,6,3,\"8.30\",\"11.00\",\"Физика, математика\",\"2-9,11-17,20\",\"Практика\"],[1,6,3,\"12.00\",\"13.40\",\"Медицинская информатика\",\"2-9,11-15,20\",\"Практика\"],[7,12,3,\"10.20\",\"12.00\",\"Биоэтика\",\"3,5,7,9,11,13,15,20\",\"Практика\"],[7,12,3,\"12.30\",\"15.50\",\"История России\",\"2-9,11-18\",\"Практика\"],[13,13,3,\"8.30\",\"11.00\",\"Физика, математика\",\"2-9,11-17,20\",\"Практика\"],[13,13,3,\"11.30\",\"14.50\",\"Анатомия человека\",\"2-9,11-16,20\",\"Практика\"],[1,13,3,\"18.30\",\"20.10\",\"История России\",\"2-9,11-18,20\",\"Лекция\"],[1,2,4,\"12.20\",\"14.00\",\"Иностранный язык\",\"2-15,20\",\"Практика\"],[3,4,4,\"8.30\",\"11.00\",\"Латинский язык\",\"2-16,20\",\"Практика\"],[5,6,4,\"12.20\",\"14.00\",\"Иностранный язык\",\"2-15,20\",\"Практика\"],[1,6,4,\"14.40\",\"18.00\",\"Анатомия человека\",\"2-15,20\",\"Практика\"],[7,8,4,\"8.30\",\"11.00\",\"Физика, математика\",\"2-16,20\",\"Практика\"],[7,8,4,\"12.00\",\"13.40\",\"Медицинская информатика\",\"2-14,20\",\"Практика\"],[9,10,4,\"8.30\",\"11.00\",\"Биология\",\"2-16,20\",\"Практика\"],[9,10,4,\"11.30\",\"14.00\",\"Физика, математика\",\"2-16,20\",\"Практика\"],[11,12,4,\"8.30\",\"11.00\",\"Физика, математика\",\"2-16,20\",\"Практика\"],[11,12,4,\"11.30\",\"14.00\",\"Биология\",\"2-16,20\",\"Практика\"],[13,13,4,\"10.20\",\"12.00\",\"Биоэтика\",\"3,5,7,9,11,13,15,20\",\"Практика\"],[13,13,4,\"12.30\",\"15.50\",\"История России\",\"2-17\",\"Практика\"],[1,13,4,\"18.30\",\"20.10\",\"Биоэтика\",\"2-5,7,9,11,13\",\"Лекция\"],[1,13,4,\"18.30\",\"20.10\",\"Химия\",\"6,8,10,12,14\",\"Лекция\"],[1,4,5,\"11.30\",\"14.00\",\"Физика, математика\",\"2-16,20\",\"Практика\"],[1,4,5,\"14.30\",\"17.00\",\"Химия\",\"2-16,20\",\"Практика\"],[5,6,5,\"8.30\",\"11.00\",\"Химия\",\"2-16,20\",\"Практика\"],[5,6,5,\"11.30\",\"14.00\",\"Латинский язык\",\"2-16,20\",\"Практика\"],[7,8,5,\"8.30\",\"11.00\",\"Латинский язык\",\"2-16,20\",\"Практика\"],[7,8,5,\"11.30\",\"14.00\",\"Биология\",\"2-16,20\",\"Практика\"],[9,10,5,\"8.30\",\"10.10\",\"Медицинская информатика\",\"2-14,20\",\"Практика\"],[9,10,5,\"11.30\",\"14.00\",\"Латинский язык\",\"2-16,20\",\"Практика\"],[11,12,5,\"8.30\",\"11.50\",\"Анатомия человека\",\"2-15,20\",\"Практика\"],[11,12,5,\"12.20\",\"14.00\",\"Иностранный язык\",\"2-15,20\",\"Практика\"],[13,13,5,\"14.20\",\"16.00\",\"Медицинская информатика\",\"2-14,20\",\"Практика\"],[13,13,5,\"16.30\",\"19.00\",\"Латинский язык\",\"2-16,20\",\"Практика\"]]\nconst streamOf=n=>n<=26?'А':n<=52?'Б':n<=78?'В':'Г'\nfunction streamLink(s){return btn('Открыть PDF РНИМУ · '+s,'pdf'+['A','B','V','G']['АБВГ'.indexOf(s)])}\nlet preset=''\nfunction pendingNames(){return [...new Set(lessons().filter(l=>l.importGroup).map(l=>l.name))].filter(n=>!subjects().some(s=>s.name.trim().toLowerCase()===n.toLowerCase()))}\nfunction pendingTiles(){let list=pendingNames();return list.length?'<h2>Из расписания</h2><small>Выбери предмет и укажи количество оценок и баллы по своей шкале.</small>'+list.map((n,i)=>tile(esc(n),'preset:'+i)).join(''):''}\nfunction openGroup(){return data.term===1?tile(p.group?'Расписание по группе · '+esc(p.group):'Выбрать свою группу','import'):''}\nfunction importView(){\nif(preview){\nlet v=preview\nreturn back()+'<h1>Проверка расписания</h1><section><b>'+esc(v.group)+' · '+v.ls.length+' пар</b><p>'+pretty(v.ls[0].date)+' — '+pretty(v.ls.at(-1).date)+'</p><p>'+esc(v.source)+'</p>'+(v.stream?streamLink(v.stream):'')+(v.warnings?'<p class=\"warn\">Не разобрано фрагментов · '+v.warnings+'. Проверь пропуски перед сохранением.</p>':'')+'<small>Сверь время и недели с оригиналом. Заменятся только ранее импортированные пары семестра '+data.term+', включая правки к ним. Пары, добавленные вручную, останутся. Группа в профиле обновится.</small>'+btn('Применить расписание','applyImport','primary')+btn('Выбрать заново','import')+'</section>'+v.ls.map(x=>'<section><small>'+pretty(x.date)+' · '+x.start+' – '+x.end+'</small><b>'+esc(x.name)+'</b><small>'+esc(x.type)+' '+esc(x.teacher)+'</small></section>').join('')}\nlet t=data.dates[data.term]||{}\nreturn back()+'<h1>Импорт расписания</h1><small>Семестр '+data.term+' · Обработка на iPhone</small><section>'+field('Номер группы','groupImport',p.group,'text','id=\"groupImport\" placeholder=\"1.1.65 или 4.1.01\"')+(data.term===1?'<small>Введи полный номер группы. Институт определится автоматически.</small><h2>Лечебное дело</h2><p>Институт клинической медицины · 1 курс</p><small>1.1.01–1.1.97 · потоки А, Б, В, Г<br>01.09.2026 — 22.01.2027</small><h2>Стоматология</h2><p>Институт стоматологии · 1 курс</p><small>4.1.01–4.1.13 · 01.09.2026 — 15.01.2027<br>Сессия с 18 по 23 января 2027 г.</small>'+btn('Загрузить расписание','builtIn','primary'):'<small>Для встроенного расписания выбери семестр 1.</small>')+'</section><p id=\"importError\" class=\"warn\"></p><details><summary>Загрузить другой PDF или CSV</summary><section><h2>Моя таблица</h2><small>Выбери текстовый PDF с сеткой, днями слева и группами сверху или CSV. Фото и сканы не подходят.</small><input type=\"file\" id=\"pickfile\" accept=\".pdf,.csv,.tsv,.txt,application/pdf,text/csv\">'+field('Начало семестра','from',t.start,'date','id=\"from\"')+field('Конец семестра','to',t.end,'date','id=\"to\"')+field('Выходные через запятую','skip','','text','id=\"skip\" placeholder=\"04.11.2026, 31.12.2026\"')+'<small>Первая неделя начинается в понедельник недели начала семестра. Даты и исключения сверь с документом.</small>'+btn('Проверить файл','checkFile','primary')+'<details><summary>Формат CSV</summary><p>UTF-8, разделитель — точка с запятой. Колонки по порядку — группа, день (Пн = 1), начало, конец, предмет, недели, тип и преподаватель. Для всех групп поставь *.</p><small>1.1.65;3;08:30;11:00;Анатомия;2-9,11-17,21;Практика;</small></details></section></details>'}\nfunction rusDate(x){let z=x.trim().split('.');if(z.length!==3)return '';let d=z.reverse().join('-');return /^\\d{4}-\\d\\d-\\d\\d$/.test(d)&&day(date(d))===d?d:''}\nasync function inspect(built){\nlet el=$('importError'),group=$('groupImport').value.trim(),term=data.term\ntry{\nif(!group||group==='*')throw Error('Введи номер группы.')\nlet start=$('from').value,end=$('to').value,skip=$('skip').value.split(',').filter(x=>x.trim()).map(rusDate),rows=[],warnings=0,source=''\nif(built){\nlet dental=/^4\\.1\\./.test(group.replace(/\\s/g,''))\nlet digits=group.replace(/\\s/g,'').match(/^(?:(?:1|4)\\.1\\.)?(\\d{1,2})$/)\nif(term!==1||!digits||+digits[1]<1||+digits[1]>(dental?13:97))throw Error('Введи номер группы 1.1.01–1.1.97 или 4.1.01–4.1.13.')\ngroup=(dental?'4.1.':'1.1.')+digits[1].padStart(2,'0')\nstart='2026-09-01';end=dental?'2027-01-15':'2027-01-22';skip=['2026-11-04','2026-12-31'];source=dental?'Институт стоматологии · 1 курс · осень 2026 · сессия 18–23 января 2027 г.':'ЛД · поток '+streamOf(Number(group.slice(-2)))+' · осень 2026'\nlet n=Number(group.split('.').pop())\nrows=(dental?dentalTemplate:template).filter(([a,b])=>n>=a&&n<=b).map(x=>[group,...x.slice(2)])\n}else{\nlet f=$('pickfile').files[0]\nif(!f)throw Error('Выбери файл расписания.')\nif(f.size>8000000)throw Error('Выбери файл до 8 МБ.')\nif(skip.includes(''))throw Error('Укажи исключения в формате ДД.ММ.ГГГГ.')\nsource=f.name;el.textContent='Читаю таблицу…'\nif(/\\.pdf$/i.test(f.name)||f.type==='application/pdf'){\nlet pages=await parsePDF(new Uint8Array(await f.arrayBuffer()))\nfor(let pg of pages){\nlet part=tableRows(pg,group)\nif(!part)continue\nlet title=pg.texts.map(q=>q.t).join(' ')\nlet dates=title.match(/начало\\s+семестра\\s*:?\\s*(\\d\\d\\.\\d\\d\\.\\d{4})[\\s\\S]{0,90}окончание\\s+семестра\\s*:?\\s*(\\d\\d\\.\\d\\d\\.\\d{4})/i)\nif(dates){start=start||rusDate(dates[1]);end=end||rusDate(dates[2])}\nrows.push(...part.out);warnings+=part.warnings\n}\nif(!rows.length)throw Error('Не удалось прочитать столбец группы. Проверь номер, текстовый слой и границы таблицы.')\n}else rows=csvRows(await f.text())\nif(!start||!end)throw Error('Укажи даты семестра из своей таблицы.')\n}\nlet ls=expand(rows,group,start,end,skip,term)\nif(el!==$('importError')||term!==data.term)return\npreview={ls,group,start,end,source,warnings,dental:built&&group.startsWith('4.1.'),stream:built&&group.startsWith('1.1.')?streamOf(Number(group.slice(-2))):''};render();window.scrollTo(0,0)\n}catch(e){el.textContent=(e.message||'Ошибка чтения')+' Расписание не изменено.';say('Проверь данные импорта')}}\nfunction applyImport(){\nif(!preview)return\nlet v=preview,kept=data.lessons.filter(l=>l.term!==data.term||!l.importGroup)\nlet signature=l=>[l.term,l.date,l.start,l.end,l.name.trim().toLowerCase()].join('|')\nlet manual=new Set(kept.map(signature))\ndata.lessons=kept.concat(v.ls.filter(l=>!manual.has(signature(l))))\ndata.dates[data.term]={start:v.start,end:v.end}\nif(v.dental)Object.assign(p,{stream:'',year:'1',institute:'Институт стоматологии',specialty:'Стоматология'})\nelse if(v.stream)Object.assign(p,{stream:v.stream,year:'1',institute:'Институт клинической медицины',specialty:'Лечебное дело'})\nelse if(p.group!==v.group)p.stream=''\np.group=v.group;preview=null;save();jump(2);week=today()>=v.start&&today()<=v.end?today():v.ls[0].date;render()\n}\n\nfunction subjectKey(x){\nlet n=String(x||'').toLowerCase().replace(/ё/g,'е').replace(/[^а-яa-z0-9]+/g,' ').trim()\nreturn ({'анатомия человека':'анатомия','физика математика':'физика','иностранный язык':'английский язык','латынь':'латинский язык','физическая культура и спорт':'физкультура','физическая культура':'физкультура','безопасность жизнедеятельности':'бжд','общая и биоорганическая химия':'химия'})[n]||n\n}\nfunction teacherKey(date,start,name){return JSON.stringify([date,start,subjectKey(name)])}\nfunction teacherScope(d){return JSON.stringify([d.profile.group,d.profile.name||'',d.profile.book||'',d.lk?.owner||''])}\nfunction teacherOf(l){\nif(l.teacher)return l.teacher\nif(!l.date||!l.start)return ''\nif(l.importGroup&&p.group&&l.importGroup!==p.group)return ''\nconst key=teacherKey(l.date,l.start,l.name)\nconst recent=data.weekTeachers?.[data.term]?.[key]\nif(recent&&recent.group===p.group&&recent.scope===teacherScope(data))return recent.name\nconst saved=data.lk?.teachers?.[data.term]?.[key]\nif(saved&&saved.group===(p.group||''))return saved.name\nconst people=new Set()\nfor(let s of officialList()){\nif(subjectKey(s.name)!==subjectKey(l.name))continue\nfor(let r of s.rows)if(r.date===l.date&&r.time===l.start&&r.person)people.add(r.person)\n}\nreturn people.size===1?[...people][0]:''\n}\nlet sync=null\nconst refresh=$('refreshAll'),statusBox=$('syncStatus')\nfunction syncLabel(t){statusBox.textContent=t;statusBox.hidden=!t}\nfunction endSync(t){\n sync=null;refresh.textContent='Обновить';refresh.setAttribute('aria-label','Обновить оценки и преподавателей')\n syncLabel(t)\n}\nfunction cancelSync(t='Остановлено. Загруженные данные сохранены.'){\n if(!sync)return\n const token=sync.token;endSync(t);send('cancel'+token)\n}\nrefresh.onclick=()=>{\n if(sync)return cancelSync('Обновление остановлено')\n let d=tab===2?week:today(),monday=add(d,-((date(d).getDay()+6)%7))\n const token=String(Date.now())\n sync={token,term:data.term,target:Date.parse(monday),scope:teacherScope(data),people:new Map(),names:new Set(),loaded:new Set()}\n refresh.textContent='Отменить';refresh.setAttribute('aria-label','Отменить обновление')\n syncLabel('Оценки и преподаватели · подключаюсь к ЛК…')\n function begin(){\n if(sync?.token!==token)return\n if(busy||pending)return setTimeout(begin,200)\n send('refresh'+token+'x'+sync.term+'x'+sync.target)\n }\n begin()\n}\nwindow.syncEvent=a=>{\n const j=sync\n if(!j||j.token!==a.token)return 'stop'\n if(j.term!==data.term||j.scope!==teacherScope(data)){endSync('Профиль или семестр изменён. Обновление остановлено.');return 'stop'}\n if(a.message){syncLabel(a.message+(a.message.includes('повтор через')?' · получено предметов '+j.loaded.size+', пар с ФИО '+j.people.size:''));return 'live'}\n if(a.stop){endSync(a.stop);return 'stop'}\n if(a.finish){\n if(busy||pending)return 'wait'\n if($('state').textContent==='Не сохранено'){endSync('Проверь свободное место на iPhone. Нажми «Не сохранено» для повтора записи.');return 'stop'}\n setTimeout(()=>checkDaily(true),350);endSync('Обновлено · предметов '+j.loaded.size+' · '+(a.skip||'ФИО для '+j.people.size+' пар'))\n return 'done'\n }\n if(!a.owner||data.lk&&data.lk.owner!==a.owner||String(p.book||'').trim()&&String(p.book).trim()!==a.owner){endSync('Проверь аккаунт РНИМУ в профиле.');return 'stop'}\n let changed=false,complete=false\n if(a.records){\n const prev=officialList(),items=[]\n for(const name of a.names||[])j.names.add(name)\n for(const r of a.records){\n j.names.add(r.name)\n let item\n try{item=fromRecord(r,prev.find(x=>x.name===r.name))}catch(_){}\n if(item&&!items.some(x=>x.name===item.name)){items.push(item);j.loaded.add(item.name)}\n }\n if(items.length){\n data.lk=data.lk||{owner:a.owner,terms:{}}\n const merged=new Map(prev.map(x=>[x.name,x]))\n items.forEach(x=>merged.set(x.name,x))\n data.lk.terms[data.term]=Array.from(merged.values())\n if(!page||!['detail','subject'].includes(page))official=true\n changed=true\n }\n complete=a.full&&j.names.size>0&&[...j.names].every(n=>j.loaded.has(n))\n }\n if(a.people){\n const matches=new Map()\n for(const x of a.people){\n if(!x.person||x.date<j.target||x.date>=j.target+604800000)continue\n const key=teacherKey(new Date(x.date).toISOString().slice(0,10),x.a,x.name)\n if(!matches.has(key))matches.set(key,new Set())\n matches.get(key).add(x.person)\n }\n const need=new Set()\n for(const l of lessons()){\n const stamp=Date.parse(l.date)\n if(!(stamp>=j.target&&stamp<j.target+604800000)||l.teacher||l.importGroup&&l.importGroup!==p.group)continue\n const key=teacherKey(l.date,l.start,l.name),who=matches.get(key)\n need.add(key)\n if(who?.size===1)j.people.set(key,[...who][0])\n }\n if(j.people.size){\n data.lk=data.lk||{owner:a.owner,terms:{}}\n data.weekTeachers=data.weekTeachers||{}\n let entries=data.weekTeachers[data.term]||(data.weekTeachers[data.term]={})\n for(const [key,name] of j.people)entries[key]={name,group:p.group,scope:teacherScope(data)}\n changed=true\n }\n complete=[...need].every(k=>j.people.has(k))\n }\n if(changed){\n j.scope=teacherScope(data);save()\n if((!page||page==='detail')&&!document.querySelector('[data-confirm]')){if(page==='detail'&&official)remember();render()}\n }\n return complete?'done':'retry'\n}\nfunction weekNav(a){\n const b=add(a,6),start=date(a),end=date(b),months='января февраля марта апреля мая июня июля августа сентября октября ноября декабря'.split(' ')\n const sameMonth=start.getMonth()===end.getMonth(),year=start.getFullYear(),last=end.getFullYear()\n const span=start.getDate()+(sameMonth?'–':' '+months[start.getMonth()]+' – ')+end.getDate()+' '+months[end.getMonth()]\n const current=a<=today()&&today()<=b\n const hint=(year===last?year:year+'–'+last)+' · '+(current?'Эта неделя':'К текущей неделе')\n return '<div class=\"weekNav\"><button type=\"button\" aria-label=\"Предыдущая неделя\" data-a=\"prev\">‹</button><button type=\"button\" data-a=\"today\" aria-label=\"'+span+', '+hint+'\"><b aria-live=\"polite\">'+span+'</b><small>'+hint+'</small></button><button type=\"button\" aria-label=\"Следующая неделя\" data-a=\"next\">›</button></div>'\n}\n\nfunction schedule(){\nlet a=add(week,-((date(week).getDay()+6)%7)),items=lessons()\nreturn '<h1>Расписание</h1>'+btn(data.term===1?'Выбрать группу или файл':'Импорт расписания','import','primary')+(data.term===1&&p.group?.startsWith('4.1.')&&data.dates[1]?.end==='2027-01-15'?'<section><b>Стоматология · '+esc(p.group)+'</b><small>Семестр до 15 января 2027 г. · Сессия 18–23 января</small></section>':'')+(data.term===1&&p.stream&&'АБВГ'.split('').includes(p.stream)?streamLink(p.stream):'')+btn('＋ Добавить занятие','lesson','tile')+term()+weekNav(a)+Array.from({length:7},(_,i)=>{let d=add(a,i),ls=items.filter(x=>x.date===d);return '<h2>'+(d===today()?'Сегодня · ':'')+pretty(d)+'</h2>'+(ls.map(l=>tile('<small>'+l.start+' – '+l.end+' · '+esc(l.type)+'</small>'+esc(l.name)+'<small>'+esc(teacherOf(l))+' '+esc(l.topic)+'</small>','lesson:'+l.id)).join('')||'<small>Пар нет</small>')+btn('Тесты за день','tests:'+d)}).join('')}\nfunction lessonForm(){\nlet l=lessons().find(x=>x.id===id)||{}\nreturn back()+'<h1>Занятие</h1>'+form('lessonForm',(subjects().length?sel('Выбрать предмет','pick','',[['','Своё название'],...subjects().map(x=>[x.name,x.name])]):'')+field('Название','name',l.name,'text','required')+field('Дата','date',l.date||week,'date','required')+grid(field('Начало','start',l.start||'08:30','time','required'),field('Конец','end',l.end||'10:00','time','required'))+sel('Тип','type',l.type,['Практика','Лекция','Коллоквиум','Семинар','Зачёт','Экзамен','Другое'].map(x=>[x,x]))+(!l.teacher&&teacherOf(l)?'<small>По данным ЛК · '+esc(teacherOf(l))+'</small>':'')+field('Преподаватель','teacher',l.teacher)+field('Тема','topic',l.topic)+sel('Прогресс семестра','progressChoice',l.progressChoice||'auto',[['auto',finalSlot(l)?'Авто · зачётная неделя':'Автоматически'],['include','Учитывать как занятие'],['skip','Не учитывать']])+(!id?sel('Повтор','repeat',0,[[0,'Один раз'],[7,'Каждую неделю'],[14,'Через неделю']])+field('Повторять до','until',data.dates[data.term]?.end,'date'):''))+(id?btn('Удалить эту пару','deleteLesson','warn'):'')}\nfunction subjectForm(){\nlet s=current()||{name:preset,rows:[],scales:[[],[]]}\nreturn back()+'<h1>'+(id?'Настройки предмета':'Новый предмет')+'</h1>'+form('subjectForm',field('Предмет','name',s.name,'text','required')+num('Максимум за семестр','max',s.max||1000,1)+[0,1].map(k=>'<h2>'+(k?'Коллоквиумы':'Обычные занятия')+'</h2>'+num('Количество','n'+k,s.rows.filter(r=>r.k===k).length,0,200)+'<small>Сколько баллов даёт каждая оценка? Если занятий этого типа нет, оставь нули.</small>'+grid(...[2,3,4,5].map((g,i)=>num('За «'+g+'»','w'+k+g,s.scales[k][i]??0)))).join(''))+(id?btn('Удалить предмет и оценки','deleteSubject','warn'):'')}\nlet official=!!data.lk?.terms?.[data.term]\nconst officialList=()=>data.lk?.terms?.[data.term]||[]\n\nfunction fromRecord(r,old){\nif(!r?.name||!Array.isArray(r.lessons)||r.incomplete)return null\nlet rows=[],scales=null\nif(r.scale?.grades?.length===4&&r.scale.grades.every(pair=>pair?.length===2&&pair.every(Number.isFinite)))scales=[0,1].map(k=>r.scale.grades.map(pair=>pair[k]))\nlet max=Number.isFinite(r.score)&&r.max>0?r.max:0\nlet keys=new Set()\nfor(let x of r.lessons){\nif(!Array.isArray(x)||x[4]===-1&&!x[1])continue\nlet date=x[0].split('.').reverse().join('-'),k=+(x[4]===1),grade=[2,3,4,5].includes(x[1])?x[1]:0\nlet key=JSON.stringify([date,x[2],k,x[7],x[9]])\nif(keys.has(key))continue\nkeys.add(key)\nlet prior=old?.rows.find(y=>y.key===key)\nif(prior?.grade&&!grade)return null\nrows.push({key,date,k,grade,person:x[3]||prior?.person||'',guess:grade||x[13]?0:prior?.guess||0,title:x[7],time:x[2],points:x[10],unknown:!!x[13]||(!grade&&x[10]>0)})\n}\nlet importedScore=r.score\nif(!max&&r.scale?.limits?.[2]>0&&rows.length&&rows.every(y=>!y.unknown&&(!y.grade||Number.isFinite(y.points)||scales?.[y.k]?.[3]>0))){\nmax=r.scale.limits[2];importedScore=rows.reduce((sum,y)=>sum+(y.grade?(y.points??scales[y.k][y.grade-2]):0),0)\n}\nif(!rows.length&&!max||old&&(old.max&&!max||old.rows.some(y=>y.grade&&!keys.has(y.key))||old.rows.filter(q=>!q.extra).length>rows.length))return null\nif(old&&old.rows.filter(q=>!q.extra).length===rows.length&&old.rows.every(q=>q.extra||keys.has(q.key)))rows.push(...old.rows.filter(q=>q.extra))\nreturn {personal:old?.personal,limits:r.scale?.limits?.slice(0,2)||old?.limits,complete:r.scale?.limits?.slice(0,2).every((n,k)=>rows.filter(r=>r.k===k).length===n)||false,id:old?.id||uid(),name:r.name,rows,scales:scales||old?.scales||null,max,score:max?importedScore:0,at:Date.now(),official:true}\n}\nfunction manageLK(a){\n\nif(a==='forgetLK')return ask('Удалить загруженные ФИО, оценки ЛК и их прогнозы за все семестры с этого устройства? Ручные записи сохранятся. Сессия на сайте останется открытой.',()=>{cancelSync('');delete data.lk;delete data.weekTeachers;official=false;mode=0;save();render()})\nofficial=a==='sourceLK';mode=0;render()\n}\nfunction rules(s){\nconst name=s.name.toLowerCase().replace(/ё/g,'е').replace(/[^а-яa-z0-9]+/g,' ').trim()\nconst ref=[\n [/^(?:английский язык|иностранный язык(?: английский(?: язык)?)?)$/,4,2,500,[13,25,38],[59,117,176]],\n [/^биология$/,9,3,705,[7,14,21],[59,117,176]],\n [/^физика(?: математика)?$/,31,2,1000,[4,7,10],[117,234,351]],\n [/^анатомия(?: человека)?$/,13,2,302,[3,6,8],[34,67,101]],\n [/^коммуникативные навыки$/,2,1,1000,[50,100,150],[234,467,701]],\n [/^история медицины$/,10,1,1000,[10,20,30],[234,467,701]],\n [/^латинский язык$/,22,2,507,[3,5,8],[59,117,176]],\n [/^(?:бжд|безопасность жизнедеятельности)$/,15,2,1000,[7,14,21],[117,234,351]],\n [/^(?:химия|общая и биоорганическая химия)$/,29,3,508,[2,4,6],[39,78,117]],\n [/^(?:физическая культура(?: и спорт)?|физкультура)$/,12,2,1000,[9,17,26],[117,234,351]],\n [/^введение в специальность$/,0,1,1000,[0,0,0],[334,667,1000]]\n ].find(x=>x[0].test(name)&&data.term===1&&x[3]===s.max)\nconst dental=String(p.group||'').startsWith('4.1.')||/стомат/i.test((p.institute||'')+' '+(p.specialty||''))\nconst known=(!dental&&ref&&(!s.limits||s.limits.every((x,i)=>x===ref[i+1])))?ref:null\nconst counts=s.limits||(known?[known[1],known[2]]:null)\nconst size=[0,1].map(k=>Math.max(counts?.[k]||0,s.rows.filter(r=>r.k===k).length))\nconst base=s.max?s.score:s.personal?.base,max=s.max||s.personal?.max\nlet estimated=false,usedRef=false,usedCustom=false\nfunction valid(a){return Array.isArray(a)&&a.length===4&&a[3]>0&&a.every((x,i)=>Number.isFinite(x)&&x>=0&&(!i||x>=a[i-1]))}\nconst official=[0,1].every(k=>valid(s.scales?.[k])||(!size[k]&&s.limits?.[k]===0))\nconst scales=size.map((n,k)=>{\n if(valid(s.scales?.[k]))return s.scales[k]\n if(valid(s.personal?.scales?.[k])){usedCustom=true;return s.personal.scales[k]}\n if(!n)return [0,0,0,0]\n if(known&&known[k+4][2]>0&&s.rows.filter(r=>!r.extra&&r.k===k).length<=known[k+1]&&(!s.limits||s.limits.every((x,i)=>x===known[i+1]))){usedRef=true;return [0,...known[k+4]]}\n estimated=true\n const earned=s.rows.filter(r=>r.k===k&&r.grade>2&&r.points>0)\n const high=earned.length?earned.reduce((sum,r)=>sum+3*r.points/(r.grade-2),0)/earned.length:(max||0)*(size[1-k]?(k?0.7:0.3):1)/n\n return [0,1,2,3].map(i=>{let samples=earned.filter(r=>r.grade===i+2);return samples.length?samples[0].points:Math.round(high*i/3)})\n})\nconst source=estimated?'Примерная шкала':usedCustom?'Своя шкала':usedRef?'Справочная шкала · 1 семестр':'Шкала ЛК'\nreturn {scales,base,max,source,counts,official,estimated,ok:!!(max&&Number.isFinite(base)&&size.every((n,k)=>!n||scales[k][3]>0))}}\n\nconst forecastDay=()=>new Date(Date.now()+10800000).toISOString().slice(0,10)\nfunction dated(r){return /^\\d{4}-\\d\\d-\\d\\d$/.test(r.date)&&Number.isFinite(Date.parse(r.date))&&new Date(r.date).toISOString().slice(0,10)===r.date}\nfunction editable(r){return !!r&&!r.grade&&!r.unknown&&dated(r)&&r.date>=forecastDay()}\nfunction gradeFor(r,forecast){return r.grade||(forecast&&editable(r)?r.guess||0:0)}\nfunction lockedReason(r){return r.grade?'Выставлено':!dated(r)?'Укажи дату в «Моих оценках»':'Дата прошла'}\nfunction offCalc(s,forecast){\nconst {base,max,scales,ok,counts,estimated}=rules(s)\nlet total=base,ceiling=base,fail=false,full=ok&&(s.complete||counts?.every((n,k)=>s.rows.filter(r=>r.k===k).length===n))\nfor(let r of s.rows){let g=gradeFor(r,forecast)\nif(r.k&&g===2)fail=true\nif(r.unknown||!r.grade&&!dated(r))full=false\nif(ok&&editable(r)){let delta=g?scales[r.k][g-2]:0;total+=delta;ceiling+=g?delta:Math.max(...scales[r.k])}}\nreturn {total,base,max,estimate:estimated&&forecast&&total!==base,bad:fail||!estimated&&full&&ceiling*100<max*60,percent:max&&Number.isFinite(total)?(estimated&&forecast&&total!==base?'≈ ':'')+(100*total/max).toFixed(2).replace('.',',')+'%':'Нет рейтинга'}\n}\nfunction pointsTable(v){\nreturn '<section><b>Баллы за одну оценку</b><small>'+v.source+'</small><table style=\"width:100%;text-align:center;font-size:14px;margin:12px 0;border-spacing:0 6px\"><thead><tr><th style=\"text-align:left\">Оценка</th><th>Занятие</th><th>Коллоквиум</th></tr></thead><tbody>'+[5,4,3,2].map(g=>'<tr><th style=\"text-align:left\">'+g+'</th>'+[0,1].map(k=>'<td>'+(v.scales[k][3]>0?v.scales[k][g-2]:'—')+'</td>').join('')+'</tr>').join('')+'</tbody></table>'+(v.estimated?'<small>Это оценка по имеющимся баллам. За 3 и 4 принимается примерно треть и две трети баллов за 5. Если примеров нет, в прогнозе 30% баллов отведено занятиям и 70% коллоквиумам, при одном виде работ — 100%. Уточни шкалу в ЛК в разделе «Справка».</small>':'')+'</section>'}\nfunction scaleForm(s){\nlet v=rules(s)\nif(v.official&&s.max)return ''\nreturn '<details '+(!v.ok?'open':'')+'><summary>'+ (v.ok?'Указать точные баллы':'Указать баллы для прогноза')+'</summary>'+form('pointsForm',(!s.max?grid(num('Уже набрано','base',v.base??''),num('Максимум','max',v.max??'',1)):'')+(v.official?'':[0,1].map(k=>'<h2>'+(k?'Коллоквиум':'Занятие')+'</h2>'+grid(...[2,3,4,5].map((g,i)=>num('За «'+g+'»','w'+k+g,v.estimated&&(s.rows.some(r=>r.k===k)||v.counts?.[k])&&i&&!s.scales?.[k]?.[3]&&!s.personal?.scales?.[k]?.[3]?'':v.scales?.[k]?.[i]??0)))).join('')) )+'</details>'\n}\nfunction offRows(s){\nlet v=rules(s),n=[0,0],ready=s.rows.filter(editable).length\nlet top='<section><small>Из ЛК · '+new Date(s.at).toLocaleString('ru-RU')+'</small>'\nif(!mode)top+='<p>Выставленные оценки заблокированы.</p>'+btn('Попробовать другие оценки','forecast','primary')\nelse top+='<b>'+v.source+'</b><p>Свободных оценок · '+ready+'</p><small>Доступны занятия с сегодняшней даты без оценки. Чтобы убрать прогноз, нажми оценку ещё раз. В личном кабинете ничего не изменится.</small>'+scaleForm(s)\nlet rows=s.rows.map((r,i)=>{\nlet num=++n[r.k],g=gradeFor(r,mode),can=mode&&editable(r)\nif(!mode&&r.extra)return ''\nlet points=g&&v.scales?v.scales[r.k][g-2]:null\nreturn '<section id=\"work'+i+'\"><div class=\"row\"><b>'+(r.k?'Коллоквиум ':'Занятие ')+num+'</b><small>'+ (r.extra?'Доп. прогноз · '+pretty(r.date):pretty(r.date)+' '+esc(r.time))+'</small></div><p>'+esc(r.title)+'</p><small>'+esc(teacherOf({date:r.date,start:r.time,name:s.name})||r.person||'')+'</small>'+(r.grade?'<b class=\"'+(Number(r.grade)===2?'lowGrade':'')+'\">🔒 '+r.grade+' · ЛК</b>':r.unknown?'🔒 Уточни результат в ЛК':r.extra&&!dated(r)?field('Дата работы','extraDate'+i,'','date','min=\"'+forecastDay()+'\"'):!editable(r)?'<small>🔒 '+(dated(r)?'Дата прошла · Без оценки':'Нет даты в ЛК')+'</small>':can?'<div class=\"row\">'+[2,3,4,5].map(x=>btn(x+(v.scales[r.k][3]?'<small>+'+v.scales[r.k][x-2]+'</small>':''),'grade:'+i+':'+x,g===x?'on':'')).join('')+'</div><small>'+(g?'Прогноз · '+g+(points!=null?' · +'+points+' б.':' · укажи шкалу'):'Выбери оценку')+'</small>':btn('Добавить прогноз','try:'+i))+(r.points!=null&&r.grade?' · '+esc(r.points)+' б.':'')+(r.extra?btn('Удалить строку','drop:'+i,'warn'):'')+'</section>'})\nlet all=mode?[...rows.filter((_,i)=>editable(s.rows[i])||s.rows[i].extra&&!dated(s.rows[i])),...rows.filter((_,i)=>!editable(s.rows[i])&&!(s.rows[i].extra&&!dated(s.rows[i])))]:rows\nlet more=mode?'<section><b>Занятия нет в ЛК?</b><small>Добавь только недостающую работу. При изменении списка работ из ЛК дополнительные строки сбросятся.</small>'+grid(btn('＋ Занятие','extra:0'),btn('＋ Коллоквиум','extra:1'))+'</section>':''\nreturn top+'</section>'+pointsTable(v)+more+all.join('')+(mode?grid(btn('Сбросить прогноз','reset','tile'),btn('Отменить правки','undo','tile')):'')+back()\n}\nfunction focusRow(i){let row=$('work'+i);if(row&&row.getBoundingClientRect)window.scrollBy(0,row.getBoundingClientRect().top-$('idx').getBoundingClientRect().bottom-12)}\nfunction calc(s,forecast){\nif(s.official)return offCalc(s,forecast)\nlet base=0,total=0,ceiling=0,fail=false\nfor(let r of s.rows){let scale=s.scales[r.k],g=gradeFor(r,forecast),v=g?scale[g-2]:0\nif(r.grade)base+=v;total+=v;ceiling+=g?v:!dated(r)||editable(r)?Math.max(...scale):0;if(r.k&&g===2)fail=true}\nreturn {base,total,percent:(total*100/s.max).toFixed(2).replace('.',',')+'%',bad:fail||ceiling*100<s.max*60}}\nfunction cabinet(){\nreturn '<h1>Успеваемость</h1>'+term()+(officialList().length?'<section class=\"row\">'+btn('РНИМУ','sourceLK',official?'on':'')+btn('Вручную','manualLK',official?'':'on')+'</section>':'')+(!official?btn('＋ Добавить предмет','subject','primary'):'')+tabs()+((official?officialList():subjects()).map(s=>{let v=calc(s,mode);return tile(esc(s.name)+'<small>'+((v.max||s.max)?v.total+' / '+(v.max||s.max)+' баллов':'Только оценки')+(v.bad?' · Без автомата':'')+'</small>','detail:'+s.id,'<span class=\"rating '+(v.bad?'warn':'')+'\">'+v.percent+'</span>')}).join('')||(pendingNames().length?'':'<section>Добавь первый предмет и укажи, сколько баллов приносит каждая оценка.</section>'))+(official?'':pendingTiles())}\nfunction tabs(){return '<section class=\"row\">'+btn('Мои оценки','actual',mode?'':'on')+btn('Мой расчёт','forecast',mode?'on':'')+'</section>'}\nfunction detail(){\nlet s=current(),v=calc(s,mode),maximum=s.official?v.max:s.max\nreturn back()+'<h1>'+esc(s.name)+'</h1>'+tabs()+'<section id=\"idx\" class=\"hero\"><small>'+(mode?(s.official&&!rules(s).ok?'Укажи баллы ниже':(v.estimate?'Примерно · +':'Прогноз · +')+(v.total-v.base)+' б.'):'Мои оценки')+'</small><div class=\"row\"><strong class=\"'+(v.bad?'warn':'')+'\">'+v.percent+'</strong><b>'+(maximum?v.total+' / '+maximum+' б.':'')+'</b></div>'+(maximum?track(100*v.total/maximum):'')+(v.bad?'<b class=\"warn\">Без автомата</b>':'')+'</section>'+(s.official?offRows(s):pointsTable({scales:s.scales,source:'Своя шкала'})+'<small>'+(mode?'Доступны занятия без оценки с сегодняшней даты. Даты указываются в «Моих оценках».':'Выбери оценку. Повторное нажатие снимает её. Даты можно ввести вручную.')+'</small>'+btn('Настроить предмет','subject:'+s.id,'tile')+[0,1].map(k=>{let n=0;return s.rows.map((r,i)=>{\nif(r.k!==k)return ''\nlet lock=mode&&!editable(r),g=gradeFor(r,mode)\nreturn '<section><b>'+(k?'Коллоквиум ':'Занятие ')+(++n)+'</b>'+(mode?'<small>'+pretty(r.date)+(lock?' · 🔒 '+lockedReason(r):g?' · Прогноз':'')+'</small>':field('Дата','d'+i,r.date,'date'))+'<div class=\"row\">'+[2,3,4,5].map(x=>'<button '+(lock?'disabled':'')+' class=\"'+(x===g?'on':'')+'\" data-a=\"grade:'+i+':'+x+'\">'+x+'<small>+'+s.scales[k][x-2]+'</small></button>').join('')+'</div><small>'+(g?s.scales[k][g-2]+' б.':'Без оценки')+'</small></section>'}).join('')}).join('')+(mode?grid(btn('Сбросить прогноз','reset','tile'),btn('Отменить правки','undo','tile')):'')+back())}\nlet bulletin=''\nfunction paintNotice(){\nconst bar=$('campusNews')\nif(!bar)return\nbar.hidden=!bulletin\nif(!bulletin){bar.textContent='';return}\nbar.innerHTML='<svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 9h5l11-5v15L8 14H3zM8 9v5l2 6H6l-2-6M22 10v3\"/></svg><span class=\"newsWindow\"><span class=\"newsLine\"></span></span>'\nlet line=bar.querySelector('.newsLine')\nline.textContent=bulletin\nbar.setAttribute('aria-expanded','false')\nbar.classList.remove('unfold')\nconst size=bar.querySelector('.newsWindow').clientWidth\nline.style.setProperty('--travel',size+'px')\nline.style.animationDuration=Math.max(9,(size+line.scrollWidth)/40)+'s'\nbar.onclick=()=>{let open=bar.classList.toggle('unfold');bar.setAttribute('aria-expanded',String(open))}\n}\nwindow.campusNotice=value=>{if(typeof value==='string'&&value!==bulletin){bulletin=value;paintNotice()}}\nlet homeTests=[],homeKey='',homeToken=0,homeLast=0,homePending=false\nconst testKey=()=>JSON.stringify([today(),teacherScope(data),data.term])\nfunction testCard(){\n if(homeKey!==testKey()||!homeTests.length)return ''\n return '<section class=\"dayTests\"><b>Тесты на сегодня</b>'+homeTests.map((r,i)=>btn('<span>'+esc(r.name)+'</span><span aria-hidden=\"true\">↗</span>','daily:'+i)).join('')+'</section>'\n}\nfunction paintTests(){const box=$('dayTests');if(box)box.innerHTML=testCard()}\nfunction checkDaily(force=false){\n const key=testKey()\n if(key!==homeKey){homeKey=key;homeTests=[];homeLast=homeToken=0;paintTests()}\n if(!data.lk?.owner&&!String(p.book||'').trim())return\n if(force)homePending=true\n if(busy||pending||sync||page==='tests')return\n if(!homePending&&Date.now()-homeLast<300000)return\n homePending=false;homeLast=homeToken=Date.now()\n send('daily'+homeToken+'x'+Date.parse(today()))\n}\nwindow.dailyResult=r=>{\n if(r.token!==homeToken||homeKey!==testKey())return\n if(r.mismatch||!r.error)homeTests=r.mismatch?[]:r.rows\n if(r.error)homeLast=Date.now()-240000\n paintTests()\n}\nfunction startTest(r){\n const id=r?.url?.split('/').pop()\n if(id)send('testopen'+id)\n}\nlet testDay=today(),testRows=[],testStatus='',testToken=0;\nfunction loadTests(){testRows=[];testStatus='Загружаю тесты из ЛК…';testToken=Date.now();render();send('tests'+testToken+'x'+Date.parse(testDay))}\nwindow.testsResult=r=>{if(r.token!==testToken)return;testRows=r.rows||[];testStatus=r.error||(!testRows.length?'На выбранную дату тестов нет':'');if(page==='tests')render()}\nfunction testsView(){return back()+'<h1>Тесты на сегодня</h1><section>'+field('Дата','testDay',testDay,'date')+btn('Сегодня','testToday')+btn('Обновить','testRefresh')+'</section>'+ (testStatus?'<section>'+esc(testStatus)+'</section>':'')+testRows.map((r,i)=>tile(esc(r.name),'testOpen:'+i)).join('')}\nfunction render(){\ntheme()\nroot.innerHTML=page==='tests'?testsView():preferences.includes(page)?settings():page==='import'?importView():page==='subject'?subjectForm():page==='detail'?detail():page==='lesson'?lessonForm():tab===3?profile():tab===2?schedule():tab===1?cabinet():(dopamine()?'<h1 class=\"hello\" id=\"hello\">'+hello()+'</h1>':'')+'<small id=\"homeDate\">'+homeDate()+'</small>'+'<button type=\"button\" id=\"campusNews\" hidden></button>'+(p.group?'':openGroup())+'<div id=\"next\">'+next()+'</div>'+(dopamine()?tile('QR-пропуск<small>тыкни на входе</small>','qr','🎟️'):'<h2>Быстрый доступ</h2>'+tile('QR-пропуск','qr'))+(tab===0&&!page?'<div id=\"dayTests\">'+testCard()+'</div>':'')\nslide(tab)\nif(tab===0&&!page)paintNotice()\n}\nfunction jump(t){qrOrigin=null;if(t===0&&!busy&&!pending)send('bulletin');tab=t;page=id='';week=today();render();window.scrollTo(0,0)}\nfunction ask(msg,fn){let d=document.createElement('section');d.dataset.confirm='1';d.style.cssText='position:fixed;top:33%;left:5%;width:90%;z-index:20;box-shadow:0 0 0 100vh #0007';d.innerHTML='<p>'+msg+'</p><div class=\"row\"><button>Отмена</button><button class=\"warn\">Удалить</button></div>';d.onclick=e=>{if(e.target.tagName==='BUTTON'){d.remove();if(e.target.className)fn()}};document.body.append(d)}\nroot.onsubmit=e=>{\ne.preventDefault()\nlet f=Object.fromEntries(new FormData(e.target))\nif(e.target.id==='pointsForm'){\nlet s=current(),v=rules(s),scales=v.official?null:[0,1].map(k=>[2,3,4,5].map(g=>+f['w'+k+g]))\nif(scales&&scales.some((a,k)=>a.some((x,i)=>!Number.isFinite(x)||i&&x<a[i-1])||!a[3]&&s.rows.some(r=>r.k===k&&!r.grade)))return say('Укажи баллы по возрастанию для каждого вида работ')\ns.personal={scales,base:s.max?s.score:+f.base,max:s.max||+f.max};save();render();window.scrollTo(0,0);return}\nif(f.name!==undefined)f.name=f.name.trim()\nif(e.target.id==='dates'){\nif(f.start&&f.end&&f.start>f.end)return say('Проверь даты семестра')\ndata.dates[data.term]={start:f.start,end:f.end};save();openSetting('settings');return}\nif(e.target.id==='profile'){Object.assign(p,f);save();openSetting('settings');return}\nif(!f.name)return say('Введи название')\nif(e.target.id==='lessonForm'){\nif(f.start>=f.end)return say('Проверь время окончания')\nif(+f.repeat&&(!f.until||f.until<f.date||f.until>add(f.date,370)))return say('Укажи конец повторов в пределах года')\nlet {repeat,until,pick,...row}=f\nif(id)Object.assign(lessons().find(x=>x.id===id),row)\nelse for(let d=f.date;d<=(+repeat?until:f.date);d=add(d,+repeat||1))data.lessons.push({...row,id:uid(),term:data.term,date:d})\nsave();jump(2);week=f.date;render();return}\nlet s=current()||{id:uid(),term:data.term,rows:[]},rows=[],scales=[]\nfor(let k of [0,1]){\nlet n=+f['n'+k],old=s.rows.filter(x=>x.k===k),scale=[2,3,4,5].map(x=>+f['w'+k+x])\nif(n&&(!scale[3]||scale.some((v,i)=>i&&v<scale[i-1])))return say('Проверь шкалу баллов от 2 до 5')\nif(old.slice(n).some(x=>x.grade||x.guess||x.date))return say('Сначала очисти даты и оценки удаляемых занятий')\nscales.push(scale)\nfor(let i=0;i<n;i++)rows.push(old[i]||{k,grade:0,guess:0,date:''})}\nif(!rows.length)return say('Укажи количество занятий или коллоквиумов')\nObject.assign(s,{rows,scales,name:f.name,max:+f.max})\nif(!id)data.subjects.push(s)\ntab=1;mode=0;id=s.id;page='detail';save();render();window.scrollTo(0,0)}\nroot.oninput=e=>{let el=e.target;if(el.form?.id==='profile'&&el.name&&!['start','end'].includes(el.name)){p[el.name]=el.value;save()}}\nroot.onchange=e=>{let {name,value}=e.target\nif(name==='testDay'){if(value){testDay=value;loadTests()}return}\nif(name==='start'||name==='end')return\nif(name==='pick'){if(value)e.target.form.elements.namedItem('name').value=value;return}\nif(name==='term'){cancelSync('');data.term=+value;official=!!officialList().length;week=today();mode=0}\nelse if(name==='color'){data.color=+value;theme();save();return}\nelse if(/^extraDate[0-9]+$/.test(name)){\nconst r=current()?.rows[+name.slice(9)]\nif(!mode||!r?.extra||dated(r)||r.grade)return\nif(!dated({date:value})||value<forecastDay()){e.target.value='';return say('Выбери сегодня или будущую дату')}\nr.date=value;r.guess=0;save();render();return}\nelse if(/^d[0-9]+$/.test(name)){let s=current(),r=s?.rows[+name.slice(1)];if(mode||!r||s.official)return;if(r.date!==value)r.guess=0;r.date=value;save();render();return}\nelse return\nsave();render()}\nfunction remember(){backup=current()?.rows.map(r=>r.guess)}\nlet edge=null,qrOrigin=null\nfunction returnScreen(){\n if(!$('pass').hidden){$('pass').hidden=true;return}\n if(!page)return\n if(page==='badge'&&qrOrigin!==null){const origin=qrOrigin;qrOrigin=null;jump(origin);return}\n if(preferences.includes(page))return page==='settings'||page==='legal'?jump(3):openSetting('settings')\n if(page==='import'&&preview){preview=null;render();window.scrollTo(0,0);return}\n if(page==='subject'&&current()){page='detail';render();window.scrollTo(0,0);return}\n if(tab===2){page=id='';render();window.scrollTo(0,0);return}\n jump(tab)\n}\nfunction stopEdge(){\n edge=null\n document.body.classList.remove('edge-active')\n}\nfunction edgeLayer(){return !$('pass').hidden?'pass':page}\nfunction edgePoint(e){return Array.from(e.changedTouches).find(t=>t.identifier===edge?.key)}\nfunction edgeStart(e){\n stopEdge()\n if(!edgeLayer()||e.touches.length!==1||document.querySelector('[data-confirm]')||e.target.closest('nav,input,select,textarea,[contenteditable]'))return\n const t=e.touches[0]\n if(t.clientX>32)return\n edge={x:t.clientX,y:t.clientY,key:t.identifier,layer:edgeLayer(),tab,scroll:window.scrollY,active:false}\n}\nfunction edgeMove(e){\n if(!edge)return\n const t=edgePoint(e)\n if(!t||e.touches.length!==1||edge.layer!==edgeLayer()||edge.tab!==tab||Math.abs(window.scrollY-edge.scroll)>5)return stopEdge()\n const x=t.clientX-edge.x,y=Math.abs(t.clientY-edge.y)\n if(!edge.active&&Math.max(Math.abs(x),y)<10)return\n if(x<=0||x<y*1.45)return stopEdge()\n edge.active=true\n if(e.cancelable)e.preventDefault()\n document.body.classList.add('edge-active')\n document.body.style.setProperty('--swipeX',Math.min(0,x*.65-54)+'px')\n}\nfunction edgeEnd(e){\n if(!edge)return\n const t=edgePoint(e),g=edge\n stopEdge()\n if(!t||!g.active||e.touches.length||g.layer!==edgeLayer()||g.tab!==tab||Math.abs(window.scrollY-g.scroll)>5||document.querySelector('[data-confirm]'))return\n const x=t.clientX-g.x\n if(x<Math.min(90,window.innerWidth*.2)||x<Math.abs(t.clientY-g.y)*1.45)return\n if(e.cancelable)e.preventDefault()\n returnScreen()\n}\ndocument.addEventListener('touchstart',edgeStart,{passive:true})\ndocument.addEventListener('touchmove',edgeMove,{passive:false})\ndocument.addEventListener('touchend',edgeEnd,{passive:false})\ndocument.addEventListener('touchcancel',stopEdge,{passive:true})\nwindow.addEventListener('blur',stopEdge)\n\nroot.onclick=e=>{\nlet action=e.target.closest('[data-a]')?.dataset.a\nif(!action)return\nlet [a,b,c]=action.split(':'),s=current()\nif(a==='daily'){if(homeKey===testKey())startTest(homeTests[+b]);else checkDaily(true);return}\nif(a==='tests'){page='tests';testDay=b||today();loadTests();window.scrollTo(0,0);return}\nif(a==='testToday'||a==='testRefresh'){if(a==='testToday')testDay=today();loadTests();return}\nif(a==='testOpen'){let u=testRows[+b]?.url;if(u)send('testopen'+u.split('/').pop());return}\nif(a==='logout')return send('logout')\nif(a==='loginLK')return send('loginLK')\nif(a==='telegram')return send('telegram')\nif(preferences.includes(a))return openSetting(a)\nif(a==='prefBack'||a==='back')return returnScreen()\nif(a==='lightMode'||a==='darkMode'||a==='tone'){\nif(a==='tone')data.color=+b;else data.dark=a==='darkMode'\nsave();render();return}\nif(/^pdf[ABVG]$/.test(a))return send(a)\nif(a==='preset'){preset=pendingNames()[+b];id='';page='subject';render();window.scrollTo(0,0);return}\nif(a==='subject')preset=''\n\nif(a.endsWith('LK'))return manageLK(a);if(a==='subject'||a==='preset')official=false;if(a==='import'){preview=null;page='import';render();window.scrollTo(0,0);return}if(a==='applyImport')return applyImport();if(a==='builtIn'||a==='checkFile')return inspect(a==='builtIn');if(a==='go')return jump(+b)\nif(['subject','lesson','detail'].includes(a)){page=a;id=b||'';remember();render();window.scrollTo(0,0);return}\nif(a==='photo')return send('photo')\nif(a==='qr'){if(hasQR)return send('qr');qrOrigin=tab;return openSetting('badge')}\nif(a==='delqr')return ask('Удалить изображение из Campus?',()=>send('delqr'))\nif(a==='deleteLesson')return ask('Удалить эту пару?',()=>{data.lessons=data.lessons.filter(x=>x.id!==id);save();jump(2)})\nif(a==='deleteSubject')return ask('Удалить предмет и все его оценки?',()=>{data.subjects=data.subjects.filter(x=>x.id!==id);save();jump(1)})\nif(a==='actual'||a==='forecast'){mode=+(a==='forecast');remember();render();window.scrollTo(0,0);return}\nif(a==='try'){if(!editable(s.rows[+b]))return;mode=1;remember();render();focusRow(+b);return}\nif(a==='extra'&&mode&&s.official){\nlet v=rules(s),k=+b\nif(v.counts&&s.rows.filter(r=>r.k===k).length>=v.counts[k])return say('Все работы этого вида уже есть в списке')\ns.rows.push({extra:true,key:uid(),k,grade:0,guess:0,date:'',title:''});save();render();focusRow(s.rows.length-1);return}\nif(a==='drop'&&s.rows[+b]?.extra){s.rows.splice(+b,1);backup?.splice(+b,1);save();render();return}\nif(a==='grade'){let r=s.rows[+b];if(!r||mode&&!editable(r)||s.official&&(!mode||r.unknown))return;if(s.official&&!rules(s).ok){window.scrollTo(0,0);return say('Сначала введи набранные баллы и максимум за семестр')}let key=mode?'guess':'grade';r[key]=r[key]===+c?0:+c;if(!mode)r.guess=0}\nif(a==='reset'||a==='undo')s.rows.forEach((r,i)=>r.guess=a==='reset'||!editable(r)?0:backup?.[i]||0)\nif(a==='theme')data.dark=!data.dark\nif(['prev','next','today'].includes(a)){week=a==='today'?today():add(week,a==='next'?7:-7);render();return}\nsave();render()}\nconst icons=[\n'M1.5 10.1 10.7 2a2 2 0 0 1 2.6 0l9.2 8.1a1.2 1.2 0 0 1-1.6 1.8L20 11v9q0 1.6-1.7 1.6H15q-1 0-1-1V15h-4v5.6q0 1-1 1H5.7Q4 21.6 4 20v-9l-.9.9a1.2 1.2 0 0 1-1.6-1.8Z',\n'M6.4 2a4.4 4.4 0 1 1 0 8.8 4.4 4.4 0 1 1 0-8.8ZM6.4 4.6a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 1 0 0-3.6ZM17.6 13.2a4.4 4.4 0 1 1 0 8.8 4.4 4.4 0 1 1 0-8.8ZM17.6 15.8a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 1 0 0-3.6ZM18.1 2.6a1.5 1.5 0 0 1 2.3 1.9L5.9 21.4a1.5 1.5 0 0 1-2.3-1.9Z',\n'M5 3.5H6V2a1 1 0 0 1 2 0v1.5h8V2a1 1 0 0 1 2 0v1.5h1q3 0 3 3V19q0 3-3 3H5q-3 0-3-3V6.5q0-3 3-3ZM4 8v1.6h16V8ZM6 12v2h2v-2ZM11 12v2h2v-2ZM16 12v2h2v-2ZM6 16v2h2v-2ZM11 16v2h2v-2Z',\n'M12 1.5a5 5 0 1 0 0 10 5 5 0 1 0 0-10ZM3 20c0-4 4-7 9-7s9 3 9 7q0 1.6-2 1.6H5Q3 21.6 3 20Z']\nnav.innerHTML='<i id=\"pill\"></i>'+['Главная','Рейтинг','Расписание','Профиль'].map((l,i)=>'<button><svg viewBox=\"0 0 24 24\"><path d=\"'+icons[i]+'\"/></svg>'+l+'</button>').join('')\nfunction slide(i){nav.style.setProperty('--spot',(12.5+25*i)+'%');$('pill').style.transform='translateX('+100*i+'%)'+(gesture?.moved?' scale(1.055,1.08)':'');[...nav.querySelectorAll('button')].forEach((el,k)=>el.classList.toggle('current',k===Math.round(i)))}\nconst navButtons=Array.from(nav.querySelectorAll('button'))\nlet gesture=null,lastRelease=null\nfunction pos(e){\n const b=nav.getBoundingClientRect()\n return Math.max(0,Math.min(3,4*(e.clientX-b.left-6)/Math.max(1,b.width-12)-.5))\n}\nfunction go(i){\n jump(i)\n}\nfunction cancelNav(){\n gesture=null\n nav.classList.remove('drag')\n $('pill').style.transition=''\n slide(tab)\n}\nfunction beginNav(e,key){\n lastRelease=null\n const start=navButtons.indexOf(e.target?.closest?.('button'))\n nav.classList.add('drag')\n gesture={key,x:e.clientX,start:start<0?Math.round(pos(e)):start,moved:false}\n $('pill').style.transition='none'\n slide(gesture.start)\n}\nfunction moveNav(e){\n if(!gesture)return\n if(Math.abs(e.clientX-gesture.x)>5)gesture.moved=true\n if(gesture.moved)slide(pos(e))\n}\nfunction endNav(e){\n if(!gesture)return\n moveNav(e)\n const i=gesture.moved?Math.round(pos(e)):gesture.start\n lastRelease={at:Date.now(),start:gesture.start,end:i}\n gesture=null\n nav.classList.remove('drag')\n $('pill').style.transition=''\n go(i)\n}\nif('ontouchstart' in window||window.navigator?.maxTouchPoints>0){\n nav.ontouchstart=e=>{\n  if(e.touches.length!==1){cancelNav();return}\n  const t=e.changedTouches[0]\n  beginNav(t,'t'+t.identifier)\n }\n const activeTouch=e=>Array.from(e.changedTouches).find(t=>gesture?.key==='t'+t.identifier)\n nav.ontouchmove=e=>{\n  const t=activeTouch(e)\n  if(t){if(e.cancelable)e.preventDefault();moveNav(t)}\n }\n nav.ontouchend=e=>{\n  const t=activeTouch(e)\n  if(t){if(e.cancelable)e.preventDefault();endNav(t)}\n }\n nav.ontouchcancel=cancelNav\n}\nnav.onpointerdown=e=>{\n if((e.pointerType==='touch'&&nav.ontouchstart)||e.isPrimary===false||e.button>0)return\n beginNav(e,e.pointerId)\n try{nav.setPointerCapture(e.pointerId)}catch(_){}\n}\nnav.onpointermove=e=>{if(gesture?.key===e.pointerId)moveNav(e)}\nnav.onpointerup=e=>{if(gesture?.key===e.pointerId)endNav(e)}\nnav.onlostpointercapture=nav.onpointercancel=e=>{if(gesture?.key===e.pointerId)cancelNav()}\nwindow.onblur=cancelNav\ndocument.onvisibilitychange=()=>{cancelNav();if(!document.hidden){refreshForecast();send('bulletin')}}\nnavButtons.forEach((el,i)=>el.onclick=e=>{\n if(e.detail&&lastRelease&&Date.now()-lastRelease.at<450&&(i===lastRelease.start||i===lastRelease.end)){lastRelease=null;return}\n lastRelease=null\n if(gesture)cancelNav()\n go(i)\n})\nrender()\nlet lastDay=today(),lastForecastDay=forecastDay()\nfunction refreshForecast(){let now=forecastDay();if(lastForecastDay===now)return;lastForecastDay=now;if(tab===1&&(!page||page==='detail'))render()}\nwindow.checkDaily=checkDaily;document.addEventListener('visibilitychange',()=>{if(!document.hidden){paintTests();checkDaily()}});setInterval(()=>{if(!document.hidden&&(!tab&&!page||homePending))checkDaily();refreshForecast();if($('next'))$('next').innerHTML=next();if(lastDay!==today()){lastDay=today();if($('hello'))$('hello').textContent=hello();if($('homeDate'))$('homeDate').textContent=homeDate();refreshProgress()}},15000)\n}"
const initial=JSON.stringify(data).replace(/</g,'\\u003c')
await web.loadHTML((function christmas(s) {
  const now = new Date()
  const m = now.getMonth()
  const d = now.getDate()

  if (!((m === 11 && d >= 20) ||
        (m === 0 && d <= 14))) return s

  if (s.includes("campus-ny-brand")) return s

  const css = `
.campus-ny-brand{
  display:inline-flex;
  align-items:center;
  gap:.13em;
  white-space:nowrap;
  flex-shrink:0;
  line-height:1
}
.campus-ny-word{
  display:inline-block;
  white-space:nowrap
}
.campus-ny-snow{
  display:inline-block;
  position:relative
}
.campus-ny-snow:before{
  content:'';
  position:absolute;
  left:0;
  top:-.065em;
  width:.6em;
  height:.19em;
  background:linear-gradient(180deg,#fff,#f3faff 55%,#c4e3f2);
  border-radius:65% 58% 47% 52%;
  box-shadow:0 .045em .075em #78b1c455;
  transform:rotate(-5deg);
  pointer-events:none
}
.campus-ny-snow.m:before{
  width:.42em;
  left:.035em;
  transform:rotate(5deg)
}
.campus-ny-snow.s:before{
  width:.57em;
  left:.04em
}
.campus-ny-tree{
  position:relative;
  display:inline-block;
  width:1.55em;
  height:1.92em;
  flex:none;
  filter:drop-shadow(0 1px 1px #16362630);
  letter-spacing:0
}
.campus-ny-tree:before{
  content:'';
  position:absolute;
  left:43%;
  top:75%;
  width:14%;
  height:18%;
  background:#826044;
  border-radius:20%
}
.campus-ny-tree:after{
  content:'';
  position:absolute;
  bottom:2%;
  left:10%;
  width:80%;
  height:12%;
  border-radius:50%;
  background:linear-gradient(#fff,#d7eaf3);
  z-index:1
}
.campus-ny-fir{
  position:absolute;
  inset:15% 0 8%;
  z-index:2;
  clip-path:polygon(
    50% 0%,68% 29%,61% 27%,
    83% 54%,72% 50%,93% 75%,
    81% 71%,100% 92%,69% 87%,
    51% 99%,31% 87%,0 92%,
    19% 71%,7% 75%,28% 50%,
    17% 54%,39% 27%,32% 29%
  );
  background:
    radial-gradient(circle at 52% 25%,#fff6b8 0 2%,#e8c15d 3% 5%,transparent 6%),
    radial-gradient(circle at 32% 53%,#fff3b1 0 3%,#e6b849 4% 6%,transparent 7%),
    radial-gradient(circle at 69% 58%,#fff3b1 0 3%,#dca638 4% 6%,transparent 7%),
    radial-gradient(circle at 48% 80%,#fff3b1 0 3%,#e6b849 4% 6%,transparent 7%),
    radial-gradient(ellipse at 50% 39%,#f7fcff 0 9%,transparent 12%),
    radial-gradient(ellipse at 27% 68%,#f2faff 0 9%,transparent 13%),
    radial-gradient(ellipse at 76% 75%,#f2faff 0 8%,transparent 12%),
    repeating-linear-gradient(160deg,#ffffff15 0 5%,transparent 6% 14%),
    linear-gradient(115deg,#79ad77,#38834f 25%,#18583a 74%,#0f3e2f)
}
.campus-ny-star{
  position:absolute;
  z-index:3;
  top:1%;
  left:34%;
  width:32%;
  height:25%;
  clip-path:polygon(
    50% 0,62% 34%,100% 38%,72% 61%,
    82% 100%,50% 77%,18% 100%,
    28% 61%,0 38%,38% 34%
  );
  background:linear-gradient(125deg,#fff1ad,#e4be61 48%,#a97925)
}
@media(max-width:350px){
  .campus-ny-tree{
    width:1.28em;
    height:1.6em
  }
  .campus-ny-brand{gap:.06em}
}
`.replace(/\s*\n\s*/g, "")

  const logo =
    "<span class='campus-ny-brand'>" +
    "<span class='campus-ny-word'>" +
    "<span class='campus-ny-snow'>C</span>A" +
    "<span class='campus-ny-snow m'>M</span>PU" +
    "<span class='campus-ny-snow s'>S</span>" +
    "</span>" +
    "<i class='campus-ny-tree' aria-hidden='true'>" +
    "<i class='campus-ny-fir'></i>" +
    "<i class='campus-ny-star'></i>" +
    "</i></span>"

  return s.replace(
    "<header>CAMPUS",
    "<style>" + css + "</style><header>" + logo
  )
})(shell)+'<script>('+client+')('+initial+','+fm.fileExists(qr)+')</script></html>')
const noticeFile=path('announcement.json')
let checking=false,lastRead=0
function noticeText(value){
 if(typeof value!=='string'||value.length>50000)throw Error('invalid cell')
 return value.replace(/\s+/g,' ').trim()
}
function decodeNotice(raw,format,mime){
 const text=raw.replace(/^\uFEFF/,'').trim()
 if(/html/i.test(mime)||/^<(?:!doctype|html|head|body)/i.test(text))throw Error('html')
 if(format===0){
 const m=text.match(/^(?:\/\*[\s\S]*?\*\/\s*)?google\.visualization\.Query\.setResponse\(([\s\S]*)\);?$/)
 if(!m)throw Error('format')
 const obj=JSON.parse(m[1]),r=obj.table?.rows
 if(obj.status!=='ok'||!Array.isArray(r)||r.length>1)throw Error('response')
 const cell=r[0]?.c?.[0]
 return noticeText(String(cell?.f??cell?.v??''))
 }
 if(!/csv/i.test(mime))throw Error('mime')
 if(text.startsWith('"')){
 if(!/^"(?:[^"]|"")*"$/.test(text))throw Error('csv')
 return noticeText(text.slice(1,-1).replace(/""/g,'"'))
 }
 if(/[,\r\n]/.test(text))throw Error('range')
 return noticeText(text)
}
async function checkNotice(){
 if(closed||revoked||checking||Date.now()-lastRead<15000)return
 checking=true;lastRead=Date.now()
 try{
 const endpoints=['gviz/tq?headers=0&range=A1%3AA1&tqx=out%3Ajson','export?format=csv&range=A1%3AA1']
 for(let i=0;i<endpoints.length&&!closed&&!revoked;i++){
 try{
 const req=new Request('https://docs.google.com/spreadsheets/d/1-unp9_w2eQc1SDvlfpAC7jAnlHsEzbvtbOhDl6ZMKHk/'+endpoints[i]+'&_='+lastRead)
 req.timeoutInterval=6
 const raw=await bounded(req.loadString(),8000,null)
 if(raw===null||revoked||closed)return
 if(req.response?.statusCode!==200)continue
 const msg=decodeNotice(raw,i,req.response.mimeType||'')
 if(closed||revoked)return
 try{fm.writeString(noticeFile,JSON.stringify(msg))}catch(e){}
 await invoke('campusNotice',msg)
 return
 }catch(e){}
 }
 }finally{checking=false}
}
function localNotice(){try{if(fm.fileExists(noticeFile))invoke('campusNotice',noticeText(JSON.parse(fm.readString(noticeFile)))).catch(()=>{})}catch(e){}}
const testCode="(function readTeachers(target,wanted){\nconst DAY=86400000, days='понедельник вторник среда четверг пятница суббота воскресенье'.split(' '), short='пн вт ср чт пт сб вс'.split(' '),months='янв фев мар апр ма июн июл авг сен окт ноя дек'.split(' ')\nconst rows=[],miss=[],seen=new Set(),until=Date.now()+85000\nlet done=false,base=0,waiting=0,tries=0,i=0\nfunction finish(reason){if(done)return;done=true;completion(JSON.stringify({weeks:base===target?[target]:[],rows,reason,miss}))}\nconst plain=x=>String(x||'').replace(/[\\u00a0\\u202f\\t]/g,' ').replace(/[\\u200b\\u00ad]/g,'').trim()\nconst norm=x=>plain(x).replace(/\\s+/g,' ').toLowerCase()\nconst body=()=>plain(document.body?.innerText)\nconst elements=()=>Array.from(document.querySelectorAll('button,a,[role=button],div,span,strong,p,h2,h3,h4,b,label,summary,li,td')).filter(x=>x.getClientRects().length)\nfunction later(fn,ms){setTimeout(()=>{if(done)return\ntry{\nif(location.origin!=='https://lks.rsmu.ru'||!/^\\/edu\\/schedule(?:\\/|$)/.test(location.pathname))return finish('login')\nif(Date.now()>until)return finish('timeout')\nfn()\n}catch(e){finish('format')}},ms)}\nfunction stamps(text){\nconst re=new RegExp('(?:^|[^а-яё])('+days.concat(short).join('|')+')\\\\.?[ ,\\\\s]*(?:(?:сегодня|завтра|вчера)[ ,\\\\s]*)?(\\\\d{1,2})[ .\\\\s/]+([а-яё]{3,9}|\\\\d{1,2})(?!\\\\d)','gi')\nreturn Array.from(text.matchAll(re)).map(m=>{let day=m[1].toLowerCase(),k=days.includes(day)?days.indexOf(day):short.indexOf(day)\nreturn {k,index:m.index,num:+m[2],month:!isNaN(+m[3])?+m[3]-1:months.indexOf(m[3].slice(0,3).toLowerCase())}})}\nfunction matches(m,b){let d=new Date(b+m.k*DAY);return d.getUTCDate()===m.num&&d.getUTCMonth()===m.month}\nfunction week(t){\nlet m=norm(t).match(/(\\d{1,2})[ .\\/]+([а-яё]{3,9}|\\d{1,2})\\.?\\s*\\.?\\s*(20\\d\\d)(?:\\s*г\\.?)?\\s*[-–—−‑]\\s*\\d{1,2}[ ./]/)\nif(m){let month=isNaN(+m[2])?months.indexOf(m[2].slice(0,3)):+m[2]-1\nlet b=Date.UTC(+m[3],month,+m[1]);if(month>=0&&new Date(b).getUTCDay()===1)return b}\nlet marks=stamps(t)\nif(new Set(marks.filter(x=>matches(x,target)).map(x=>x.k)).size>=2&&(!/20\\d\\d/.test(t)||t.includes(String(new Date(target).getUTCFullYear()))||t.includes(String(new Date(target+6*DAY).getUTCFullYear()))))return target\nreturn 0}\nfunction start(){\nlet t=body(),b=week(t)\nif(!b||waiting&&waiting!==b||!stamps(t).some(m=>matches(m,b))){\n if(++tries<34)return later(start,350)\n return finish(waiting?'navigation':'week')}\nif(b===target){base=b;return later(next,300)}\nconst step=b<target?1:-1,title=step>0?'следующая неделя':'предыдущая неделя'\nlet el=elements().find(x=>[x.innerText,x.getAttribute('aria-label')].some(z=>norm(z)===title))\nif(!el||el.disabled||seen.has(b)||Math.abs(b-target)>55*7*DAY)return finish('navigation')\nseen.add(b);waiting=b+step*7*DAY;tries=0;el.click();later(start,500)}\nfunction section(k){\nconst t=body(),marks=stamps(t),j=marks.findIndex(x=>x.k===k&&matches(x,target))\nif(j<0)return ''\nreturn t.slice(marks[j].index,marks[j+1]?.index)}\nfunction label(k){\nreturn elements().filter(x=>{let s=norm(x.innerText)\nreturn s===days[k]||s===short[k]||s.length<110&&stamps(s).some(m=>m.k===k&&matches(m,target))}).sort((x,y)=>x.innerText.length-y.innerText.length)[0]}\nfunction next(){\nconst k=wanted[0]\nlet tries=0,clicked=false\nfunction scan(){\n const header=label(k)\n let node=header,box=null\n while(node&&node!==document.body){\n const ms=stamps(plain(node.innerText))\n if(ms.some(m=>m.k!==k&&matches(m,target)))break\n if(ms.some(m=>m.k===k&&matches(m,target)))box=node\n node=node.parentElement\n }\n if(!box){if(++tries<16)return later(scan,320);return finish('format')}\n const path=/^\\/subject\\/lesson\\/index-external\\/external_id\\/([a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12})\\/?$/i\n const links=[]\n for(const el of box.querySelectorAll('a[href],[data-url],[data-href],[data-external-id]')){\n if(!el.getClientRects().length)continue\n try{\n const id=el.getAttribute('data-external-id')\n let raw=el.href||el.getAttribute('data-url')||el.getAttribute('data-href')\n if(!raw&&id&&/тесты/i.test(box.innerText)&&/тест|📝/i.test([el.innerText,el.className,el.parentElement?.innerText].join(' ')))raw='https://lms.rsmu.ru/subject/lesson/index-external/external_id/'+id\n if(!raw)continue\n const u=new URL(raw,location.href),m=u.pathname.match(path)\n if(u.origin!=='https://lms.rsmu.ru'||u.username||u.password||!m)continue\n const url=u.origin+'/subject/lesson/index-external/external_id/'+m[1].toLowerCase()\n let name=plain(el.innerText||el.textContent||el.getAttribute('aria-label')).replace(/^[📝\\s]+|[→›\\s]+$/gu,'').trim().slice(0,170)||'Тестирование'\n if(!links.some(x=>x.url===url))links.push({url,name})\n }catch(_){}\n }\n if(!clicked&&!links.length&&!/тесты|лабораторно|преподаватель|коллоквиум|практическое занятие/i.test(box.innerText)&&header.closest('[aria-expanded]')?.getAttribute('aria-expanded')!=='true'){\n clicked=true;header.click();return later(scan,600)\n }\n if(++tries< (links.length?4:11))return later(scan,300)\n rows.push(...links)\n finish('done')\n}scan()}\nlater(start,0)\n})(";
let dailyID=0
async function autoTests(token,stamp){
 dailyID=token
 const live=()=>dailyID===token&&!closed&&!revoked
 const reply=async(rows=[],error=true,mismatch=false)=>{if(live())await invoke('dailyResult',{token,rows,error,mismatch})}
 try{
 const d=JSON.parse(await web.evaluateJavaScript('window.snapshot()'))
 const local=String(d.profile.book||'').trim(),owner=d.lk?.owner||local
 if(!owner||local&&local!==owner)return reply([],true,true)
 const v=new WebView(),edu='https://lks.rsmu.ru/edu'
 const k=(new Date(stamp).getUTCDay()+6)%7
 if(!await bounded(v.loadURL(edu+'/schedule').then(()=>true),12000,false))return reply()
 if(!live())return
 const r=JSON.parse(await v.evaluateJavaScript(testCode+(stamp-k*86400000)+','+JSON.stringify([k])+')',true))
 if(!live())return
 if(r.reason!=='done')return reply([],true,r.reason==='login')
 if(!r.rows.length)return reply([],false)
 await v.loadURL(edu)
 if(!live())return
 let found=await v.evaluateJavaScript(bookCheck,true)
 if(found==='empty'){
 const card=JSON.parse(await v.evaluateJavaScript(cardJS,true))
 if(card.state==='ok')found='book:'+String(card.fields?.bookNumber||'').trim()
 }
 if(found!=='book:'+owner)return reply([],true,true)
 await reply(r.rows,false)
 }catch(_){try{await reply()}catch(_){}}
}
let latestTest=0;
async function readTests(token,stamp){
 latestTest=token;
 const result=async (rows,error)=>{if(latestTest===token&&!closed&&!revoked)await invoke('testsResult',{token,rows,error})};
 try{
 const v=new WebView();await v.loadURL('https://lks.rsmu.ru/edu/schedule');
 let d=new Date(stamp),k=(d.getUTCDay()+6)%7,target=stamp-k*86400000;
 let r=JSON.parse(await v.evaluateJavaScript(testCode+target+','+JSON.stringify([k])+')',true));
 if(revoked||closed)return
 if(r.reason==='login'){await v.present(true);return result([],'Войди в ЛК и нажми «Обновить».')}
 if(r.reason!=='done')return result([],'Не удалось прочитать расписание. Проверь вход в ЛК и повтори.');
 await result(r.rows,'');
 }catch(e){await result([],'Не удалось загрузить тесты. Повтори попытку.')}
}
let loggingOut=false,logoutTask=null
// Check for a visible authentication form, not merely a failed request.
async function rsmuSignedOut(url){
 const v=new WebView()
 if(!await bounded(v.loadURL(url).then(()=>true).catch(()=>false),15000,false))return false
 const probe=`(function(){
 let n=0;function check(){
 const visible=e=>e.getClientRects().length>0
 const password=Array.from(document.querySelectorAll('input[type=password]')).some(visible)
 if(password)return completion(true)
 if(++n>=24)return completion(false)
 setTimeout(check,350)
 }check()
 })();void 0`
 return await bounded(v.evaluateJavaScript(probe,true).catch(()=>false),10000,false)===true
}
async function finishRsmuSession(){
 const account='https://lk.rsmu.ru/account',edu='https://lks.rsmu.ru/edu'
 if(await rsmuSignedOut(account)&&await rsmuSignedOut(edu))return true
 const guide=new Alert();guide.title='Завершение сессии РНИМУ';guide.message='В открывшемся официальном окне нажми «Выйти» в разделе «Аккаунт». Когда появится форма входа, закрой окно крестиком. Не входи снова.';guide.addAction('Открыть аккаунт');guide.addCancelAction('Отмена')
 if(await guide.presentAlert()!==0)return false
 const v=new WebView()
 await v.loadHTML('<meta name="viewport" content="width=device-width"><p>Открываю аккаунт РНИМУ…</p>')
 const shown=v.present(true)
 await bounded(shown,300,false)
 const loaded=await bounded(v.loadURL(account).then(()=>true).catch(()=>false),15000,false)
 if(!loaded)await v.loadHTML('<meta name="viewport" content="width=device-width"><p>Не удалось открыть РНИМУ. Закрой окно и повтори выход.</p>')
 await shown
 if(!loaded)return false
 return await rsmuSignedOut(account)&&await rsmuSignedOut(edu)
}
async function logoutCampus(){
 if(loggingOut||closed||revoked)return
 loggingOut=true
 try{
 const a=new Alert();a.title='Выйти из аккаунта?';a.message='Данные Campus будут удалены, доступ закрыт. Для повторного входа нужен новый код. Сессию РНИМУ завершим отдельно.';a.addDestructiveAction('Продолжить выход');a.addCancelAction('Отмена');if(await a.presentAlert()!==0)return
 const key=vault.get()?.key;if(!key)throw Error('key')
 Keychain.set(exitID,key)
 revoked=true;activeJob=null;dailyID=0;latestTest=0;data=null
 const show=async t=>{const page='<meta name="viewport" content="width=device-width"><body style="background:#122c26;color:white;padding:22vh 8vw;font:17px system-ui"><h2>Campus</h2>'+t+'</body>';try{await web.evaluateJavaScript('document.open();document.write('+JSON.stringify(page)+');document.close();true')}catch(_){await web.loadHTML(page)}}
 await saving
 const task=clearCampus().catch(()=>false)
 await bounded(show('Доступ закрыт. Завершаем выход…').catch(()=>{}),2000,false)
 const ok=await task
 if(closed)return
 const university=await finishRsmuSession().catch(()=>false)
 if(!closed)await show((ok?'Данные Campus удалены. Для входа нужен новый код.':'Доступ закрыт. Открой Campus с интернетом для завершения очистки и отзыва ключа.')+'<p>'+(university?'Выход из РНИМУ подтверждён.':'Выход из РНИМУ подтверждён не полностью. Проверь обе сессии отдельно, включая Safari.')+'</p>')
 }catch(e){if(!closed)await warning('Проверь выход','Закрой Campus и открой снова. Выход мог не завершиться.')}
 finally{loggingOut=false}
}
let loginOpening=false
async function openStudentLogin(){
 if(loginOpening||closed||revoked)return
 loginOpening=true
 try{
 const v=new WebView()
 await v.loadHTML('<meta name="viewport" content="width=device-width"><p>Открываю РНИМУ…</p>')
 const visible=v.present(true)
 await bounded(visible,300,false)
 const loaded=await bounded(v.loadURL('https://lks.rsmu.ru/edu').then(()=>true).catch(()=>false),15000,false)
 if(!loaded)Safari.open('https://lks.rsmu.ru/edu')
 await visible
 }catch(e){
 Safari.open('https://lks.rsmu.ru/edu')
 }finally{loginOpening=false}
}
web.shouldAllowRequest=req=>{
if(revoked)return req.url==="about:blank"
const url=req.url||''
if(url.startsWith('campusmanual://')){
if(loggingOut)return false
let cmd=url.split('/')[2]
if(/^cancel\d{13}$/.test(cmd)){if(activeJob?.token===cmd.slice(6))activeJob=null}
else if(/^refresh\d{13}x([1-9]|1[012])x\d{13}$/.test(cmd)){const [token,t,stamp]=cmd.slice(7).split('x');if(activeJob?.token!==token){activeJob=null;importAll(token,+t,+stamp)}}
else if(/^daily\d{13}x\d{13}$/.test(cmd)){let [t,d]=cmd.slice(5).split('x');autoTests(+t,+d)}
else if(/^tests\d{13}x\d{13}$/.test(cmd)){let [t,d]=cmd.slice(5).split('x');readTests(+t,+d)}
else if(/^testopen[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(cmd))Safari.open('https://lms.rsmu.ru/subject/lesson/index-external/external_id/'+cmd.slice(8))
else if(cmd==='logout')afterLaunch(100,()=>{logoutTask=logoutCampus();return logoutTask})
else if(cmd==='loginLK'){activeJob=null;afterLaunch(150,openStudentLogin)}
else if(cmd==='bulletin')checkNotice()
else if(cmd==='telegram')Safari.open('https://t.me/SB2633zzz')
else if(cmd==='save')saving=saving.then(persist,persist)
else if(/^pdf[ABVG]$/.test(cmd))Safari.open('https://rsmu.ru/fileadmin/templates/DOC/Faculties/raspisanie-potoki/lech/1_'+cmd.slice(3)+'_Lech.pdf')
else handle(cmd)
return false}
return url.startsWith('data:image/')||url==='about:blank'
}
async function lockCampus(status){
 if(loggingOut||revoked)return
 revoked=true;activeJob=null
 if(closed)return
 const reason=({blocked:'Доступ ограничен',paused:'Вход временно закрыт',pending:'Заявка на проверке'})[status]||'Доступ не подтверждён'
 const page='<meta name="viewport" content="width=device-width,initial-scale=1"><body style="background:#122c26;color:white;padding:22vh 8vw;font:17px system-ui"><h2>'+reason+'</h2>Закрой окно крестиком. По вопросам доступа напиши @SB2633zzz.</body>'
 try{await web.evaluateJavaScript('document.open();document.write('+JSON.stringify(page)+');document.close();true')}catch(_){if(!closed)await web.loadHTML(page)}
}
const showing=opening||web.present(true)
const deferred=[]
function afterLaunch(ms,fn){
 deferred.push(Timer.schedule(ms,false,()=>{
 if(!closed&&!revoked)Promise.resolve().then(fn).catch(()=>{})
 }))
}
afterLaunch(250,localNotice)
if(fast)afterLaunch(400,()=>refreshAccess(fast,lockCampus))
afterLaunch(1300,()=>checkNotice())
afterLaunch(2400,()=>web.evaluateJavaScript('window.checkDaily();true'))
async function migrateCampusLoader(){
 const old=" if(!config.runsInWidget){\n  const request=new Request(BASE+'version.json?t='+Date.now());request.timeoutInterval=3\n  const m=await request.loadJSON()\n  if(/^\\d+\\.\\d+\\.\\d+$/.test(m.version)&&/^[a-f0-9]{64}$/.test(m.sha256)&&newer(m.version,current.version)){\n   const req=new Request(BASE+'Campus.js?t='+Date.now());req.timeoutInterval=5\n   const code=await req.loadString(),rec={version:m.version,sha256:m.sha256,code},fn=checked(rec)\n   const next=slot===0?1:0,path=fm.joinPath(dir,'slot'+next+'.json');fm.writeString(path,JSON.stringify(rec));checked(JSON.parse(fm.readString(path)));run=fn\n  }\n }\n}catch(e){console.log('Campus update skipped: '+String(e))}\nawait run()\n",fast="}catch(e){console.log('Campus cache skipped: '+String(e))}\n// Campus fast loader v1\nlet finished=false\nasync function checkUpdate(){\n try{\n  const request=new Request(BASE+'version.json?t='+Date.now());request.timeoutInterval=3\n  const m=await request.loadJSON()\n  if(finished||!m||!/^\\d+\\.\\d+\\.\\d+$/.test(m.version)||!/^[a-f0-9]{64}$/.test(m.sha256)||!newer(m.version,current.version))return\n  const req=new Request(BASE+'Campus.js?t='+Date.now());req.timeoutInterval=5\n  const code=await req.loadString()\n  if(finished)return\n  const rec={version:m.version,sha256:m.sha256,code};checked(rec)\n  const next=slot===0?1:0,path=fm.joinPath(dir,'slot'+next+'.json')\n  fm.writeString(path,JSON.stringify(rec));checked(JSON.parse(fm.readString(path)))\n }catch(e){console.log('Campus update skipped: '+String(e))}\n}\nlet timer\nconst running=run()\ntry{\n if(!config.runsInWidget)timer=Timer.schedule(1500,false,()=>{checkUpdate()})\n await running\n}finally{finished=true;if(timer)timer.invalidate()}\n"
 try{
  const name=Script.name();if(!name||name.includes('/')||name.includes('\\'))return
  const candidates=[]
  for(const cloud of [true,false]){
   try{
    const f=cloud?FileManager.iCloud():FileManager.local(),p=f.joinPath(f.documentsDirectory(),name+'.js')
    if(!f.fileExists(p))continue
    if(cloud)await f.downloadFileFromiCloud(p)
    const s=f.readString(p)
    if(!s.startsWith('// Campus · загрузчик автообновлений')||!s.includes("const BASE='https://raw.githubusercontent.com/jjvsjyhsfv-design/Campus-iOS-/main/'")||!s.trimEnd().endsWith(old.trimEnd()))continue
    const next=s.trimEnd().slice(0,-old.trimEnd().length)+fast
    new (Object.getPrototypeOf(async function(){}).constructor)(next)
    candidates.push({f,p,s,next})
   }catch(e){}
  }
  if(candidates.length!==1)return
  const {f,p,s,next}=candidates[0],local=FileManager.local(),backup=local.joinPath(local.libraryDirectory(),'campus-loader-backup-'+Date.now()+'.txt')
  local.writeString(backup,s)
  if(local.readString(backup)!==s||f.readString(p)!==s)return
  try{f.writeString(p,next);if(f.readString(p)!==next)throw Error('write')}catch(e){f.writeString(p,s)}
 }catch(e){console.log('Campus loader migration skipped: '+String(e))}
}

afterLaunch(3500,migrateCampusLoader)
await showing
closed=true;activeJob=null
for(const timer of deferred)timer.invalidate()
if(logoutTask)await logoutTask
await saving
}
try{await startCampus()}catch(_){
 if(!widgetMode)await warning('Campus не открылся','Ошибка запуска скрипта. Открой Campus напрямую в Scriptable. Если VPN включён, попробуй сменить сервер.')
}
Script.complete()