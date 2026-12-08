/* ==================== وضع العرض التجريبي (بيانات وهمية، من غير سيرفر) ==================== */
const DKEY='autoz_demo_store_v2';
const DEMO_BRANCHES=['ديرب نجم','العاشر من رمضان'];
const DEMO_ME={id:'u-demo',name:'حساب تجريبي',email:'demo@example.com',role:'admin',branch:null,perms:{},active:true};
function demoPut(st){try{localStorage.setItem(DKEY,JSON.stringify(st))}catch(e){}}
function demoStore(){let st=null;try{st=JSON.parse(localStorage.getItem(DKEY))}catch(e){}if(!st||!st.v){st=demoSeed();demoPut(st)}return st}
function demoSeed(){
  const now=new Date();
  const mo=(m,day)=>{const x=new Date(now.getFullYear(),now.getMonth()+m,day||now.getDate());return iso(x)};
  const dd=n=>iso(new Date(now.getTime()+n*864e5));
  const P=(id,amount,date,note)=>({id:id,amount:amount,date:date,note:note});
  const c1={id:'dc1',name:'أحمد محمود عبد الرحمن',phone:'01000000001',nid:'29001011200011',branch:'ديرب نجم',town:'ديرب نجم',
    address:'٥ شارع الجيش، ديرب نجم',idAddress:'٥ شارع الجيش، ديرب نجم',homeAddress:'٧ شارع الترعة، ديرب نجم',
    guarantor:'محمود عبد الرحمن سيد',guarNid:'26001011200022',guarPhone:'01100000002',guarAddr:'٥ شارع الجيش، ديرب نجم',
    vehicle:{kind:'ملاكي',model:'تويوتا كورولا',year:'2023',cost:430000},color:'رمادي',plate:'٤٢٥١ س ط ع',
    vin:'JTDBR32E730123456',engine:'1ZZ1234567',supplier:'معرض النور',cond:'مستعمل',
    saleDate:mo(-4),deliveryDate:mo(-4),papersDate:mo(-4),ownershipKept:'الرخصة باسم العميل',carNamedTo:'أحمد محمود عبد الرحمن',
    price:480000,down:60000,monthly:17500,months:24,dueDay:10,firstDue:mo(-3),downDate:mo(-4),
    fileNo:'12',pageNo:'3',note:'',
    payments:[P('dp1',60000,mo(-4),'مقدم'),P('dp2',17500,mo(-3),'قسط 1')],
    notes:[{id:'dn1',no:1,kind:'inst',n:2,amount:17500,due:mo(-2),at:mo(-3),by:'حساب تجريبي'}]};
  const c2={id:'dc2',name:'محمد إبراهيم عوض',phone:'01000000003',nid:'29501011200033',branch:'العاشر من رمضان',town:'العاشر من رمضان',
    address:'١٢ شارع المدينة، العاشر من رمضان',idAddress:'١٢ شارع المدينة، العاشر من رمضان',homeAddress:'',
    guarantor:'إبراهيم عوض سالم',guarNid:'26501011200044',guarPhone:'01100000004',guarAddr:'١٢ شارع المدينة، العاشر من رمضان',
    vehicle:{kind:'ميكروباص',model:'هيونداي H1',year:'2022',cost:610000},color:'ابيض',plate:'٨٨٢٠ ن ص م',
    vin:'KMHWH81KBEU123456',engine:'D4CB654321',supplier:'معرض الأمانة',cond:'مستعمل',
    saleDate:dd(-6),deliveryDate:dd(-6),papersDate:dd(-5),ownershipKept:'الرخصة باسم المعرض لحد آخر قسط',carNamedTo:'محمد إبراهيم عوض',
    price:368000,down:80000,monthly:12000,months:24,dueDay:20,firstDue:dd(12),downDate:dd(-6),
    fileNo:'7',pageNo:'1',note:'بيسدد كاش في المعرض',
    payments:[P('dp3',80000,dd(-6),'مقدم')],notes:[]};
  const c3={id:'dc3',name:'سعيد عبد الرحمن علي',phone:'01000000005',nid:'28801011200055',branch:'ديرب نجم',town:'ديرب نجم',
    address:'٣ شارع المصنع، ديرب نجم',idAddress:'٣ شارع المصنع، ديرب نجم',homeAddress:'',
    guarantor:'عبد الرحمن علي حسن',guarNid:'25001011200066',guarPhone:'01100000006',guarAddr:'٣ شارع المصنع، ديرب نجم',
    vehicle:{kind:'ملاكي',model:'هيونداي إلنترا',year:'2021',cost:255000},color:'أسود',plate:'١١٤٧ ر ك ب',
    vin:'KMHD35LE7DU654321',engine:'G4NB987654',supplier:'معرض النور',cond:'مستعمل',
    saleDate:mo(-1),deliveryDate:mo(-1),papersDate:mo(-1),ownershipKept:'الرخصة باسم العميل',carNamedTo:'سعيد عبد الرحمن علي',
    price:280000,down:40000,monthly:10000,months:24,dueDay:20,firstDue:mo(-1),downDate:mo(-1),
    fileNo:'18',pageNo:'2',note:'',
    payments:[P('dp4',40000,mo(-1),'مقدم'),P('dp5',10000,mo(-1),'قسط 1')],notes:[]};
  const c4={id:'dc4',name:'حسام الدين فتحي',phone:'01000000007',nid:'28001011200077',branch:'العاشر من رمضان',town:'العاشر من رمضان',
    address:'٩ شارع الجامع، العاشر من رمضان',idAddress:'٩ شارع الجامع، العاشر من رمضان',homeAddress:'',
    guarantor:'فتحي حسن محمود',guarNid:'25501011200088',guarPhone:'01100000008',guarAddr:'٩ شارع الجامع، العاشر من رمضان',
    vehicle:{kind:'ملاكي',model:'كيا سيراتو',year:'2019',cost:190000},color:'فضي',plate:'٥٥٠٢ ط ب ح',
    vin:'KNAFK411BA1234567',engine:'G4FG123456',supplier:'معرض الأمانة',cond:'مستعمل',
    saleDate:mo(-13),deliveryDate:mo(-13),papersDate:mo(-13),ownershipKept:'الرخصة باسم العميل',carNamedTo:'حسام الدين فتحي',
    price:240000,down:60000,monthly:15000,months:12,dueDay:5,firstDue:mo(-12),downDate:mo(-13),
    fileNo:'9',pageNo:'4',note:'خلص الأقساط كلها',
    payments:[P('dp6',60000,mo(-13),'مقدم')],notes:[]};
  for(let k=1;k<=12;k++)c4.payments.push(P('dp6'+k,15000,mo(-13+k),'قسط '+k));
  const exp=[{id:'de1',date:mo(0,3),cat:'إيجار',desc:'إيجار المعرض (ديرب نجم)',amount:18000},
             {id:'de2',date:mo(0,4),cat:'مرتبات',desc:'مرتبات الموظفين',amount:36000},
             {id:'de3',date:mo(0,5),cat:'مصاريف',desc:'كهرباء ومياه وإنترنت',amount:3100},
             {id:'de4',date:mo(-1,6),cat:'صيانة',desc:'صيانة وتجهيز سيارات للبيع',amount:9200}];
  const chq=[{id:'dq1',customer:'dc1',number:'123456',bank:'البنك الأهلي المصري',amount:19000,date:dd(9),status:'pending'}];
  return {v:1,customers:[c1,c2,c3,c4],cheques:chq,expenses:exp,receipts:[],noteSeq:9};
}
const DEMO_SAVE={'inst_save_customer':'customers','inst_save_cheque':'cheques','inst_save_expense':'expenses'};
const DEMO_DEL={'inst_delete_customer':'customers','inst_delete_cheque':'cheques','inst_delete_expense':'expenses'};
function demoRpc(fn,a){
  a=a||{};
  const st=demoStore();
  if(fn==='inst_status')return {setup:true};
  if(fn==='inst_me')return DEMO_ME;
  if(fn==='inst_login'||fn==='inst_bootstrap')return {token:'demo-token',user:DEMO_ME};
  if(fn==='inst_load'){
    if(a.p_since)return {customers:[],cheques:[],expenses:[],receipts:[],users:[],server_time:new Date().toISOString()};
    return {user:DEMO_ME,users:[DEMO_ME],branches:DEMO_BRANCHES.slice(),
      customers:st.customers.map(d=>({id:d.id,doc:d})),
      cheques:st.cheques.map(d=>({id:d.id,doc:d})),
      expenses:st.expenses.map(d=>({id:d.id,doc:d})),
      receipts:(st.receipts||[]).slice(),server_time:new Date().toISOString()};
  }
  if(DEMO_SAVE[fn]){const col=DEMO_SAVE[fn];const i=st[col].findIndex(d=>d.id===a.p_id);
    if(i>=0)st[col][i]=a.p_doc;else st[col].push(a.p_doc);demoPut(st);return {ok:true}}
  if(DEMO_DEL[fn]){const col=DEMO_DEL[fn];st[col]=st[col].filter(d=>d.id!==a.p_id);demoPut(st);return {ok:true}}
  if(fn==='inst_next_note_no'){const from=st.noteSeq||1;st.noteSeq=from+(a.p_count||1);demoPut(st);return {from:from}}
  if(fn==='inst_delete_receipt'){st.receipts=(st.receipts||[]).filter(r=>r.id!==a.p_id);demoPut(st);return {ok:true}}
  if(fn==='inst_add_receipt'){return {ok:true}};
  return {ok:true};
}
function demoBanner(){
  const b=document.getElementById('demoBar');
  if(!b)return;
  b.style.display='block';
  b.innerHTML='نسخة تجريبية للعرض · كل الأسماء والأرقام وهمية · مفيش أي اتصال بالسيرفر الحقيقي · التعديلات بتتحفظ على المتصفح ده بس <a id="demoReset">ابدأ من جديد</a>';
  const r=document.getElementById('demoReset');
  if(r)r.onclick=function(){try{localStorage.removeItem(DKEY)}catch(e){}location.reload()};
}
const _demoHome=vHome;
vHome=function(){
  const A=all(),t=todayISO(),lim=iso(new Date(parse(t).getTime()+7*864e5));
  let soon=0,soonAmt=0,lateN=0,lateAmt=0,rem=0;
  A.forEach(function(x){rem+=x.i.remaining;if(x.i.overdue>0){lateN++;lateAmt+=x.i.overdue}
    x.i.items.forEach(function(it){if(it.rem>0&&it.date>=t&&it.date<=lim){soon++;soonAmt+=it.rem}})});
  return '<div class="card" style="border-color:#4a3f17;background:#16130a"><div class="lbl" style="color:#f5dd9a">نظرة سريعة</div>'+
    '<div class="kv" style="margin-top:8px"><div><span>عدد العملاء</span><b>'+A.length+'</b></div>'+
    '<div><span>عملاء متأخرين</span><b style="color:var(--bad)">'+lateN+'</b></div>'+
    '<div><span>إجمالي المتأخرات</span><b style="color:var(--bad)">'+fmt(lateAmt)+'</b></div>'+
    '<div><span>أقساط جاية خلال ٧ أيام</span><b>'+soon+'</b></div>'+
    '<div><span>قيمة اللي جاي ٧ أيام</span><b>'+fmt(soonAmt)+'</b></div>'+
    '<div><span>إجمالي المتبقي</span><b>'+fmt(rem)+'</b></div></div>'+
    '<div class="sub" style="margin-top:8px">دي نسخة تجريبية بأسماء وأرقام وهمية عشان تشوف النظام شغال.</div></div>'+_demoHome();
};
meMenu=function(){
  const d=modal('<h3>نسخة تجريبية</h3><div class="sub">دي نسخة للعرض بس. كل الأسماء والأرقام وهمية، والبيانات بتتحفظ على المتصفح ده لوحده. مفيش أي حساب حقيقي ولا اتصال بالسيرفر بتاع المعرض.</div><div class="sub" style="margin-top:8px">عايز ترجع من الأول؟ اضغط «ابدأ من جديد» في الشريط اللي فوق.</div><button class="btn2" id="dmOk" style="width:100%;margin-top:12px">تمام</button>');
  d.querySelector('#dmOk').onclick=function(){d.remove()};
};
vAdmin=function(){return '<h2>الإدارة</h2><div class="empty">إدارة الحسابات والموظفين مش موجودة في النسخة التجريبية. دي نسخة للعرض بس.</div>'};
uploadReceipts=function(){toast('رفع الصور مقفول في النسخة التجريبية')};
uploadIdPhotos=function(){toast('رفع الصور مقفول في النسخة التجريبية')};
uploadImages=function(){toast('رفع الصور مقفول في النسخة التجريبية')};
async function demoBoot(){
  demoBanner();
  TOKEN='demo-token';ME=DEMO_ME;USERS=[DEMO_ME];BRANCHES=DEMO_BRANCHES.slice();
  applyLoad(demoRpc('inst_load',{}),true);
  document.body.classList.remove('auth');
  updateMeChip();render();startPoll();setNet(true);
}
