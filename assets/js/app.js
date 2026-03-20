/* ===== KING STORE – app.js ===== */

// ============================================================
// DATA
// ============================================================
const GAMES = [
  // Popular
  {id:'ml',   name:'Mobile Legends: Bang Bang', pub:'Moonton',       icon:'⚔️',  bg:'linear-gradient(135deg,#1a1a2e,#3c1f42)', currency:'Diamond', section:'popular', cat:'game'},
  {id:'ff',   name:'Free Fire',                 pub:'Garena',        icon:'🔥',  bg:'linear-gradient(135deg,#200122,#6f0000)', currency:'Diamond', section:'popular', cat:'game'},
  {id:'pubg', name:'PUBG Mobile',               pub:'Tencent',       icon:'🎯',  bg:'linear-gradient(135deg,#1a0a2e,#2d1b69)', currency:'UC',       section:'popular', cat:'game'},
  {id:'genshin',name:'Genshin Impact',          pub:'HoYoverse',     icon:'✨',  bg:'linear-gradient(135deg,#0d1b2a,#1b4332)', currency:'Crystal',  section:'popular', cat:'game'},
  {id:'valoran',name:'VALORANT',                pub:'Riot Games',    icon:'🔫',  bg:'linear-gradient(135deg,#0f1c3a,#1a2d5a)', currency:'VP',       section:'popular', cat:'game'},
  {id:'steam',  name:'Steam Wallet Code',       pub:'Valve',         icon:'🎮',  bg:'linear-gradient(135deg,#1b2838,#171a21)', currency:'USD',      section:'popular', cat:'voucher'},
  // New
  {id:'hok',  name:'Honor of Kings',            pub:'Tencent',       icon:'👑',  bg:'linear-gradient(135deg,#2d1a00,#5a3800)', currency:'Token',   section:'new', cat:'game'},
  {id:'bigo', name:'Bigo Live',                 pub:'Bigo',          icon:'🎙️', bg:'linear-gradient(135deg,#004d40,#00796b)', currency:'Diamond', section:'new', cat:'voucher'},
  {id:'ninth',name:'The Ninth Relic',           pub:'MiHoYo',        icon:'🏛️', bg:'linear-gradient(135deg,#1a237e,#283593)', currency:'Crystal', section:'new', cat:'game'},
  {id:'mico', name:'MICO Live Chat',            pub:'MICO',          icon:'📡',  bg:'linear-gradient(135deg,#880e4f,#c2185b)', currency:'Coin',    section:'new', cat:'voucher'},
  {id:'yoho', name:'YoHo Voice Chat',           pub:'YoHo',          icon:'🎤',  bg:'linear-gradient(135deg,#0d47a1,#1565c0)', currency:'Coin',    section:'new', cat:'voucher'},
  {id:'bookbot',name:'Bookbot Kids',            pub:'Bookbot',       icon:'📚',  bg:'linear-gradient(135deg,#e65100,#ef6c00)', currency:'IDR',     section:'new', cat:'voucher'},
  // Game section
  {id:'efcm', name:'EA SPORTS FC Mobile',       pub:'EA Sports',     icon:'⚽',  bg:'linear-gradient(135deg,#004d00,#2e7d32)', currency:'FC Coins', section:'game', cat:'game'},
  {id:'rov',  name:'Arena of Valor',            pub:'Garena',        icon:'🏆',  bg:'linear-gradient(135deg,#1a237e,#311b92)', currency:'Voucher', section:'game', cat:'game'},
  {id:'cod',  name:'Call of Duty Mobile',       pub:'Activision',    icon:'💥',  bg:'linear-gradient(135deg,#1c1c1c,#37474f)', currency:'CP',      section:'game', cat:'game'},
  {id:'ml2',  name:'Magic Chess: Go Go',        pub:'Moonton',       icon:'♟️',  bg:'linear-gradient(135deg,#0f2027,#203a43)', currency:'Diamond', section:'game', cat:'game'},
  {id:'wr',   name:'Wild Rift',                 pub:'Riot Games',    icon:'🗡️', bg:'linear-gradient(135deg,#0a2342,#126872)', currency:'Wild Core',section:'game', cat:'game'},
  {id:'8ball',name:'8 Ball Pool',               pub:'Miniclip',      icon:'🎱',  bg:'linear-gradient(135deg,#1a237e,#1565c0)', currency:'Coin',    section:'game', cat:'game'},
  {id:'afk',  name:'AFK Journey',               pub:'Lilith Games',  icon:'🧙',  bg:'linear-gradient(135deg,#4a148c,#6a1b9a)', currency:'Diamond', section:'game', cat:'game'},
  {id:'eggy', name:'Eggy Party',                pub:'NetEase',       icon:'🥚',  bg:'linear-gradient(135deg,#f57f17,#e65100)', currency:'Gem',     section:'game', cat:'game'},
  {id:'lolwr',name:'League of Legends',         pub:'Riot Games',    icon:'🏅',  bg:'linear-gradient(135deg,#1a2d5a,#0d3b7a)', currency:'RP',      section:'game', cat:'game'},
  {id:'tiktok',name:'TikTok Coins',             pub:'ByteDance',     icon:'🎵',  bg:'linear-gradient(135deg,#010101,#1a1a1a)', currency:'Coin',    section:'game', cat:'voucher'},
  // Voucher section
  {id:'google',name:'Google Play',              pub:'Google',        icon:'🎪',  bg:'linear-gradient(135deg,#1a237e,#283593)', currency:'IDR',     section:'voucher', cat:'voucher'},
  {id:'appstr',name:'App Store',                pub:'Apple',         icon:'🍎',  bg:'linear-gradient(135deg,#37474f,#546e7a)', currency:'IDR',     section:'voucher', cat:'voucher'},
  {id:'spotify',name:'Spotify Premium',         pub:'Spotify',       icon:'🎵',  bg:'linear-gradient(135deg,#1db954,#145224)', currency:'IDR',     section:'voucher', cat:'voucher'},
  {id:'yt',    name:'YouTube Premium',          pub:'Google',        icon:'▶️',  bg:'linear-gradient(135deg,#cc0000,#8b0000)', currency:'IDR',     section:'voucher', cat:'voucher'},
  {id:'tinder',name:'Tinder',                   pub:'Match Group',   icon:'🔥',  bg:'linear-gradient(135deg,#e61e72,#c0145c)', currency:'Gold',    section:'voucher', cat:'voucher'},
  {id:'yalla', name:'Yalla Ludo',               pub:'Yalla',         icon:'🎲',  bg:'linear-gradient(135deg,#e65100,#bf360c)', currency:'Coin',    section:'voucher', cat:'voucher'},
];

const PRODUCTS = {
  ml:  [{id:1,amt:86,price:19000,pop:false},{id:2,amt:172,price:38000},{id:3,amt:257,price:56000},{id:4,amt:344,price:75000},{id:5,amt:514,price:112000,pop:true},{id:6,amt:706,price:153000},{id:7,amt:878,price:191000,pop:true},{id:8,amt:1050,price:229000},{id:9,amt:1412,price:307000},{id:10,amt:2195,price:477000},{id:11,amt:3688,price:800000},{id:12,amt:100,price:29000,pass:true,name:'Weekly Pass'},{id:13,amt:500,price:99000,pass:true,name:'Monthly Pass'}],
  ff:  [{id:1,amt:70,price:15000},{id:2,amt:140,price:29000},{id:3,amt:355,price:74000,pop:true},{id:4,amt:720,price:149000,pop:true},{id:5,amt:1450,price:299000},{id:6,amt:2180,price:449000},{id:7,amt:3640,price:749000},{id:8,amt:60,price:25000,pass:true,name:'Weekly Member'}],
  pubg:[{id:1,amt:60,price:15000},{id:2,amt:120,price:29000},{id:3,amt:325,price:75000,pop:true},{id:4,amt:660,price:149000},{id:5,amt:1800,price:399000,pop:true},{id:6,amt:3850,price:799000},{id:7,amt:8100,price:1599000}],
  genshin:[{id:1,amt:60,price:15000},{id:2,amt:300,price:74000,pop:true},{id:3,amt:980,price:244000},{id:4,amt:1980,price:489000,pop:true},{id:5,amt:3280,price:799000},{id:6,amt:6480,price:1589000}],
  valoran:[{id:1,amt:475,price:80000},{id:2,amt:1000,price:160000,pop:true},{id:3,amt:2050,price:319000},{id:4,amt:3650,price:559000,pop:true},{id:5,amt:5350,price:799000}],
  steam:[{id:1,amt:5,price:80000},{id:2,amt:10,price:160000,pop:true},{id:3,amt:20,price:315000},{id:4,amt:50,price:780000,pop:true},{id:5,amt:100,price:1550000}],
  hok: [{id:1,amt:60,price:15000},{id:2,amt:300,price:74000,pop:true},{id:3,amt:680,price:169000},{id:4,amt:1280,price:299000,pop:true}],
  cod: [{id:1,amt:80,price:18000},{id:2,amt:400,price:89000,pop:true},{id:3,amt:800,price:175000},{id:4,amt:2000,price:435000,pop:true}],
  tiktok:[{id:1,amt:70,price:15000},{id:2,amt:350,price:74000,pop:true},{id:3,amt:700,price:149000},{id:4,amt:1400,price:295000,pop:true},{id:5,amt:3500,price:725000}],
  google:[{id:1,amt:25000,price:26000,name:'Rp 25.000'},{id:2,amt:50000,price:52000,pop:true,name:'Rp 50.000'},{id:3,amt:100000,price:103000,name:'Rp 100.000'},{id:4,amt:200000,price:206000,pop:true,name:'Rp 200.000'},{id:5,amt:500000,price:515000,name:'Rp 500.000'}],
  spotify:[{id:1,amt:1,price:54990,name:'1 Bulan'},{id:2,amt:3,price:164970,pop:true,name:'3 Bulan'},{id:3,amt:12,price:659880,pop:true,name:'12 Bulan'}],
  yt:  [{id:1,amt:1,price:59000,name:'1 Bulan'},{id:2,amt:3,price:177000,pop:true,name:'3 Bulan'},{id:3,amt:12,price:648000,pop:true,name:'12 Bulan'}],
};
['bigo','ninth','mico','yoho','bookbot','ml2','wr','8ball','afk','eggy','lolwr','efcm','rov','hok','valoran','appstr','tinder','yalla'].forEach(id=>{if(!PRODUCTS[id])PRODUCTS[id]=PRODUCTS.ml;});

let PROMOS = {
  NEWUSER:  {disc:15,bonus:50,  newOnly:true, desc:'Diskon 15% + 50 Bonus Diamond', limit:100, used:23},
  KING10:   {disc:10,bonus:0,   newOnly:false,desc:'Diskon 10% Semua Produk',        limit:500, used:89},
  BONUS100: {disc:0, bonus:100, newOnly:false,desc:'+100 Bonus Diamond Gratis',       limit:200, used:45},
  WEEKEND20:{disc:20,bonus:0,   newOnly:false,desc:'Diskon 20% Akhir Pekan',          limit:300, used:12},
};

let ADMIN_USERS = [
  {id:1,username:'topup_king',  email:'king@gm.com',   saldo:150000, total_topup:14200000, tx:89},
  {id:2,username:'rizky_ml',    email:'rizky@gm.com',  saldo:75000,  total_topup:9800000,  tx:72},
  {id:3,username:'sasha99',     email:'sasha@gm.com',  saldo:50000,  total_topup:7200000,  tx:54},
  {id:4,username:'budi_gamer',  email:'budi@gm.com',   saldo:0,      total_topup:6100000,  tx:48},
  {id:5,username:'anisa_ml',    email:'anisa@gm.com',  saldo:200000, total_topup:5400000,  tx:41},
];

let ALL_TX = [
  {id:2043,type:'topup',  user:'topup_king', prod:'514 Diamonds',  game:'Mobile Legends', uid:'123456789', amt:112000, status:'sukses', time:Date.now()-600000},
  {id:2042,type:'deposit',user:'rizky_ml',   prod:'Deposit GoPay', game:'-',              uid:'-',         amt:200000, status:'sukses', time:Date.now()-1200000},
  {id:2041,type:'topup',  user:'sasha99',    prod:'355 Diamond',   game:'Free Fire',      uid:'987654321', amt:74000,  status:'sukses', time:Date.now()-2400000},
  {id:2040,type:'topup',  user:'budi_gamer', prod:'1050 Diamonds', game:'Mobile Legends', uid:'555111222', amt:229000, status:'pending',time:Date.now()-3600000},
];

// ============================================================
// STATE
// ============================================================
let USER=null, MY_TX=[], currentGame=null, selPkg=null, appliedPromo=null, selPayMethod=null;
let slideIdx=0, slideTimer=null, editingUID=null, gamesExpanded=false;

// ============================================================
// INIT
// ============================================================
document.addEventListener('DOMContentLoaded',()=>{
  const saved=localStorage.getItem('ks_user'), tok=localStorage.getItem('ks_token');
  if(saved&&tok){USER=JSON.parse(saved);MY_TX=JSON.parse(localStorage.getItem('ks_mytx')||'[]');updateHeader();}
  renderAll();
  startSlider();
  document.addEventListener('click',e=>{
    if(!document.getElementById('avatar-wrap')?.contains(e.target)) closeDropdown();
    if(!document.getElementById('search-overlay')?.contains(e.target)&&!document.getElementById('header__search')?.contains(e.target)){
      // keep search open if user clicked inside
    }
  });
});

function renderAll(){
  renderSection('popular-grid','popular');
  renderSection('new-grid','new');
  renderSection('game-grid','game',12);
  renderSection('voucher-grid','voucher');
  renderPromos();
}

// ============================================================
// UTILS
// ============================================================
const fmt=v=>'Rp '+Math.round(v||0).toLocaleString('id-ID');
function timeAgo(ts){const s=Math.floor((Date.now()-ts)/1000);if(s<60)return'Baru saja';if(s<3600)return Math.floor(s/60)+' menit lalu';if(s<86400)return Math.floor(s/3600)+' jam lalu';return Math.floor(s/86400)+' hari lalu';}
function genId(){return Math.floor(Math.random()*9000)+1000;}
function saveUser(){localStorage.setItem('ks_user',JSON.stringify(USER));localStorage.setItem('ks_mytx',JSON.stringify(MY_TX));}

function toast(type,msg){
  const w=document.getElementById('toast-wrap');
  const icons={success:'✅',error:'❌',info:'ℹ️'};
  const el=document.createElement('div');el.className='toast '+type;
  el.innerHTML=`<span>${icons[type]||'ℹ️'}</span><span>${msg}</span>`;
  w.appendChild(el);
  setTimeout(()=>{el.style.transition='.3s';el.style.opacity='0';setTimeout(()=>el.remove(),300);},3800);
}
function showErr(id,msg){const el=document.getElementById(id);if(!el)return;el.textContent=msg;el.classList.add('show');el.style.display='block';}
function hideErr(id){const el=document.getElementById(id);if(!el)return;el.textContent='';el.classList.remove('show');el.style.display='none';}

// ============================================================
// RENDER GAME GRIDS
// ============================================================
function renderSection(gridId, section, limit){
  const grid=document.getElementById(gridId); if(!grid)return;
  let list=GAMES.filter(g=>g.section===section);
  if(limit&&!gamesExpanded) list=list.slice(0,limit);
  grid.innerHTML=list.map(g=>gameTile(g)).join('');
}
function gameTile(g){
  return`<div class="product-tile" onclick="selectGame('${g.id}')">
    <div class="pt-img-fallback" style="background:${g.bg}">${g.icon}</div>
    <div class="pt-wave"></div>
    <div class="pt-name">${g.name}</div>
  </div>`;
}
function expandGames(){
  gamesExpanded=true;
  renderSection('game-grid','game');
  const btn=document.getElementById('expand-game-btn');
  if(btn)btn.style.display='none';
}

function renderPromos(){
  const wrap=document.getElementById('promo-cards'); if(!wrap)return;
  const promoData=[
    {game:'ml', title:'Top Up MLBB & Menangkan Lucky Draw! 💎', desc:'Deposit Diamond MLBB via Bank dan menangkan hadiah Lucky Draw!', offer:'PRIZE', imgBg:'linear-gradient(135deg,#3c1f42,#280031)'},
    {game:'ff', title:'Free Fire Diamond Spesial Weekend 🔥',   desc:'Dapatkan bonus diamond ekstra setiap pembelian di akhir pekan!', offer:'BONUS', imgBg:'linear-gradient(135deg,#6f0000,#200122)'},
    {game:'pubg',title:'PUBG UC Promo Kilat ⚡',                desc:'Top up UC PUBG dengan harga terbaik, proses instan tanpa antri!', offer:'SALE',  imgBg:'linear-gradient(135deg,#1a0a2e,#2d1b69)'},
  ];
  wrap.innerHTML=promoData.map(p=>`
    <div class="promo-card-item" onclick="selectGame('${p.game}')">
      <div class="pci-inner">
        <div class="pci-img-fallback" style="background:${p.imgBg};font-size:50px;border-radius:8px 8px 0 0">${GAMES.find(g=>g.id===p.game)?.icon||'🎮'}</div>
        <div class="pci-offer-badge"><span class="pci-offer-text">${p.offer}</span></div>
        <div class="pci-title">${p.title}</div>
        <div class="pci-desc">${p.desc}</div>
      </div>
    </div>`).join('');
}

// ============================================================
// SEARCH
// ============================================================
function toggleSearch(){
  const o=document.getElementById('search-overlay');
  o.classList.toggle('open');
  if(o.classList.contains('open'))document.getElementById('search-input').focus();
}
function doSearch(q){
  const res=document.getElementById('search-results'); if(!q.trim()){res.innerHTML='';return;}
  const matches=GAMES.filter(g=>g.name.toLowerCase().includes(q.toLowerCase())||g.pub.toLowerCase().includes(q.toLowerCase())).slice(0,8);
  res.innerHTML=matches.length?matches.map(g=>`
    <div class="sr-item" onclick="selectGame('${g.id}');toggleSearch()">
      <div class="sr-thumb" style="background:${g.bg}">${g.icon}</div>
      <div><div class="sr-name">${g.name}</div><div class="sr-pub">${g.pub}</div></div>
    </div>`).join(''):'<div style="padding:16px;text-align:center;color:#666;font-size:14px">Tidak ditemukan</div>';
}

// ============================================================
// SLIDER
// ============================================================
function startSlider(){slideTimer=setInterval(slideNext,5000);}
function goSlide(i){
  const slides=document.querySelectorAll('.banner-slide');
  const dots=document.querySelectorAll('.bdot');
  slides[slideIdx].classList.remove('active');dots[slideIdx].classList.remove('active');
  slideIdx=(i+slides.length)%slides.length;
  slides[slideIdx].classList.add('active');dots[slideIdx].classList.add('active');
}
function slideNext(){goSlide(slideIdx+1);}
function slidePrev(){goSlide(slideIdx-1);}

// ============================================================
// NAVIGATION
// ============================================================
function showPage(id){
  document.getElementById('page-home').style.display='none';
  document.querySelectorAll('.fullpage').forEach(p=>p.classList.remove('active'));
  if(id==='page-home'){document.getElementById('page-home').style.display='block';}
  else{const el=document.getElementById(id);if(el)el.classList.add('active');}
  window.scrollTo(0,0);
}
function goHome(){showPage('page-home');}
function scrollToSection(id){const el=document.getElementById(id);if(el)el.scrollIntoView({behavior:'smooth'});}
function openPage(name,tab){
  if(name==='dashboard'){if(!USER){openModal('login');toast('info','Silakan login terlebih dahulu');return;}
    showPage('page-dashboard');
    const tabEl=[...document.querySelectorAll('#page-dashboard .page-tab')].find(b=>b.textContent.toLowerCase().includes((tab||'overview').toLowerCase()));
    dTab(tab||'overview',tabEl||document.querySelectorAll('#page-dashboard .page-tab')[0]);
  }else if(name==='admin'){if(!USER||USER.role!=='admin'){toast('error','Akses admin diperlukan');return;}
    showPage('page-admin');adminTab('dashboard',document.querySelectorAll('#page-admin .page-tab')[0]);
  }
}

// ============================================================
// SIDEBAR
// ============================================================
function toggleSidebar(){document.getElementById('sidebar').classList.toggle('open');document.getElementById('sidebar-overlay').classList.toggle('open');}
function closeSidebar(){document.getElementById('sidebar').classList.remove('open');document.getElementById('sidebar-overlay').classList.remove('open');}

// ============================================================
// HEADER / AUTH
// ============================================================
function updateHeader(){
  if(!USER)return;
  document.getElementById('guest-btns').classList.add('hidden');
  document.getElementById('user-btns').classList.remove('hidden');
  document.getElementById('nav-saldo').textContent=fmt(USER.saldo);
  const av=document.getElementById('nav-avatar');if(av)av.textContent=(USER.username||'U')[0].toUpperCase();
  document.getElementById('dd-name').textContent=USER.username;
  document.getElementById('dd-email').textContent=USER.email;
  if(USER.role==='admin')document.querySelectorAll('.admin-only').forEach(el=>el.classList.remove('hidden'));
}
function toggleDropdown(){document.getElementById('user-dropdown').classList.toggle('open');}
function closeDropdown(){document.getElementById('user-dropdown').classList.remove('open');}

function doLogin(){
  const email=document.getElementById('l-email').value.trim();
  const pass=document.getElementById('l-pass').value;
  hideErr('l-err');
  if(!email||!pass){showErr('l-err','Email dan password wajib diisi');return;}
  if(pass.length<6){showErr('l-err','Password minimal 6 karakter');return;}
  if(email==='admin@kingstore.id'&&pass==='admin123'){
    USER={id:0,username:'Admin',email,role:'admin',saldo:0,total_topup:0,tx:0,isNew:false};
  } else {
    const ex=ADMIN_USERS.find(u=>u.email===email);
    USER=ex?{...ex,role:'user',isNew:false}:{id:ADMIN_USERS.length+1,username:email.split('@')[0],email,role:'user',saldo:150000,total_topup:0,tx:0,isNew:false};
  }
  MY_TX=JSON.parse(localStorage.getItem('ks_mytx_'+email)||'[]');
  localStorage.setItem('ks_token','tok_'+Date.now());
  saveUser();updateHeader();closeModal('login');
  toast('success',`Selamat datang, ${USER.username}! 👋`);
  if(USER.role==='admin')setTimeout(()=>openPage('admin'),300);
  else setTimeout(()=>openPage('dashboard','overview'),300);
}
function doRegister(){
  const u=document.getElementById('r-user').value.trim();
  const e=document.getElementById('r-email').value.trim();
  const p=document.getElementById('r-pass').value;
  hideErr('r-err');
  if(!u||!e||!p){showErr('r-err','Semua field wajib diisi');return;}
  if(u.length<3){showErr('r-err','Username minimal 3 karakter');return;}
  if(!e.includes('@')){showErr('r-err','Format email tidak valid');return;}
  if(p.length<6){showErr('r-err','Password minimal 6 karakter');return;}
  if(ADMIN_USERS.find(x=>x.email===e)){showErr('r-err','Email sudah terdaftar');return;}
  const newU={id:ADMIN_USERS.length+1,username:u,email:e,saldo:0,total_topup:0,tx:0};
  ADMIN_USERS.push(newU);
  USER={...newU,role:'user',isNew:true};MY_TX=[];
  localStorage.setItem('ks_token','tok_'+Date.now());
  saveUser();updateHeader();closeModal('register');
  toast('success','🎉 Akun berhasil dibuat! Gunakan kode NEWUSER untuk bonus!');
  setTimeout(()=>openPage('dashboard','overview'),300);
}
function doLogout(){
  USER=null;MY_TX=[];
  localStorage.removeItem('ks_token');localStorage.removeItem('ks_user');localStorage.removeItem('ks_mytx');
  document.getElementById('guest-btns').classList.remove('hidden');
  document.getElementById('user-btns').classList.add('hidden');
  document.querySelectorAll('.admin-only').forEach(el=>el.classList.add('hidden'));
  closeDropdown();goHome();toast('info','Sampai jumpa! 👋');
}

// ============================================================
// SELECT GAME / TOPUP
// ============================================================
function selectGame(id){
  const g=GAMES.find(x=>x.id===id); if(!g)return;
  currentGame=g;selPkg=null;appliedPromo=null;
  showPage('page-topup');
  document.getElementById('ghb-thumb').textContent=g.icon;
  document.getElementById('ghb-thumb').style.background=g.bg;
  document.getElementById('ghb-name').textContent=g.name;
  document.getElementById('ghb-pub').textContent=g.pub;
  document.getElementById('uid-input').value='';
  document.getElementById('srv-input').value='';
  document.getElementById('uid-verified').style.display='none';
  document.getElementById('promo-code-input').value='';
  document.getElementById('promo-feedback').textContent='';
  document.getElementById('order-summary').style.display='none';
  // server field
  const noSrv=['steam','google','appstr','spotify','yt','tiktok'];
  document.getElementById('server-field').style.display=noSrv.includes(id)?'none':'block';
  // guide
  const guides={ml:'Buka MLBB → Profil → Salin User ID & Zone ID',ff:'Buka Free Fire → Profil → Salin 9-digit User ID',pubg:'Buka PUBG Mobile → Profil → Salin Character ID',genshin:'Genshin → Menu → Settings → UID',google:'Masukkan email akun Google kamu',steam:'Masukkan email akun Steam kamu'};
  document.getElementById('guide-body').textContent=guides[id]||'Buka game → Profil → Salin User ID kamu';
  renderSkuGrid(id);
}
function renderSkuGrid(gameId){
  const grid=document.getElementById('sku-grid');if(!grid)return;
  const prods=PRODUCTS[gameId]||PRODUCTS.ml;
  const g=GAMES.find(x=>x.id===gameId)||{currency:'Diamond'};
  grid.innerHTML=prods.map(p=>`
    <div class="sku-card" id="sku-${p.id}" onclick="selectSku(${p.id})">
      ${p.pop?'<div class="sku-popular">🔥 POPULER</div>':''}
      <div class="sku-em">${p.pass?'🎫':'💎'}</div>
      <div class="sku-amt">${typeof p.name==='string'?p.name:p.amt.toLocaleString('id-ID')}</div>
      <div class="sku-unit">${typeof p.name==='string'?'':g.currency}</div>
      <div class="sku-price">${fmt(p.price)}</div>
    </div>`).join('');
}
function selectSku(id){
  const prods=PRODUCTS[currentGame?.id]||PRODUCTS.ml;
  selPkg=prods.find(p=>p.id===id);
  document.querySelectorAll('.sku-card').forEach(c=>c.classList.remove('selected'));
  document.getElementById('sku-'+id)?.classList.add('selected');
  updateOrderSummary();
}
function onUidInput(){
  const uid=document.getElementById('uid-input').value.trim();
  if(uid.length>=5){
    const vfy=document.getElementById('uid-verified');vfy.style.display='flex';
    document.getElementById('uv-avatar').textContent=uid[0].toUpperCase();
    document.getElementById('uv-name').textContent='Player_'+uid.slice(-4);
    document.getElementById('uv-sub').textContent='ID: '+uid;
  }else{document.getElementById('uid-verified').style.display='none';}
  updateOrderSummary();
}
function applyPromoCode(){
  const code=document.getElementById('promo-code-input').value.trim().toUpperCase();
  const fb=document.getElementById('promo-feedback');
  if(!code){fb.textContent='';appliedPromo=null;updateOrderSummary();return;}
  const p=PROMOS[code];
  if(!p){fb.innerHTML='<span style="color:#fd573e">❌ Kode promo tidak valid</span>';appliedPromo=null;}
  else if(p.newOnly&&USER&&!USER.isNew){fb.innerHTML='<span style="color:#fd573e">❌ Promo hanya untuk user baru</span>';appliedPromo=null;}
  else if(p.used>=p.limit){fb.innerHTML='<span style="color:#fd573e">❌ Kuota promo habis</span>';appliedPromo=null;}
  else{let b=[];if(p.disc)b.push('Diskon '+p.disc+'%');if(p.bonus)b.push('+'+p.bonus+' bonus unit');
    fb.innerHTML='<span style="color:#06a349">✅ '+b.join(' + ')+' diterapkan!</span>';appliedPromo={code,...p};toast('success','Promo '+code+' berhasil!');}
  updateOrderSummary();
}
function updateOrderSummary(){
  const sum=document.getElementById('order-summary');
  const uid=document.getElementById('uid-input').value.trim();
  if(!selPkg||!uid){sum.style.display='none';return;}
  let finalPrice=selPkg.price;
  if(appliedPromo?.disc)finalPrice=Math.round(finalPrice*(1-appliedPromo.disc/100));
  const srv=document.getElementById('srv-input').value.trim();
  document.getElementById('os-prod').textContent=(selPkg.name||selPkg.amt.toLocaleString('id-ID')+' '+currentGame?.currency)+'  ('+currentGame?.name+')';
  document.getElementById('os-uid').textContent=uid;
  const srvRow=document.getElementById('os-srv-row');
  if(srv&&srvRow){srvRow.style.display='flex';document.getElementById('os-srv').textContent=srv;}
  else if(srvRow)srvRow.style.display='none';
  const pr=document.getElementById('os-promo-row');
  if(appliedPromo&&pr){pr.style.display='flex';document.getElementById('os-promo-val').textContent=appliedPromo.code+(appliedPromo.disc?' (-'+appliedPromo.disc+'%)':'');}
  else if(pr)pr.style.display='none';
  document.getElementById('os-total').textContent=fmt(finalPrice);
  const sr=document.getElementById('os-saldo-row');
  if(USER&&sr){sr.style.display='flex';document.getElementById('os-saldo').textContent=fmt(USER.saldo);}else if(sr)sr.style.display='none';
  sum.style.display='block';
  document.getElementById('buy-err').textContent='';
}
function doBuy(){
  if(!USER){openModal('login');toast('info','Silakan login terlebih dahulu');return;}
  if(!selPkg){toast('error','Pilih paket terlebih dahulu');return;}
  const uid=document.getElementById('uid-input').value.trim();
  if(!uid){toast('error','Masukkan User ID');return;}
  let finalPrice=selPkg.price, bonusUnit=0;
  if(appliedPromo?.disc)finalPrice=Math.round(finalPrice*(1-appliedPromo.disc/100));
  if(appliedPromo?.bonus)bonusUnit=appliedPromo.bonus;
  if(USER.saldo<finalPrice){document.getElementById('buy-err').textContent='Saldo tidak cukup ('+fmt(USER.saldo)+'). Silakan isi saldo dulu.';return;}
  USER.saldo-=finalPrice;USER.total_topup=(USER.total_topup||0)+finalPrice;USER.tx=(USER.tx||0)+1;USER.isNew=false;
  if(appliedPromo)PROMOS[appliedPromo.code].used++;
  const tx={id:genId(),type:'topup',user:USER.username,prod:(selPkg.name||selPkg.amt+' '+currentGame?.currency),game:currentGame?.name||'Game',uid,amt:finalPrice,status:'sukses',time:Date.now()};
  MY_TX.unshift(tx);ALL_TX.unshift(tx);
  const au=ADMIN_USERS.find(u=>u.id===USER.id);if(au){au.saldo=USER.saldo;au.total_topup=USER.total_topup;au.tx=USER.tx;}
  saveUser();document.getElementById('nav-saldo').textContent=fmt(USER.saldo);
  const totalUnit=(selPkg.amt||1)+bonusUnit;
  document.getElementById('success-detail').innerHTML=`
    <div class="sd-row"><span>Game</span><span>${currentGame?.name}</span></div>
    <div class="sd-row"><span>Paket</span><span>${selPkg.name||selPkg.amt.toLocaleString('id-ID')+' '+currentGame?.currency}</span></div>
    <div class="sd-row"><span>User ID</span><span>${uid}</span></div>
    <div class="sd-row"><span>Total</span><span>${fmt(finalPrice)}</span></div>
    <div class="sd-row"><span>No. Transaksi</span><span>#${tx.id}</span></div>`;
  openModal('success');
  toast('success','✅ Berhasil! '+totalUnit.toLocaleString('id-ID')+' '+currentGame?.currency+' terkirim!');
  selPkg=null;appliedPromo=null;
}

// ============================================================
// DASHBOARD
// ============================================================
function dTab(tab,btn){
  ['overview','deposit','history'].forEach(t=>{const el=document.getElementById('dt-'+t);if(el)el.style.display='none';});
  const el=document.getElementById('dt-'+tab);if(el)el.style.display='block';
  document.querySelectorAll('#page-dashboard .page-tab').forEach(b=>b.classList.remove('active'));
  if(btn)btn.classList.add('active');
  if(tab==='overview'||tab==='history')refreshDash();
  if(tab==='deposit'&&USER){const dc=document.getElementById('dep-cur-saldo');if(dc)dc.textContent=fmt(USER.saldo);}
}
function refreshDash(){
  if(!USER)return;
  document.getElementById('d-username').textContent=USER.username;
  document.getElementById('d-email-info').textContent=USER.email;
  document.getElementById('d-saldo').textContent=fmt(USER.saldo);
  document.getElementById('d-topup').textContent=fmt(USER.total_topup||0);
  document.getElementById('d-txcount').textContent=USER.tx||0;
  renderTxList('d-tx-list',MY_TX.slice(0,5));
  renderTxList('h-tx-list',MY_TX,currentTxFilter||'all');
}
let currentTxFilter='all';
function filterTx(f,btn){
  currentTxFilter=f;
  document.querySelectorAll('#dt-history .tx-filter-btn').forEach(b=>b.classList.remove('active'));
  if(btn)btn.classList.add('active');
  renderTxList('h-tx-list',MY_TX,f);
}
function renderTxList(id,data,filter){
  const el=document.getElementById(id);if(!el)return;
  let list=data||[];
  if(filter&&filter!=='all')list=list.filter(t=>t.type===filter);
  el.innerHTML=list.length?list.map(tx=>`
    <div class="tx-item">
      <div class="tx-ico">${tx.type==='deposit'?'💰':'💎'}</div>
      <div class="tx-body"><div class="tx-prod">${tx.prod}</div><div class="tx-meta">${tx.game!=='-'?tx.game+' · ':''}${timeAgo(tx.time)}${tx.uid&&tx.uid!=='-'?' · ID: '+tx.uid:''}</div></div>
      <div class="tx-right"><div class="tx-amt">${fmt(tx.amt)}</div><div class="tx-status ${tx.status}">${tx.status.toUpperCase()}</div></div>
    </div>`).join(''):'<div class="tx-empty">📭 Belum ada transaksi</div>';
}

function setDepAmt(v){const i=document.getElementById('dep-amount');if(i)i.value=v;}
function selPay(el,m){selPayMethod=m;document.querySelectorAll('.pay-method').forEach(e=>e.classList.remove('selected'));el.classList.add('selected');}
function doDeposit(){
  const amt=parseFloat(document.getElementById('dep-amount').value);
  hideErr('dep-err');
  if(!selPayMethod){showErr('dep-err','Pilih metode pembayaran');return;}
  if(!amt||amt<10000){showErr('dep-err','Minimum deposit Rp 10.000');return;}
  USER.saldo=(USER.saldo||0)+amt;USER.tx=(USER.tx||0)+1;
  const tx={id:genId(),type:'deposit',user:USER.username,prod:'Deposit via '+selPayMethod,game:'-',uid:'-',amt,status:'sukses',time:Date.now()};
  MY_TX.unshift(tx);ALL_TX.unshift(tx);
  const au=ADMIN_USERS.find(u=>u.id===USER.id);if(au){au.saldo=USER.saldo;au.tx=USER.tx;}
  saveUser();document.getElementById('nav-saldo').textContent=fmt(USER.saldo);
  document.getElementById('dep-cur-saldo').textContent=fmt(USER.saldo);
  document.getElementById('dep-amount').value='';
  document.querySelectorAll('.pay-method').forEach(e=>e.classList.remove('selected'));selPayMethod=null;
  toast('success','💰 Deposit '+fmt(amt)+' berhasil!');
  refreshDash();dTab('overview',document.querySelectorAll('#page-dashboard .page-tab')[0]);
}

// ============================================================
// ADMIN
// ============================================================
function aTab(tab,btn){
  ['dashboard','users','transactions','products','promos'].forEach(t=>{const el=document.getElementById('at-'+t);if(el)el.style.display='none';});
  const el=document.getElementById('at-'+tab);if(el)el.style.display='block';
  document.querySelectorAll('#page-admin .page-tab').forEach(b=>b.classList.remove('active'));
  if(btn)btn.classList.add('active');
  if(tab==='dashboard')renderAdminDash();
  if(tab==='users')renderAdminUsers(ADMIN_USERS);
  if(tab==='transactions')renderAdminTx(ALL_TX);
  if(tab==='products')renderAdminProducts();
  if(tab==='promos')renderAdminPromos();
}
function renderAdminDash(){
  const todayTx=ALL_TX.filter(t=>Date.now()-t.time<86400000);
  const todayRev=todayTx.reduce((s,t)=>s+(t.type==='topup'?t.amt:0),0);
  const totalRev=ALL_TX.reduce((s,t)=>s+(t.type==='topup'?t.amt:0),0);
  document.getElementById('a-today-rev').textContent=fmt(todayRev);
  document.getElementById('a-today-tx').textContent=todayTx.length;
  document.getElementById('a-total-users').textContent=ADMIN_USERS.length.toLocaleString('id-ID');
  document.getElementById('a-total-rev').textContent=fmt(totalRev);
  const days=['Sen','Sel','Rab','Kam','Jum','Sab','Min'];
  const vals=[8,12,9,15,22,18,11],revs=[1200000,2100000,1650000,3200000,4800000,3900000,2400000];
  const max=Math.max(...vals);
  document.getElementById('admin-chart').innerHTML=vals.map((v,i)=>`
    <div class="bcol"><div class="bc-val">${v}</div>
    <div class="bc-fill" style="height:${Math.round((v/max)*120)}px" title="${v} tx · ${fmt(revs[i])}"></div>
    <div class="bc-lbl">${days[i]}</div></div>`).join('');
  renderAdminLive();
}
function renderAdminLive(){
  const el=document.getElementById('admin-live');if(!el)return;
  el.innerHTML=ALL_TX.slice(0,10).map(t=>`
    <div class="live-item">
      <span>${t.type==='deposit'?'💰':'💎'}</span>
      <div style="flex:1"><div class="li-user">${t.user}</div><div class="li-prod">${t.prod}</div></div>
      <div><div class="li-amt">${fmt(t.amt)}</div></div>
    </div>`).join('');
}
function renderAdminUsers(list){
  const tb=document.getElementById('users-tbody');if(!tb)return;
  tb.innerHTML=list.map((u,i)=>`<tr>
    <td>${i+1}</td><td class="td-bold">${u.username}<div class="td-small">${u.email}</div></td>
    <td style="color:#6242fc;font-weight:700">${fmt(u.saldo)}</td><td>${fmt(u.total_topup)}</td><td>${u.tx}</td>
    <td><button class="act-lnk" onclick="openEditSaldo(${u.id},'${u.username}')">Edit Saldo</button></td></tr>`).join('');
}
function filterAdminUsers(q){renderAdminUsers(ADMIN_USERS.filter(u=>u.username.toLowerCase().includes(q.toLowerCase())||u.email.toLowerCase().includes(q.toLowerCase())));}
function openEditSaldo(id,name){editingUID=id;document.getElementById('esp-name').textContent=name;document.getElementById('esp-amount').value='';document.getElementById('edit-saldo-panel').style.display='block';}
function applyEditSaldo(){
  const amt=parseFloat(document.getElementById('esp-amount').value);
  const act=document.getElementById('esp-action').value;
  if(!amt||amt<=0){toast('error','Jumlah tidak valid');return;}
  const u=ADMIN_USERS.find(x=>x.id===editingUID);if(!u)return;
  u.saldo=act==='add'?u.saldo+amt:Math.max(0,u.saldo-amt);
  if(USER&&USER.id===u.id){USER.saldo=u.saldo;saveUser();document.getElementById('nav-saldo').textContent=fmt(USER.saldo);}
  toast('success','Saldo '+u.username+' → '+fmt(u.saldo));
  document.getElementById('edit-saldo-panel').style.display='none';renderAdminUsers(ADMIN_USERS);
}
function renderAdminTx(list){
  const tb=document.getElementById('tx-tbody');if(!tb)return;
  tb.innerHTML=list.map(t=>`<tr>
    <td>#${t.id}</td><td class="td-bold">${t.user}</td>
    <td>${t.prod}${t.game&&t.game!=='-'?'<div class="td-small">'+t.game+'</div>':''}</td>
    <td style="color:#e8f953;font-weight:700">${fmt(t.amt)}</td>
    <td><span class="st-chip ${t.status}">${t.status.toUpperCase()}</span></td>
    <td class="td-small" style="font-size:12px">${timeAgo(t.time)}</td></tr>`).join('');
}
function filterAdminTx(f,btn){
  document.querySelectorAll('#at-transactions .tx-filter-btn').forEach(b=>b.classList.remove('active'));
  if(btn)btn.classList.add('active');
  renderAdminTx(f==='all'?ALL_TX:ALL_TX.filter(t=>t.type===f));
}
function renderAdminProducts(){
  const tb=document.getElementById('prod-tbody');if(!tb)return;
  let rows=[];
  Object.entries(PRODUCTS).forEach(([gid,prods])=>{
    const g=GAMES.find(x=>x.id===gid);if(!g)return;
    prods.forEach(p=>{rows.push(`<tr>
      <td class="td-bold">${p.name||p.amt.toLocaleString('id-ID')+' '+g.currency}</td>
      <td>${g.name}</td><td style="color:#e8f953;font-weight:700">${fmt(p.price)}</td>
      <td>${p.amt?p.amt.toLocaleString('id-ID')+' '+g.currency:'-'}</td>
      <td><span class="st-chip sukses">Aktif</span></td>
      <td><button class="act-lnk" onclick="toast('info','Edit: ${p.name||p.amt}')">Edit</button></td></tr>`);
    });
  });
  tb.innerHTML=rows.join('');
}
function toggleAddForm(id){const el=document.getElementById(id);if(el)el.style.display=el.style.display==='none'?'flex':'none';}
function addProduct(){
  const name=document.getElementById('np-name').value.trim();
  const price=parseFloat(document.getElementById('np-price').value);
  const diamond=parseInt(document.getElementById('np-diamond').value);
  const gameId=document.getElementById('np-game').value;
  if(!name||!price||!diamond){toast('error','Semua field wajib diisi');return;}
  if(!PRODUCTS[gameId])PRODUCTS[gameId]=[];
  PRODUCTS[gameId].push({id:PRODUCTS[gameId].length+1,name,price,amt:diamond});
  toggleAddForm('add-prod-form');renderAdminProducts();
  toast('success','Produk "'+name+'" berhasil ditambahkan!');
}
function renderAdminPromos(){
  const tb=document.getElementById('promo-tbody');if(!tb)return;
  tb.innerHTML=Object.entries(PROMOS).map(([code,p])=>`<tr>
    <td style="color:#e8f953;font-weight:800;font-size:14px">${code}</td>
    <td>${p.disc?p.disc+'%':'-'}</td><td>${p.bonus?'💎 '+p.bonus:'-'}</td>
    <td style="color:#b6b3c7">${p.desc}</td><td>${p.used} / ${p.limit}</td>
    <td><span class="st-chip ${p.used<p.limit?'sukses':'gagal'}">${p.used<p.limit?'Aktif':'Habis'}</span></td>
    <td><button class="act-lnk red" onclick="deletePromo('${code}')">Hapus</button></td></tr>`).join('');
}
function addPromo(){
  const code=document.getElementById('pr-code').value.trim().toUpperCase();
  const disc=parseFloat(document.getElementById('pr-disc').value)||0;
  const bonus=parseInt(document.getElementById('pr-bonus').value)||0;
  const desc=document.getElementById('pr-desc').value.trim();
  const limit=parseInt(document.getElementById('pr-limit').value)||100;
  if(!code||!desc){toast('error','Kode dan deskripsi wajib diisi');return;}
  if(PROMOS[code]){toast('error','Kode sudah ada');return;}
  PROMOS[code]={disc,bonus,newOnly:false,desc,limit,used:0};
  toggleAddForm('add-promo-form');renderAdminPromos();
  toast('success','Promo "'+code+'" ditambahkan!');
}
function deletePromo(code){if(confirm('Hapus promo '+code+'?')){delete PROMOS[code];renderAdminPromos();toast('success','Promo '+code+' dihapus');}}

// ============================================================
// MODALS
// ============================================================
function openModal(n){const m=document.getElementById('m-'+n);if(m){m.classList.add('open');document.body.style.overflow='hidden';}}
function closeModal(n){const m=document.getElementById('m-'+n);if(m){m.classList.remove('open');document.body.style.overflow='';}}
function switchModal(a,b){closeModal(a);setTimeout(()=>openModal(b),180);}
function modalBgClick(e,n){if(e.target===e.currentTarget)closeModal(n);}

// ============================================================
// LIVE SIMULATION
// ============================================================
const LIVE_NAMES=['arjuna_ml','putra99','dewi_gamer','sari_topup','bima_hero','radit_ff'];
const LIVE_PRODS=['86 Diamonds','514 Diamonds','Weekly Pass','1050 Diamonds','355 Diamond','3688 Diamonds'];
const LIVE_AMTS=[19000,112000,29000,229000,74000,800000];
setInterval(()=>{
  if(!document.getElementById('page-admin')?.classList.contains('active'))return;
  if(document.getElementById('at-dashboard')?.style.display==='none')return;
  const ni=Math.floor(Math.random()*LIVE_NAMES.length),gi=Math.floor(Math.random()*LIVE_PRODS.length);
  ALL_TX.unshift({id:genId(),type:'topup',user:LIVE_NAMES[ni],prod:LIVE_PRODS[gi],game:'Mobile Legends',uid:Math.floor(Math.random()*999999999).toString(),amt:LIVE_AMTS[gi],status:'sukses',time:Date.now()});
  ALL_TX=ALL_TX.slice(0,100);renderAdminLive();
},5000);
