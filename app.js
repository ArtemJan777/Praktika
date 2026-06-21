/* ============================================================
   ИКОНКИ (минималистичные, собственные, инлайн SVG)
============================================================ */
const ICONS = {
  building: '<rect x="4" y="3" width="16" height="18" rx="1"></rect><line x1="9" y1="7" x2="9" y2="7"></line><line x1="15" y1="7" x2="15" y2="7"></line><line x1="9" y1="11" x2="9" y2="11"></line><line x1="15" y1="11" x2="15" y2="11"></line><line x1="9" y1="15" x2="9" y2="15"></line><line x1="15" y1="15" x2="15" y2="15"></line><line x1="9" y1="21" x2="9" y2="18"></line><line x1="15" y1="21" x2="15" y2="18"></line>',
  users: '<circle cx="9" cy="8" r="3"></circle><path d="M3 21v-1.5A4.5 4.5 0 0 1 7.5 15h3A4.5 4.5 0 0 1 15 19.5V21"></path><circle cx="17.5" cy="9.5" r="2.2"></circle><path d="M16 21v-1.2a3 3 0 0 1 3-3h.2a3 3 0 0 1 2.8 1.9"></path>',
  list: '<rect x="4" y="4" width="16" height="16" rx="1.5"></rect><line x1="8" y1="9" x2="16" y2="9"></line><line x1="8" y1="13" x2="16" y2="13"></line><line x1="8" y1="17" x2="13" y2="17"></line>',
  plus: '<line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line>',
  search: '<circle cx="11" cy="11" r="6.5"></circle><line x1="20" y1="20" x2="15.8" y2="15.8"></line>',
  x: '<line x1="6" y1="6" x2="18" y2="18"></line><line x1="18" y1="6" x2="6" y2="18"></line>',
  phone: '<path d="M6 4h3l1.5 4-2 1.2a11 11 0 0 0 5.3 5.3L15 12.5 19 14v3a1.5 1.5 0 0 1-1.6 1.5A14.5 14.5 0 0 1 4.5 5.6 1.5 1.5 0 0 1 6 4z"></path>',
  mail: '<rect x="3.5" y="5.5" width="17" height="13" rx="1.5"></rect><path d="M4 6.5l8 6 8-6"></path>',
  chevronRight: '<path d="M9 6l6 6-6 6"></path>',
  arrowLeft: '<line x1="19" y1="12" x2="5" y2="12"></line><path d="M11 6l-6 6 6 6"></path>',
  trash: '<line x1="4" y1="7" x2="20" y2="7"></line><path d="M6 7l1 13a1.5 1.5 0 0 0 1.5 1.4h7a1.5 1.5 0 0 0 1.5-1.4L18 7"></path><path d="M9 7V4.5A1.5 1.5 0 0 1 10.5 3h3A1.5 1.5 0 0 1 15 4.5V7"></path>',
  check: '<circle cx="12" cy="12" r="8.5"></circle><path d="M8.3 12.3l2.5 2.5 5-5.2"></path>',
  alert: '<path d="M12 4 3 19h18z"></path><line x1="12" y1="10" x2="12" y2="14.2"></line><line x1="12" y1="17" x2="12" y2="17"></line>',
  grid: '<rect x="4" y="4" width="6.5" height="6.5" rx="1"></rect><rect x="13.5" y="4" width="6.5" height="6.5" rx="1"></rect><rect x="4" y="13.5" width="6.5" height="6.5" rx="1"></rect><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1"></rect>',
  pencil: '<path d="M16.5 3.5a2 2 0 0 1 2.8 2.8L8 17.6l-4 1 1-4z"></path>',
  package: '<path d="M4 8l8-4.5L20 8v8l-8 4.5L4 16z"></path><path d="M4 8l8 4.5L20 8"></path><line x1="12" y1="12.5" x2="12" y2="20.5"></line>',
  clock: '<circle cx="12" cy="12" r="8.5"></circle><path d="M12 7.5V12l3.2 2"></path>',
  lock: '<rect x="5" y="11" width="14" height="9" rx="1.5"></rect><path d="M8 11V7.5a4 4 0 0 1 8 0V11"></path>',
  logout: '<path d="M9 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h3"></path><line x1="21" y1="12" x2="10.5" y2="12"></line><path d="M17 8l4 4-4 4"></path>',
  userCog: '<circle cx="9" cy="8" r="3"></circle><path d="M3 21v-1.5A4.5 4.5 0 0 1 7.5 15h2"></path><circle cx="17.5" cy="16.5" r="3"></circle><line x1="17.5" y1="12.3" x2="17.5" y2="13.4"></line><line x1="17.5" y1="19.6" x2="17.5" y2="20.7"></line><line x1="13.8" y1="16.5" x2="14.9" y2="16.5"></line><line x1="20.1" y1="16.5" x2="21.2" y2="16.5"></line>',
  eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"></path><circle cx="12" cy="12" r="3"></circle>',
  eyeOff: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"></path><circle cx="12" cy="12" r="3"></circle><line x1="3.5" y1="20.5" x2="20.5" y2="3.5"></line>',
  userPlus: '<circle cx="9" cy="8" r="3"></circle><path d="M2.5 21v-1.5A4.5 4.5 0 0 1 7 15h2"></path><line x1="18" y1="8.5" x2="18" y2="14.5"></line><line x1="15" y1="11.5" x2="21" y2="11.5"></line>',
  login: '<path d="M12 4h6a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-6"></path><line x1="3" y1="12" x2="13.5" y2="12"></line><path d="M9.5 8l4 4-4 4"></path>',
  loader: '<line x1="12" y1="2" x2="12" y2="6"></line><line x1="12" y1="18" x2="12" y2="22" opacity=".3"></line><line x1="4.9" y1="4.9" x2="7.8" y2="7.8" opacity=".5"></line><line x1="16.2" y1="16.2" x2="19.1" y2="19.1" opacity=".2"></line>'
};
function icon(name, size=16, strokeWidth=2){
  return `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]||""}</svg>`;
}

/* ============================================================
   СПРАВОЧНИКИ
============================================================ */
const CATEGORIES = ["Сырьё","Комплектующие","Упаковка","Логистика","Услуги","Оборудование","ИТ и связь"];
const ORDER_STATUS = {
  delivered_on_time:{label:"Доставлен в срок", color:"color:#047857;background:#ecfdf5;border-color:#a7f3d0;"},
  delivered_late:{label:"Доставлен с опозданием", color:"color:#b45309;background:#fffbeb;border-color:#fde68a;"},
  cancelled:{label:"Отменён", color:"color:#be123c;background:#fff1f2;border-color:#fecdd3;"},
  in_progress:{label:"В работе", color:"color:#475569;background:#f1f5f9;border-color:#e2e8f0;"}
};
const ROLES = {
  admin:{label:"Администратор", color:"color:#6d28d9;background:#f5f3ff;border-color:#ddd6fe;"},
  manager:{label:"Менеджер", color:"color:#0369a1;background:#f0f9ff;border-color:#bae6fd;"},
  viewer:{label:"Наблюдатель", color:"color:#64748b;background:#f1f5f9;border-color:#e2e8f0;"}
};
const TIER_STYLE = {
  reliable:{ring:"#0d9488", chip:"color:#0f766e;background:#f0fdfa;border-color:#99f6e4;", dot:"#14b8a6"},
  moderate:{ring:"#d97706", chip:"color:#b45309;background:#fffbeb;border-color:#fde68a;", dot:"#f59e0b"},
  risky:{ring:"#e11d48", chip:"color:#be123c;background:#fff1f2;border-color:#fecdd3;", dot:"#f43f5e"},
  unknown:{ring:"#94a3b8", chip:"color:#64748b;background:#f1f5f9;border-color:#e2e8f0;", dot:"#94a3b8"}
};

function obfuscate(str){ try{ return btoa(unescape(encodeURIComponent(str))); }catch(e){ return str; } }
function money(n){ return new Intl.NumberFormat("ru-RU").format(n) + " ₽"; }
function esc(s){ const d=document.createElement('div'); d.innerText = s==null?'':String(s); return d.innerHTML; }

/* ============================================================
   СИД-ДАННЫЕ
============================================================ */
const seedUsers = [
  {id:"u1", username:"admin", password:obfuscate("admin123"), name:"Главный администратор", role:"admin"},
  {id:"u2", username:"manager", password:obfuscate("manager123"), name:"Ольга Гранина", role:"manager"},
  {id:"u3", username:"viewer", password:obfuscate("viewer123"), name:"Тимур Аскаров", role:"viewer"}
];

const seedSuppliers = [
  {id:"s1",name:"ООО «Стальпром»",category:"Сырьё",inn:"7701234567",city:"Москва",status:"active",
   notes:"Основной поставщик листового металла.",
   contacts:[{id:"c1",name:"Игорь Воронов",role:"Менеджер по продажам",phone:"+7 916 222-10-45",email:"voronov@stalprom.ru"},
             {id:"c2",name:"Анна Лебедева",role:"Бухгалтерия",phone:"+7 495 777-21-09",email:"buh@stalprom.ru"}],
   orders:[{id:"o1",number:"З-1042",date:"2025-09-12",amount:480000,status:"delivered_on_time",quality:5},
           {id:"o2",number:"З-1098",date:"2025-11-18",amount:312000,status:"delivered_on_time",quality:4},
           {id:"o3",number:"З-1151",date:"2026-02-28",amount:275000,status:"delivered_late",quality:4},
           {id:"o4",number:"З-1190",date:"2026-05-20",amount:540000,status:"delivered_on_time",quality:5}]},
  {id:"s2",name:"ТехноСнаб ГК",category:"Комплектующие",inn:"7802345678",city:"Санкт-Петербург",status:"active",
   notes:"Поставки электронных компонентов, сроки нестабильны.",
   contacts:[{id:"c3",name:"Дмитрий Котов",role:"Директор по продажам",phone:"+7 921 555-44-12",email:"kotov@technosnab.ru"}],
   orders:[{id:"o5",number:"З-0921",date:"2025-08-22",amount:156000,status:"delivered_late",quality:3},
           {id:"o6",number:"З-0987",date:"2025-10-28",amount:98000,status:"cancelled",quality:1},
           {id:"o7",number:"З-1075",date:"2026-03-10",amount:210000,status:"delivered_late",quality:3}]},
  {id:"s3",name:"ПластикГрупп",category:"Упаковка",inn:"5006345671",city:"Казань",status:"active",notes:"",
   contacts:[{id:"c4",name:"Светлана Орлова",role:"Менеджер по клиентам",phone:"+7 843 211-90-30",email:"orlova@plastgroup.ru"},
             {id:"c5",name:"Павел Зимин",role:"Логист",phone:"+7 843 211-90-31",email:"zimin@plastgroup.ru"}],
   orders:[{id:"o8",number:"З-1203",date:"2026-04-05",amount:64000,status:"delivered_on_time",quality:5},
           {id:"o9",number:"З-1217",date:"2026-06-02",amount:71000,status:"delivered_on_time",quality:5}]},
  {id:"s4",name:"ЭнергоКомплект",category:"Оборудование",inn:"6610456782",city:"Екатеринбург",status:"inactive",
   notes:"Договор приостановлен после серии срывов поставки.",
   contacts:[{id:"c6",name:"Олег Мартынов",role:"Менеджер",phone:"+7 343 290-15-77",email:"martynov@energokomplekt.ru"}],
   orders:[{id:"o10",number:"З-0801",date:"2025-07-14",amount:920000,status:"delivered_late",quality:2},
           {id:"o11",number:"З-0844",date:"2025-09-20",amount:410000,status:"cancelled",quality:1},
           {id:"o12",number:"З-0902",date:"2025-11-30",amount:380000,status:"cancelled",quality:1}]},
  {id:"s5",name:"ЛесПромТорг",category:"Сырьё",inn:"2901345692",city:"Архангельск",status:"active",
   notes:"Пиломатериалы и фанера, работаем три года без срывов.",
   contacts:[{id:"c7",name:"Николай Седов",role:"Коммерческий директор",phone:"+7 818 220-14-02",email:"sedov@lesprom.ru"}],
   orders:[{id:"o13",number:"З-0711",date:"2025-06-19",amount:220000,status:"delivered_on_time",quality:5},
           {id:"o14",number:"З-0788",date:"2025-09-02",amount:198000,status:"delivered_on_time",quality:5},
           {id:"o15",number:"З-0955",date:"2025-12-11",amount:264000,status:"delivered_on_time",quality:4},
           {id:"o16",number:"З-1130",date:"2026-04-22",amount:305000,status:"delivered_on_time",quality:5}]},
  {id:"s6",name:"Метизы-Сервис",category:"Комплектующие",inn:"7415456703",city:"Челябинск",status:"active",
   notes:"Крепёж и метизы, средняя стабильность поставок.",
   contacts:[{id:"c8",name:"Артём Балашов",role:"Менеджер по продажам",phone:"+7 351 200-33-19",email:"balashov@metizy-s.ru"}],
   orders:[{id:"o17",number:"З-0654",date:"2025-07-30",amount:87000,status:"delivered_on_time",quality:4},
           {id:"o18",number:"З-0820",date:"2025-10-15",amount:92000,status:"delivered_late",quality:3},
           {id:"o19",number:"З-1041",date:"2026-02-05",amount:76000,status:"delivered_late",quality:3}]},
  {id:"s7",name:"КартонПак",category:"Упаковка",inn:"5260567814",city:"Нижний Новгород",status:"active",
   notes:"Гофрокартон и упаковочные материалы.",
   contacts:[{id:"c9",name:"Елена Фомина",role:"Менеджер по клиентам",phone:"+7 831 270-05-66",email:"fomina@kartonpak.ru"}],
   orders:[{id:"o20",number:"З-0699",date:"2025-08-09",amount:54000,status:"delivered_on_time",quality:5},
           {id:"o21",number:"З-0903",date:"2025-12-02",amount:61000,status:"delivered_on_time",quality:4},
           {id:"o22",number:"З-1162",date:"2026-05-14",amount:58000,status:"delivered_on_time",quality:5}]},
  {id:"s8",name:"ТрансЛогистик",category:"Логистика",inn:"5408678925",city:"Новосибирск",status:"active",
   notes:"Грузоперевозки по Сибири и Уралу.",
   contacts:[{id:"c10",name:"Виктор Гришин",role:"Диспетчер",phone:"+7 383 233-19-40",email:"grishin@translogistic.ru"}],
   orders:[{id:"o23",number:"З-0742",date:"2025-08-25",amount:134000,status:"delivered_late",quality:3},
           {id:"o24",number:"З-0961",date:"2025-12-19",amount:142000,status:"delivered_on_time",quality:4},
           {id:"o25",number:"З-1108",date:"2026-03-27",amount:119000,status:"delivered_late",quality:3}]},
  {id:"s9",name:"ГрузовойЭкспресс",category:"Логистика",inn:"6164789036",city:"Ростов-на-Дону",status:"active",
   notes:"Частые задержки на южном направлении, на контроле.",
   contacts:[{id:"c11",name:"Руслан Демин",role:"Менеджер по перевозкам",phone:"+7 863 200-71-83",email:"demin@gruzexpress.ru"}],
   orders:[{id:"o26",number:"З-0680",date:"2025-07-05",amount:88000,status:"delivered_late",quality:2},
           {id:"o27",number:"З-0815",date:"2025-09-29",amount:95000,status:"cancelled",quality:1},
           {id:"o28",number:"З-1006",date:"2026-01-18",amount:102000,status:"delivered_late",quality:2}]},
  {id:"s10",name:"ЮрКонсалт Групп",category:"Услуги",inn:"7728890147",city:"Москва",status:"active",
   notes:"Юридическое сопровождение сделок и договоров.",
   contacts:[{id:"c12",name:"Марина Севастьянова",role:"Партнёр",phone:"+7 495 600-12-88",email:"sevastyanova@yurconsult.ru"}],
   orders:[{id:"o29",number:"З-0590",date:"2025-06-12",amount:145000,status:"delivered_on_time",quality:5},
           {id:"o30",number:"З-0877",date:"2025-11-08",amount:168000,status:"delivered_on_time",quality:5}]},
  {id:"s11",name:"КлинСервис Про",category:"Услуги",inn:"7825901258",city:"Санкт-Петербург",status:"active",
   notes:"Клининг офисных и складских помещений.",
   contacts:[{id:"c13",name:"Юлия Ракитина",role:"Менеджер",phone:"+7 812 380-44-21",email:"rakitina@clinservicepro.ru"}],
   orders:[{id:"o31",number:"З-0623",date:"2025-07-20",amount:38000,status:"delivered_on_time",quality:4},
           {id:"o32",number:"З-0940",date:"2025-12-05",amount:41000,status:"delivered_late",quality:3}]},
  {id:"s12",name:"СтанкоТех",category:"Оборудование",inn:"5904012369",city:"Пермь",status:"active",
   notes:"Станки и промышленное оборудование под заказ.",
   contacts:[{id:"c14",name:"Андрей Костин",role:"Технический директор",phone:"+7 342 220-90-11",email:"kostin@stankoteh.ru"}],
   orders:[{id:"o33",number:"З-0512",date:"2025-06-28",amount:1250000,status:"delivered_on_time",quality:5},
           {id:"o34",number:"З-0890",date:"2025-11-22",amount:980000,status:"delivered_on_time",quality:4},
           {id:"o35",number:"З-1175",date:"2026-05-30",amount:1120000,status:"in_progress",quality:null}]},
  {id:"s13",name:"ИТ-Интегратор",category:"ИТ и связь",inn:"7704123470",city:"Москва",status:"active",
   notes:"Внедрение и сопровождение учётных систем.",
   contacts:[{id:"c15",name:"Максим Цветков",role:"Руководитель проектов",phone:"+7 499 350-67-04",email:"tsvetkov@it-integrator.ru"},
             {id:"c16",name:"Дарья Полякова",role:"Аккаунт-менеджер",phone:"+7 499 350-67-05",email:"polyakova@it-integrator.ru"}],
   orders:[{id:"o36",number:"З-0455",date:"2025-06-02",amount:540000,status:"delivered_on_time",quality:5},
           {id:"o37",number:"З-0799",date:"2025-10-01",amount:620000,status:"delivered_on_time",quality:5},
           {id:"o38",number:"З-1145",date:"2026-04-28",amount:710000,status:"delivered_on_time",quality:5}]},
  {id:"s14",name:"СвязьТелеком",category:"ИТ и связь",inn:"2309234581",city:"Краснодар",status:"active",
   notes:"Телефония и каналы связи для офисов.",
   contacts:[{id:"c17",name:"Вадим Орешкин",role:"Менеджер по работе с клиентами",phone:"+7 861 210-55-08",email:"oreshkin@svyaztelecom.ru"}],
   orders:[{id:"o39",number:"З-0633",date:"2025-07-22",amount:76000,status:"delivered_on_time",quality:4},
           {id:"o40",number:"З-0918",date:"2025-12-15",amount:81000,status:"delivered_late",quality:3}]},
  {id:"s15",name:"Химснаб Юг",category:"Сырьё",inn:"3414345692",city:"Волгоград",status:"active",
   notes:"Новый поставщик, контракт подписан, поставок пока не было.",
   contacts:[{id:"c18",name:"Георгий Балыкин",role:"Менеджер по продажам",phone:"+7 844 250-30-12",email:"balykin@himsnabyug.ru"}],
   orders:[]},
  {id:"s16",name:"Уральская Металлургическая Компания",category:"Сырьё",inn:"7414456703",city:"Магнитогорск",status:"active",
   notes:"Крупный поставщик, первая поставка в работе.",
   contacts:[{id:"c19",name:"Тимофей Лагутин",role:"Директор по продажам",phone:"+7 351 790-22-04",email:"lagutin@umk-metal.ru"}],
   orders:[{id:"o41",number:"З-1199",date:"2026-06-10",amount:1480000,status:"in_progress",quality:null}]}
];

/* ============================================================
   РАСЧЁТ НАДЁЖНОСТИ
============================================================ */
function computeReliability(orders){
  const finished = orders.filter(o => o.status !== "in_progress");
  if(finished.length === 0) return {score:null, tier:"unknown", label:"Нет данных"};
  const onTime = finished.filter(o => o.status === "delivered_on_time").length;
  const cancelled = finished.filter(o => o.status === "cancelled").length;
  const qualityAvg = finished.reduce((s,o)=> s + (o.quality||0), 0) / finished.length;
  const onTimeRate = onTime / finished.length;
  const cancelRate = cancelled / finished.length;
  let score = onTimeRate*55 + (qualityAvg/5)*45 - cancelRate*35;
  score = Math.max(0, Math.min(100, Math.round(score)));
  let tier="risky", label="Рискованный";
  if(score>=80){tier="reliable"; label="Надёжный";}
  else if(score>=55){tier="moderate"; label="Средний";}
  return {score, tier, label, onTimeRate, cancelRate, qualityAvg};
}

function gaugeSVG(score, tier, size=56){
  const style = TIER_STYLE[tier];
  const r = (size-8)/2, c = 2*Math.PI*r;
  const filled = score==null ? 0 : (score/100)*c;
  return `<div style="position:relative;width:${size}px;height:${size}px;display:flex;align-items:center;justify-content:center;">
    <svg width="${size}" height="${size}" style="transform:rotate(-90deg);">
      <circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="#e2e8f0" stroke-width="6"></circle>
      <circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${style.ring}" stroke-width="6"
        stroke-dasharray="${filled} ${c}" stroke-linecap="round"></circle>
    </svg>
    <span style="position:absolute;font-size:14px;font-weight:600;color:#334155;">${score==null?"—":score}</span>
  </div>`;
}

/* ============================================================
   СОСТОЯНИЕ И ХРАНИЛИЩЕ
============================================================ */
const USERS_KEY = "sb_users_v1";
const SUPPLIERS_KEY = "sb_suppliers_v1";
const SESSION_KEY = "sb_session_v1";

let state = {
  users: [],
  suppliers: [],
  currentUserId: null,
  view: "dashboard",
  selectedId: null,
  search: "",
  categoryFilter: "all",
  tierFilter: "all",
  activeTab: "contacts",
  showSupplierForm: false,
  editingSupplierId: null,
  showContactForm: false,
  showOrderForm: false,
  loginMode: "login",
  loginError: "",
  registerError: "",
  storageError: false
};

function loadData(){
  try{
    const u = localStorage.getItem(USERS_KEY);
    state.users = u ? JSON.parse(u) : seedUsers;
    if(!u) localStorage.setItem(USERS_KEY, JSON.stringify(seedUsers));
  }catch(e){ state.users = seedUsers; state.storageError = true; }
  try{
    const s = localStorage.getItem(SUPPLIERS_KEY);
    state.suppliers = s ? JSON.parse(s) : seedSuppliers;
    if(!s) localStorage.setItem(SUPPLIERS_KEY, JSON.stringify(seedSuppliers));
  }catch(e){ state.suppliers = seedSuppliers; state.storageError = true; }
  try{
    const sess = localStorage.getItem(SESSION_KEY);
    if(sess && state.users.some(u2=>u2.id===sess)) state.currentUserId = sess;
  }catch(e){}
}
function persistUsers(){ try{ localStorage.setItem(USERS_KEY, JSON.stringify(state.users)); }catch(e){ state.storageError = true; } }
function persistSuppliers(){ try{ localStorage.setItem(SUPPLIERS_KEY, JSON.stringify(state.suppliers)); }catch(e){ state.storageError = true; } }
function persistSession(){ try{ if(state.currentUserId) localStorage.setItem(SESSION_KEY, state.currentUserId); else localStorage.removeItem(SESSION_KEY); }catch(e){} }

function currentUser(){ return state.users.find(u=>u.id===state.currentUserId) || null; }
function enrichedSuppliers(){ return state.suppliers.map(s => ({...s, reliability: computeReliability(s.orders)})); }
function getSupplier(id){ return enrichedSuppliers().find(s=>s.id===id) || null; }
function role(){ const u = currentUser(); return u ? u.role : null; }
function canEdit(){ return role()==="admin" || role()==="manager"; }
function canDelete(){ return role()==="admin"; }
function isAdmin(){ return role()==="admin"; }

/* ============================================================
   ДЕЙСТВИЯ (вызываются из inline onclick/oninput)
============================================================ */
function render(){ document.getElementById("app").innerHTML = currentUser() ? renderMainApp() : renderLogin(); }

function doLogin(){
  state.loginError = "";
  const username = document.getElementById("loginUsername").value.trim();
  const password = document.getElementById("loginPassword").value;
  const u = state.users.find(x => x.username.toLowerCase() === username.toLowerCase());
  if(!u || u.password !== obfuscate(password)){ state.loginError = "Неверный логин или пароль."; render(); return; }
  state.currentUserId = u.id; persistSession();
  state.view = "dashboard";
  render();
}
function doRegister(){
  state.registerError = "";
  const name = document.getElementById("regName").value.trim();
  const username = document.getElementById("regUsername").value.trim();
  const password = document.getElementById("regPassword").value;
  const confirm = document.getElementById("regConfirm").value;
  if(!name || !username || !password){ state.registerError = "Заполните все поля."; render(); return; }
  if(password !== confirm){ state.registerError = "Пароли не совпадают."; render(); return; }
  if(state.users.some(x => x.username.toLowerCase() === username.toLowerCase())){ state.registerError = "Такой логин уже занят."; render(); return; }
  const newUser = {id:"u"+Date.now(), username, password:obfuscate(password), name, role:"viewer"};
  state.users.push(newUser); persistUsers();
  state.currentUserId = newUser.id; persistSession();
  state.view = "dashboard";
  render();
}
function setLoginMode(mode){ state.loginMode = mode; state.loginError=""; state.registerError=""; render(); }
function togglePwd(id, btn){
  const input = document.getElementById(id);
  input.type = input.type === "password" ? "text" : "password";
  btn.innerHTML = icon(input.type === "password" ? "eye" : "eyeOff", 14);
}
function doLogout(){ state.currentUserId = null; persistSession(); render(); }

function setView(v){ state.view = v; render(); }
function openDetail(id){ state.selectedId = id; state.activeTab = "contacts"; state.view = "detail"; render(); }

function updateSearch(v){ state.search = v; renderResultsPanel(); }
function updateCategoryFilter(v){ state.categoryFilter = v; renderResultsPanel(); }
function updateTierFilter(v){ state.tierFilter = v; renderResultsPanel(); }
function filteredSuppliers(){
  const q = state.search.trim().toLowerCase();
  return enrichedSuppliers().filter(s=>{
    const ms = !q || s.name.toLowerCase().includes(q) || s.city.toLowerCase().includes(q);
    const mc = state.categoryFilter==="all" || s.category===state.categoryFilter;
    const mt = state.tierFilter==="all" || s.reliability.tier===state.tierFilter;
    return ms && mc && mt;
  });
}
function renderResultsPanel(){
  const el = document.getElementById("resultsPanel");
  if(el) el.innerHTML = buildSupplierTable(filteredSuppliers());
}

function openSupplierForm(id){ state.editingSupplierId = id || null; state.showSupplierForm = true; render(); }
function closeSupplierForm(){ state.showSupplierForm = false; state.editingSupplierId = null; render(); }
function saveSupplierForm(){
  const name = document.getElementById("supName").value.trim();
  const city = document.getElementById("supCity").value.trim();
  if(!name || !city) return;
  const data = {
    name, city,
    category: document.getElementById("supCategory").value,
    inn: document.getElementById("supInn").value.trim(),
    status: document.getElementById("supStatus").value,
    notes: document.getElementById("supNotes").value.trim()
  };
  if(state.editingSupplierId){
    state.suppliers = state.suppliers.map(s => s.id===state.editingSupplierId ? {...s, ...data} : s);
  }else{
    state.suppliers.push({...data, id:"s"+Date.now(), contacts:[], orders:[]});
  }
  persistSuppliers();
  state.showSupplierForm = false; state.editingSupplierId = null;
  render();
}
function deleteSupplier(id){
  if(!confirm("Удалить поставщика? Это действие нельзя отменить.")) return;
  state.suppliers = state.suppliers.filter(s=>s.id!==id);
  persistSuppliers();
  if(state.selectedId===id){ state.view="list"; state.selectedId=null; }
  render();
}

function setActiveTab(tab){ state.activeTab = tab; render(); }

function openContactForm(){ state.showContactForm = true; render(); }
function closeContactForm(){ state.showContactForm = false; render(); }
function saveContactForm(){
  const name = document.getElementById("ctName").value.trim();
  const phone = document.getElementById("ctPhone").value.trim();
  if(!name || !phone) return;
  const contact = {id:"c"+Date.now(), name, phone,
    role: document.getElementById("ctRole").value.trim(),
    email: document.getElementById("ctEmail").value.trim()};
  state.suppliers = state.suppliers.map(s => s.id===state.selectedId ? {...s, contacts:[...s.contacts, contact]} : s);
  persistSuppliers();
  state.showContactForm = false;
  render();
}
function deleteContact(cid){
  if(!confirm("Удалить контакт?")) return;
  state.suppliers = state.suppliers.map(s => s.id===state.selectedId ? {...s, contacts:s.contacts.filter(c=>c.id!==cid)} : s);
  persistSuppliers();
  render();
}

function openOrderForm(){ state.showOrderForm = true; render(); }
function closeOrderForm(){ state.showOrderForm = false; render(); }
function saveOrderForm(){
  const number = document.getElementById("orNumber").value.trim();
  const date = document.getElementById("orDate").value;
  const amount = Number(document.getElementById("orAmount").value);
  if(!number || !date || !amount) return;
  const order = {id:"o"+Date.now(), number, date, amount,
    status: document.getElementById("orStatus").value,
    quality: Number(document.getElementById("orQuality").value)};
  state.suppliers = state.suppliers.map(s => s.id===state.selectedId ? {...s, orders:[order, ...s.orders]} : s);
  persistSuppliers();
  state.showOrderForm = false;
  render();
}
function deleteOrder(oid){
  if(!confirm("Удалить заказ?")) return;
  state.suppliers = state.suppliers.map(s => s.id===state.selectedId ? {...s, orders:s.orders.filter(o=>o.id!==oid)} : s);
  persistSuppliers();
  render();
}

function changeUserRole(uid, newRole){
  state.users = state.users.map(u => u.id===uid ? {...u, role:newRole} : u);
  persistUsers();
  render();
}
function deleteUserAccount(uid){
  if(!confirm("Удалить пользователя?")) return;
  state.users = state.users.filter(u=>u.id!==uid);
  persistUsers();
  render();
}

/* ============================================================
   ШАБЛОНЫ: ЭКРАН ВХОДА
============================================================ */
function renderLogin(){
  const isLogin = state.loginMode === "login";
  return `
  <div class="login-screen">
    <div class="login-wrap">
      <div class="login-brand">
        <div class="logo">${icon("building",19)}</div>
        <div><div class="title">SupplyBase</div><div class="subtitle">управление поставщиками</div></div>
      </div>
      <div class="login-card">
        <div class="login-tabs">
          <button class="login-tab ${isLogin?'active':''}" onclick="setLoginMode('login')">${icon("login",14)} Вход</button>
          <button class="login-tab ${!isLogin?'active':''}" onclick="setLoginMode('register')">${icon("userPlus",14)} Регистрация</button>
        </div>
        ${isLogin ? `
          <div class="login-fields">
            <div class="field"><label>Логин</label><input id="loginUsername" type="text" placeholder="username"></div>
            <div class="field">
              <label>Пароль</label>
              <div class="pwd-wrap">
                <span class="lock" style="position:absolute;left:10px;top:50%;transform:translateY(-50%);color:#94a3b8;">${icon("lock",14)}</span>
                <input id="loginPassword" type="password" placeholder="••••••••" style="padding-left:32px;padding-right:34px;" onkeydown="if(event.key==='Enter')doLogin()">
                <button type="button" class="pwd-toggle" onclick="togglePwd('loginPassword', this)">${icon("eye",14)}</button>
              </div>
            </div>
            ${state.loginError ? `<p class="login-error">${esc(state.loginError)}</p>` : ""}
            <button class="login-submit" onclick="doLogin()">Войти</button>
          </div>
          <div class="login-demo">
            <p class="ttl">Демо-доступы:</p>
            <p>admin / admin123 — администратор</p>
            <p>manager / manager123 — менеджер</p>
            <p>viewer / viewer123 — наблюдатель</p>
          </div>
        ` : `
          <div class="login-fields">
            <div class="field"><label>Имя</label><input id="regName" type="text" placeholder="Имя и фамилия"></div>
            <div class="field"><label>Логин</label><input id="regUsername" type="text" placeholder="username"></div>
            <div class="field">
              <label>Пароль</label>
              <div class="pwd-wrap">
                <span class="lock" style="position:absolute;left:10px;top:50%;transform:translateY(-50%);color:#94a3b8;">${icon("lock",14)}</span>
                <input id="regPassword" type="password" placeholder="••••••••" style="padding-left:32px;">
              </div>
            </div>
            <div class="field"><label>Повторите пароль</label><input id="regConfirm" type="password" placeholder="••••••••" onkeydown="if(event.key==='Enter')doRegister()"></div>
            ${state.registerError ? `<p class="login-error">${esc(state.registerError)}</p>` : ""}
            <button class="login-submit" onclick="doRegister()">Создать аккаунт</button>
          </div>
        `}
      </div>
      <p class="login-footnote">Демонстрационная авторизация: данные хранятся локально в вашем браузере (localStorage), не используйте реальные пароли.</p>
    </div>
  </div>`;
}

/* ============================================================
   ШАБЛОНЫ: ОСНОВНОЕ ПРИЛОЖЕНИЕ
============================================================ */
function renderMainApp(){
  const u = currentUser();
  const r = ROLES[u.role];
  let body = "";
  if(state.view === "dashboard") body = renderDashboard();
  else if(state.view === "list") body = renderSupplierList();
  else if(state.view === "detail") body = renderSupplierDetail();
  else if(state.view === "admin" && isAdmin()) body = renderAdminUsers();
  else body = renderDashboard();

  return `
  <aside class="sidebar">
    <div class="brand">
      <div class="logo">${icon("building",18)}</div>
      <div><div class="title">SupplyBase</div><div class="subtitle">управление поставщиками</div></div>
    </div>
    <nav>
      <button class="nav-btn ${state.view==='dashboard'?'active':''}" onclick="setView('dashboard')">${icon("grid",16)} Обзор</button>
      <button class="nav-btn ${state.view==='list'||state.view==='detail'?'active':''}" onclick="setView('list')">${icon("users",16)} Поставщики</button>
      ${isAdmin() ? `<button class="nav-btn ${state.view==='admin'?'active':''}" onclick="setView('admin')">${icon("userCog",16)} Пользователи</button>` : ""}
    </nav>
    ${state.storageError ? `<div class="storage-warn">${icon("alert",12)} Хранилище браузера недоступно</div>` : ""}
    <div class="user-box">
      <div style="min-width:0;">
        <div class="name truncate">${esc(u.name)}</div>
        <span class="chip" style="${r.color}margin-top:4px;font-size:10px;padding:2px 8px;">${r.label}</span>
      </div>
      <button onclick="doLogout()" title="Выйти" style="background:none;border:none;color:#94a3b8;flex-shrink:0;">${icon("logout",16)}</button>
    </div>
  </aside>
  <main>${body}</main>
  ${state.showSupplierForm && canEdit() ? renderSupplierModal() : ""}
  `;
}

/* ---------- Обзор ---------- */
function renderDashboard(){
  const list = enrichedSuppliers();
  const active = list.filter(s=>s.status==="active").length;
  const totalOrders = list.reduce((s,x)=>s+x.orders.length,0);
  const scored = list.filter(s=>s.reliability.score!=null);
  const avgScore = scored.length ? Math.round(scored.reduce((s,x)=>s+x.reliability.score,0)/scored.length) : null;
  const atRisk = list.filter(s=>s.reliability.tier==="risky").length;
  const top = [...scored].sort((a,b)=>b.reliability.score-a.reliability.score).slice(0,3);
  const bottom = [...scored].sort((a,b)=>a.reliability.score-b.reliability.score).slice(0,3);

  function rankRow(s){
    const st = TIER_STYLE[s.reliability.tier];
    return `<button class="rank-row" onclick="openDetail('${s.id}')">
      <div class="row" style="gap:8px;min-width:0;"><span class="dot" style="background:${st.dot};"></span><span class="truncate" style="font-size:14px;">${esc(s.name)}</span></div>
      <span style="font-size:12px;font-weight:500;color:#64748b;flex-shrink:0;">${s.reliability.score}/100</span>
    </button>`;
  }

  return `
  <div class="page">
    <h1 class="page-title">Обзор</h1>
    <p class="page-sub">Состояние базы поставщиков и надёжность по заказам.</p>
    <div class="stat-grid">
      <div class="stat-card"><div class="label">${icon("building",16)} Поставщиков всего</div><div class="value">${list.length}</div></div>
      <div class="stat-card"><div class="label">${icon("check",16)} Активных</div><div class="value">${active}</div></div>
      <div class="stat-card"><div class="label">${icon("list",16)} Заказов в истории</div><div class="value">${totalOrders}</div></div>
      <div class="stat-card"><div class="label">${icon("package",16)} Средняя надёжность</div><div class="value">${avgScore!=null?avgScore+' / 100':'—'}</div>
        ${atRisk>0?`<div class="alert">${icon("alert",11)} ${atRisk} в зоне риска</div>`:""}
      </div>
    </div>
    <div class="panel-grid">
      <div class="card" style="padding:16px;">
        <p style="font-size:14px;font-weight:600;margin:0 0 10px;">Самые надёжные</p>
        ${top.length? top.map(rankRow).join("") : '<p style="font-size:12px;color:#94a3b8;">Недостаточно данных.</p>'}
      </div>
      <div class="card" style="padding:16px;">
        <p style="font-size:14px;font-weight:600;margin:0 0 10px;">Требуют внимания</p>
        ${bottom.length? bottom.map(rankRow).join("") : '<p style="font-size:12px;color:#94a3b8;">Недостаточно данных.</p>'}
      </div>
    </div>
    <button class="btn" style="margin-top:24px;padding:0;color:#0f766e;font-weight:500;" onclick="setView('list')">Перейти к списку поставщиков ${icon("chevronRight",15)}</button>
  </div>`;
}

/* ---------- Список поставщиков ---------- */
function buildSupplierTable(list){
  if(list.length===0) return `<div class="empty">Поставщики не найдены.</div>`;
  return list.map(s=>{
    const st = TIER_STYLE[s.reliability.tier];
    return `<button class="table-row" onclick="openDetail('${s.id}')">
      <div style="min-width:0;"><p style="margin:0;font-size:14px;font-weight:500;" class="truncate">${esc(s.name)}</p><p style="margin:0;font-size:12px;color:#94a3b8;">${s.status==='active'?'Активен':'Неактивен'}</p></div>
      <span>${esc(s.category)}</span>
      <span>${esc(s.city)}</span>
      <span>${s.orders.length}</span>
      <span class="chip" style="${st.chip}width:fit-content;"><span class="dot" style="background:${st.dot};"></span>${s.reliability.label}</span>
      <span style="color:#cbd5e1;">${icon("chevronRight",16)}</span>
    </button>`;
  }).join("");
}
function renderSupplierList(){
  return `
  <div class="page">
    <div class="row" style="justify-content:space-between;">
      <div><h1 class="page-title">Поставщики</h1><p class="page-sub">База поставщиков, контакты и рейтинг надёжности.</p></div>
      ${canEdit() ? `<button class="btn btn-dark" onclick="openSupplierForm()">${icon("plus",16)} Новый поставщик</button>` : ""}
    </div>
    <div class="filters">
      <div class="search-wrap">${icon("search",15)}<input type="text" placeholder="Поиск по названию или городу" value="${esc(state.search)}" oninput="updateSearch(this.value)"></div>
      <select onchange="updateCategoryFilter(this.value)">
        <option value="all" ${state.categoryFilter==='all'?'selected':''}>Все категории</option>
        ${CATEGORIES.map(c=>`<option value="${c}" ${state.categoryFilter===c?'selected':''}>${c}</option>`).join("")}
      </select>
      <select onchange="updateTierFilter(this.value)">
        <option value="all" ${state.tierFilter==='all'?'selected':''}>Любая надёжность</option>
        <option value="reliable" ${state.tierFilter==='reliable'?'selected':''}>Надёжные</option>
        <option value="moderate" ${state.tierFilter==='moderate'?'selected':''}>Средние</option>
        <option value="risky" ${state.tierFilter==='risky'?'selected':''}>Рискованные</option>
      </select>
    </div>
    <div class="table-wrap">
      <div class="table-head"><span>Поставщик</span><span>Категория</span><span>Город</span><span>Заказов</span><span>Надёжность</span><span></span></div>
      <div id="resultsPanel">${buildSupplierTable(filteredSuppliers())}</div>
    </div>
  </div>`;
}

/* ---------- Карточка поставщика ---------- */
function renderSupplierDetail(){
  const s = getSupplier(state.selectedId);
  if(!s){ state.view="list"; return renderSupplierList(); }
  const r = s.reliability;
  const st = TIER_STYLE[r.tier];

  const metrics = r.score!=null ? `
    <div class="metric-grid">
      <div class="metric-card"><div class="label">Доля поставок в срок</div><div class="value">${Math.round(r.onTimeRate*100)}%</div></div>
      <div class="metric-card"><div class="label">Средняя оценка качества</div><div class="value">${r.qualityAvg.toFixed(1)} / 5</div></div>
      <div class="metric-card"><div class="label">Доля отмен</div><div class="value">${Math.round(r.cancelRate*100)}%</div></div>
    </div>` : "";

  const actions = (canEdit()||canDelete()) ? `
    <div class="detail-actions">
      ${canEdit() ? `<button class="btn btn-outline btn-sm" onclick="openSupplierForm('${s.id}')">${icon("pencil",13)} Изменить</button>` : ""}
      ${canDelete() ? `<button class="btn btn-danger btn-sm" onclick="deleteSupplier('${s.id}')">${icon("trash",13)} Удалить</button>` : ""}
    </div>` : "";

  return `
  <div class="page">
    <button class="back-link" onclick="setView('list')">${icon("arrowLeft",15)} Все поставщики</button>
    <div class="card detail-head">
      <div style="min-width:0;">
        <div class="row" style="gap:8px;">
          <h1>${esc(s.name)}</h1>
          <span class="chip" style="${s.status==='active'?'color:#475569;background:#f8fafc;border-color:#e2e8f0;':'color:#94a3b8;background:#f1f5f9;border-color:#e2e8f0;'}font-size:11px;">${s.status==='active'?'Активен':'Неактивен'}</span>
        </div>
        <p class="detail-meta">${esc(s.category)} · ${esc(s.city)} · ИНН ${esc(s.inn)}</p>
        ${s.notes ? `<p class="detail-notes">${esc(s.notes)}</p>` : ""}
        ${actions}
      </div>
      <div class="gauge-wrap">
        ${gaugeSVG(r.score, r.tier, 84)}
        <span class="chip" style="${st.chip}">${r.label}</span>
      </div>
    </div>
    ${metrics}
    <div class="tabs">
      <button class="tab-btn ${state.activeTab==='contacts'?'active':''}" onclick="setActiveTab('contacts')">${icon("users",14)} Контакты (${s.contacts.length})</button>
      <button class="tab-btn ${state.activeTab==='orders'?'active':''}" onclick="setActiveTab('orders')">${icon("list",14)} История заказов (${s.orders.length})</button>
    </div>
    ${state.activeTab==='contacts' ? renderContactsTab(s) : renderOrdersTab(s)}
  </div>`;
}

function renderContactsTab(s){
  const toolbar = canEdit() ? `<div class="tab-toolbar"><button class="btn btn-dark btn-sm" onclick="openContactForm()">${icon("plus",13)} Добавить контакт</button></div>` : "";
  const form = state.showContactForm && canEdit() ? `
    <div class="form-card">
      <div class="field"><label>Имя</label><input id="ctName" type="text" placeholder="Имя и фамилия"></div>
      <div class="field"><label>Должность</label><input id="ctRole" type="text" placeholder="Например, менеджер"></div>
      <div class="field"><label>Телефон</label><input id="ctPhone" type="text" placeholder="+7 900 000-00-00"></div>
      <div class="field"><label>E-mail</label><input id="ctEmail" type="text" placeholder="name@company.ru"></div>
      <div class="form-actions">
        <button class="btn btn-outline btn-sm" onclick="closeContactForm()">Отмена</button>
        <button class="btn btn-dark btn-sm" onclick="saveContactForm()">Сохранить контакт</button>
      </div>
    </div>` : "";
  const list = s.contacts.length===0 ? `<p class="empty">Контакты пока не добавлены.</p>` : `
    <div class="contact-grid">
      ${s.contacts.map(c=>`
        <div class="contact-card">
          <div>
            <p class="name">${esc(c.name)}</p>
            <p class="role">${esc(c.role)}</p>
            <p class="line">${icon("phone",12)} ${esc(c.phone)}</p>
            <p class="line">${icon("mail",12)} ${esc(c.email)}</p>
          </div>
          ${canEdit() ? `<button class="icon-del" onclick="deleteContact('${c.id}')">${icon("trash",14)}</button>` : ""}
        </div>`).join("")}
    </div>`;
  return `<div style="margin-top:18px;">${toolbar}${form}${list}</div>`;
}

function renderOrdersTab(s){
  const toolbar = canEdit() ? `<div class="tab-toolbar"><button class="btn btn-dark btn-sm" onclick="openOrderForm()">${icon("plus",13)} Добавить заказ</button></div>` : "";
  const form = state.showOrderForm && canEdit() ? `
    <div class="form-card">
      <div class="field"><label>Номер заказа</label><input id="orNumber" type="text" placeholder="З-1234"></div>
      <div class="field"><label>Дата</label><input id="orDate" type="date"></div>
      <div class="field"><label>Сумма, ₽</label><input id="orAmount" type="number" placeholder="100000"></div>
      <div class="field"><label>Статус</label>
        <select id="orStatus">${Object.entries(ORDER_STATUS).map(([k,v])=>`<option value="${k}">${v.label}</option>`).join("")}</select>
      </div>
      <div class="field"><label>Оценка качества (1–5)</label><input id="orQuality" type="number" min="1" max="5" value="3"></div>
      <div class="form-actions">
        <button class="btn btn-outline btn-sm" onclick="closeOrderForm()">Отмена</button>
        <button class="btn btn-dark btn-sm" onclick="saveOrderForm()">Сохранить заказ</button>
      </div>
    </div>` : "";
  const sorted = [...s.orders].sort((a,b)=> new Date(b.date) - new Date(a.date));
  const table = sorted.length===0 ? `<p class="empty">Заказов пока нет.</p>` : `
    <div class="order-table">
      <div class="order-head"><span>№</span><span>Дата</span><span>Сумма</span><span>Статус</span><span>Качество</span><span></span></div>
      ${sorted.map(o=>{
        const st = ORDER_STATUS[o.status];
        return `<div class="order-row">
          <span style="font-weight:500;">${esc(o.number)}</span>
          <span style="color:#475569;display:flex;align-items:center;gap:6px;">${icon("clock",13)} ${esc(o.date)}</span>
          <span style="color:#475569;">${money(o.amount)}</span>
          <span class="chip" style="${st.color}width:fit-content;">${st.label}</span>
          <span style="color:#475569;">${o.quality?o.quality+' / 5':'—'}</span>
          ${canEdit() ? `<button class="icon-del" onclick="deleteOrder('${o.id}')">${icon("trash",14)}</button>` : "<span></span>"}
        </div>`;
      }).join("")}
    </div>`;
  return `<div style="margin-top:18px;">${toolbar}${form}${table}</div>`;
}

/* ---------- Управление пользователями ---------- */
function renderAdminUsers(){
  return `
  <div class="page page-narrow">
    <h1 class="page-title">Пользователи</h1>
    <p class="page-sub">Управление доступом сотрудников к системе.</p>
    <div class="table-wrap" style="margin-top:22px;">
      <div class="table-head" style="grid-template-columns:1fr 140px 160px 32px;"><span>Сотрудник</span><span>Логин</span><span>Роль</span><span></span></div>
      ${state.users.map(u=>`
        <div class="table-row" style="grid-template-columns:1fr 140px 160px 32px;cursor:default;">
          <div style="min-width:0;"><p style="margin:0;font-size:14px;font-weight:500;" class="truncate">${esc(u.name)}</p>${u.id===state.currentUserId?'<p style="margin:0;font-size:11px;color:#0d9488;">это вы</p>':''}</div>
          <span>${esc(u.username)}</span>
          <select onchange="changeUserRole('${u.id}', this.value)" ${u.id===state.currentUserId?'disabled':''} style="font-size:13px;border:1px solid #e2e8f0;border-radius:6px;padding:5px 8px;">
            ${Object.entries(ROLES).map(([k,v])=>`<option value="${k}" ${u.role===k?'selected':''}>${v.label}</option>`).join("")}
          </select>
          <button class="icon-del" onclick="deleteUserAccount('${u.id}')" ${u.id===state.currentUserId?'disabled style="opacity:.3;"':''}>${icon("trash",14)}</button>
        </div>`).join("")}
    </div>
    <p style="font-size:11px;color:#94a3b8;margin-top:12px;">Администратор управляет поставщиками, заказами и удалением. Менеджер добавляет и редактирует, но не удаляет. Наблюдатель — только просмотр.</p>
  </div>`;
}

/* ---------- Модал поставщика ---------- */
function renderSupplierModal(){
  const editing = state.editingSupplierId ? state.suppliers.find(s=>s.id===state.editingSupplierId) : null;
  const v = editing || {name:"",category:CATEGORIES[0],city:"",inn:"",status:"active",notes:""};
  return `
  <div class="modal-overlay" onclick="if(event.target===this) closeSupplierForm()">
    <div class="modal-box">
      <div class="modal-box-head">
        <h2>${editing ? "Изменить поставщика" : "Новый поставщик"}</h2>
        <button onclick="closeSupplierForm()">${icon("x",18)}</button>
      </div>
      <div class="form-card" style="padding:0;border:none;margin:0;">
        <div class="field full"><label>Название компании</label><input id="supName" type="text" value="${esc(v.name)}" placeholder="ООО «Компания»"></div>
        <div class="field"><label>Категория</label>
          <select id="supCategory">${CATEGORIES.map(c=>`<option value="${c}" ${v.category===c?'selected':''}>${c}</option>`).join("")}</select>
        </div>
        <div class="field"><label>Город</label><input id="supCity" type="text" value="${esc(v.city)}" placeholder="Москва"></div>
        <div class="field"><label>ИНН</label><input id="supInn" type="text" value="${esc(v.inn)}" placeholder="7701234567"></div>
        <div class="field"><label>Статус</label>
          <select id="supStatus">
            <option value="active" ${v.status==='active'?'selected':''}>Активен</option>
            <option value="inactive" ${v.status==='inactive'?'selected':''}>Неактивен</option>
          </select>
        </div>
        <div class="field full"><label>Заметки</label><textarea id="supNotes" rows="2" placeholder="Особенности работы с поставщиком">${esc(v.notes)}</textarea></div>
        <div class="form-actions">
          <button class="btn btn-outline" onclick="closeSupplierForm()">Отмена</button>
          <button class="btn btn-dark" onclick="saveSupplierForm()">Сохранить</button>
        </div>
      </div>
    </div>
  </div>`;
}

/* ============================================================
   ИНИЦИАЛИЗАЦИЯ
============================================================ */
loadData();
render();