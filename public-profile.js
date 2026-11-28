(() => {
  const cfg = window.SOMOS_CONFIG || {};
  const client = window.supabase?.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
  });
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
  const money = v => Number(v || 0).toLocaleString('es-CL',{style:'currency',currency:'CLP',maximumFractionDigits:0});
  const PENDING_KEY = 'agendaYaPendingBooking';
  const PENDING_TTL = 2 * 60 * 60 * 1000;
  function savePendingDraft(draft){
    const payload = {...draft, savedAt: Date.now()};
    const raw = JSON.stringify(payload);
    sessionStorage.setItem(PENDING_KEY, raw);
    localStorage.setItem(PENDING_KEY, raw);
  }
  function readPendingDraft(){
    try{
      const raw = sessionStorage.getItem(PENDING_KEY) || localStorage.getItem(PENDING_KEY);
      if(!raw) return null;
      const draft = JSON.parse(raw);
      if(!draft?.savedAt || Date.now()-Number(draft.savedAt) > PENDING_TTL){
        clearPendingDraft();
        return null;
      }
      return draft;
    }catch(_){ return null; }
  }
  function clearPendingDraft(){
    sessionStorage.removeItem(PENDING_KEY);
    localStorage.removeItem(PENDING_KEY);
  }
  const imageByCategory = {
    barberia:['assets/category-covers/barberia-01.jpg','assets/category-covers/barberia-02.jpg','assets/category-covers/barberia-03.jpg','assets/category-covers/barberia-04.jpg','assets/category-covers/barberia-05.jpg','assets/category-covers/barberia-06.jpg','assets/category-covers/barberia-07.jpg','assets/category-covers/barberia-08.jpg'],
    peluqueria:['assets/category-covers/peluqueria-01.jpg','assets/category-covers/peluqueria-02.jpg','assets/category-covers/peluqueria-03.jpg','assets/category-covers/peluqueria-04.jpg','assets/category-covers/peluqueria-05.jpg','assets/category-covers/peluqueria-06.jpg','assets/category-covers/peluqueria-07.jpg','assets/category-covers/peluqueria-08.jpg'],
    estetica:['assets/category-covers/estetica-01.jpg','assets/category-covers/estetica-02.jpg','assets/category-covers/estetica-03.jpg','assets/category-covers/estetica-04.jpg','assets/category-covers/estetica-05.jpg','assets/category-covers/estetica-06.jpg','assets/category-covers/estetica-07.jpg','assets/category-covers/estetica-08.jpg'],
    salud:['assets/category-covers/salud-01.jpg','assets/category-covers/salud-02.jpg','assets/category-covers/salud-03.jpg','assets/category-covers/salud-04.jpg','assets/category-covers/salud-05.jpg','assets/category-covers/salud-06.jpg','assets/category-covers/salud-07.jpg','assets/category-covers/salud-08.jpg'],
    bienestar:['assets/category-covers/bienestar-01.jpg','assets/category-covers/bienestar-02.jpg','assets/category-covers/bienestar-03.jpg','assets/category-covers/bienestar-04.jpg','assets/category-covers/bienestar-05.jpg','assets/category-covers/bienestar-06.jpg','assets/category-covers/bienestar-07.jpg','assets/category-covers/bienestar-08.jpg'],
    entrenamiento:['assets/category-covers/entrenamiento-01.jpg','assets/category-covers/entrenamiento-02.jpg','assets/category-covers/entrenamiento-03.jpg','assets/category-covers/entrenamiento-04.jpg','assets/category-covers/entrenamiento-05.jpg','assets/category-covers/entrenamiento-06.jpg','assets/category-covers/entrenamiento-07.jpg','assets/category-covers/entrenamiento-08.jpg'],
    educacion:['assets/category-covers/educacion-01.jpg','assets/category-covers/educacion-02.jpg','assets/category-covers/educacion-03.jpg','assets/category-covers/educacion-04.jpg','assets/category-covers/educacion-05.jpg','assets/category-covers/educacion-06.jpg','assets/category-covers/educacion-07.jpg','assets/category-covers/educacion-08.jpg'],
    'servicios-profesionales':['assets/category-covers/servicios-profesionales-01.jpg','assets/category-covers/servicios-profesionales-02.jpg','assets/category-covers/servicios-profesionales-03.jpg','assets/category-covers/servicios-profesionales-04.jpg','assets/category-covers/servicios-profesionales-05.jpg','assets/category-covers/servicios-profesionales-06.jpg','assets/category-covers/servicios-profesionales-07.jpg','assets/category-covers/servicios-profesionales-08.jpg'],
    hogar:['assets/category-covers/hogar-01.jpg','assets/category-covers/hogar-02.jpg','assets/category-covers/hogar-03.jpg','assets/category-covers/hogar-04.jpg','assets/category-covers/hogar-05.jpg','assets/category-covers/hogar-06.jpg','assets/category-covers/hogar-07.jpg','assets/category-covers/hogar-08.jpg'],
    automotriz:['assets/category-covers/automotriz-01.jpg','assets/category-covers/automotriz-02.jpg','assets/category-covers/automotriz-03.jpg','assets/category-covers/automotriz-04.jpg','assets/category-covers/automotriz-05.jpg','assets/category-covers/automotriz-06.jpg','assets/category-covers/automotriz-07.jpg','assets/category-covers/automotriz-08.jpg'],
    mascotas:['assets/category-covers/mascotas-01.jpg','assets/category-covers/mascotas-02.jpg','assets/category-covers/mascotas-03.jpg','assets/category-covers/mascotas-04.jpg','assets/category-covers/mascotas-05.jpg','assets/category-covers/mascotas-06.jpg','assets/category-covers/mascotas-07.jpg','assets/category-covers/mascotas-08.jpg'],
    otros:['assets/category-covers/otros-01.jpg','assets/category-covers/otros-02.jpg','assets/category-covers/otros-03.jpg','assets/category-covers/otros-04.jpg','assets/category-covers/otros-05.jpg','assets/category-covers/otros-06.jpg','assets/category-covers/otros-07.jpg','assets/category-covers/otros-08.jpg'],
    'pesca-caza':['assets/category-covers/pesca-caza-01.svg','assets/category-covers/pesca-caza-02.svg','assets/category-covers/pesca-caza-03.svg','assets/category-covers/pesca-caza-04.svg','assets/category-covers/pesca-caza-05.svg','assets/category-covers/pesca-caza-06.svg','assets/category-covers/pesca-caza-07.svg','assets/category-covers/pesca-caza-08.svg'],
    'artesania-tejido':['assets/category-covers/artesania-tejido-01.svg','assets/category-covers/artesania-tejido-02.svg','assets/category-covers/artesania-tejido-03.svg','assets/category-covers/artesania-tejido-04.svg','assets/category-covers/artesania-tejido-05.svg','assets/category-covers/artesania-tejido-06.svg','assets/category-covers/artesania-tejido-07.svg','assets/category-covers/artesania-tejido-08.svg']
  };
  function stableCategoryImage(slug, key='') {
    const pool = imageByCategory[slug] || imageByCategory.otros;
    const text = String(key || slug || 'agenda-ya');
    let hash = 0; for (let i=0; i<text.length; i++) hash = ((hash * 31) + text.charCodeAt(i)) >>> 0;
    return pool[hash % pool.length];
  }

  let profileData = null;
  let bookingContextByDate = new Map();
  let bookingMonth = new Date(); bookingMonth.setDate(1);
  let bookingSelectedDate = null;
  let bookingSelectedService = null;
  let bookingSelectedProfessional = null;
  let bookingSelectedSlot = null;
  let bookingSession = null;

  function initials(name){ return String(name || 'AY').trim().split(/\s+/).filter(Boolean).slice(0,2).map(x=>x[0]).join('').toUpperCase() || 'AY'; }
  function params(){ return new URLSearchParams(window.location.search); }
  function todayLocal(){ const d=new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; }
  function dateKey(d){ return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; }
  function parseDateKey(v){ const [y,m,d]=String(v).split('-').map(Number); return new Date(y,m-1,d); }
  function timeToMinutes(v){ const [h,m]=String(v).slice(0,5).split(':').map(Number); return h*60+m; }
  function minutesToTime(v){ return `${String(Math.floor(v/60)).padStart(2,'0')}:${String(v%60).padStart(2,'0')}`; }
  function formatTime(v){ return String(v).slice(0,5); }
  function formatDate(v){ return parseDateKey(v).toLocaleDateString('es-CL',{weekday:'long',day:'numeric',month:'long'}); }
  function normalizePhone(v){ return String(v||'').replace(/\D/g,''); }
  function showError(message){ let robots=document.head.querySelector('meta[name="robots"]'); if(!robots){robots=document.createElement('meta');robots.name='robots';document.head.appendChild(robots);} robots.content='noindex,follow'; $('stateLoading').hidden=true; $('businessProfile').hidden=true; $('stateError').hidden=false; $('errorMessage').textContent=message||'El perfil puede no estar publicado o el enlace puede ser incorrecto.'; }
  function categoryImage(data){ return data?.profile?.cover_url || stableCategoryImage(data?.category?.slug, data?.business?.slug); }
  function mapQuery(p){ return [p.address,p.comuna,p.city].filter(Boolean).join(', '); }
  function renderMap(p){ const query=mapQuery(p); if(!query)return; const encoded=encodeURIComponent(query); $('mapFrame').src=`https://www.google.com/maps?q=${encoded}&output=embed`; $('mapWrap').hidden=false; $('mapLink').href=`https://www.google.com/maps/search/?api=1&query=${encoded}`; $('mapLink').hidden=false; }

  async function loadSimilarBusinesses(categorySlug,currentSlug){
    const section=$('similarSection'),grid=$('similarBusinesses'); if(!categorySlug||!client)return;
    const r=await client.rpc('search_public_businesses',{p_query:'',p_category_slug:categorySlug,p_city:null,p_limit:12,p_offset:0});
    if(r.error||!r.data)return; const items=Array.isArray(r.data.items)?r.data.items:[];
    const similar=items.filter(x=>x.slug&&x.slug!==currentSlug).slice(0,4); if(!similar.length)return;
    grid.innerHTML=similar.map(item=>{
      const cover=item.cover_url||stableCategoryImage(item.category_slug,item.slug);
      const logo=item.logo_url?`<img src="${esc(item.logo_url)}" alt="Logo de ${esc(item.name||'Negocio')}">`:esc(initials(item.name));
      const loc=[item.comuna,item.city].filter(Boolean).join(', ')||'Ubicación no informada';
      const count=Number(item.service_count||0), price=item.min_price!=null?money(item.min_price):'';
      return `<a class="similar-card" href="public-profile.html?slug=${encodeURIComponent(item.slug)}"><div class="similar-cover" style="background-image:url('${esc(cover)}')"><div class="similar-logo">${logo}</div></div><div class="similar-body"><span class="similar-category">${esc(item.category_name||'Servicios')}</span><h3 class="similar-name">${esc(item.name||'Negocio')}</h3><p class="similar-location">${esc(loc)}</p><div class="similar-meta"><span>${count} servicio${count===1?'':'s'}</span>${price?`<strong>Desde ${esc(price)}</strong>`:'<strong>Ver servicios</strong>'}<span class="similar-arrow">→</span></div></div></a>`;
    }).join(''); section.hidden=false;
  }


  // SEO dinámico para cada perfil público publicado.
  // El slug identifica una URL canónica única; los datos proceden de la RPC pública existente.
  function setSeoMeta(data){
    const b=data?.business||{}, p=data?.profile||{}, c=data?.category||{};
    const name=String(b.name||'Negocio en Agenda YA').trim();
    const place=[p.comuna,p.city].filter(Boolean).join(', ');
    const services=Array.isArray(data?.services)?data.services:[];
    const baseDescription=String(p.description||`Conoce los servicios de ${name}${place?` en ${place}`:''} y reserva una hora online con Agenda YA.`).replace(/\s+/g,' ').trim();
    const description=baseDescription.slice(0,300);
    const slug=String(b.slug||params().get('slug')||'').trim();
    const canonical=slug
      ? `https://agenda-ya.cl/public-profile.html?slug=${encodeURIComponent(slug)}`
      : 'https://agenda-ya.cl/explorer.html';
    const image=String(b.logo_url||p.cover_url||'https://agenda-ya.cl/og-agenda-ya.jpg');
    const setMeta=(selector,attr,value)=>{
      let el=document.head.querySelector(selector);
      if(!el){el=document.createElement('meta');const [key,val]=selector.match(/\[(name|property)="([^"]+)"\]/).slice(1);el.setAttribute(key,val);document.head.appendChild(el);}
      el.setAttribute(attr,value);
    };
    document.title=`${name}${c.name?` · ${c.name}`:''} | Agenda YA`;
    setMeta('meta[name="description"]','content',description);
    setMeta('meta[name="robots"]','content','index,follow,max-image-preview:large,max-snippet:-1');
    setMeta('meta[property="og:type"]','content','business.business');
    setMeta('meta[property="og:title"]','content',document.title);
    setMeta('meta[property="og:description"]','content',description);
    setMeta('meta[property="og:url"]','content',canonical);
    setMeta('meta[property="og:image"]','content',image);
    setMeta('meta[name="twitter:card"]','content','summary_large_image');
    setMeta('meta[name="twitter:title"]','content',document.title);
    setMeta('meta[name="twitter:description"]','content',description);
    let link=document.head.querySelector('link[rel="canonical"]');
    if(!link){link=document.createElement('link');link.rel='canonical';document.head.appendChild(link);}
    link.href=canonical;

    const addressParts=[p.address,p.comuna,p.city].filter(Boolean);
    const schema={
      '@context':'https://schema.org',
      '@type':'LocalBusiness',
      name,
      description,
      url:canonical,
      image,
      ...(b.phone||p.phone ? {telephone:String(p.phone||b.phone)} : {}),
      ...(addressParts.length ? {'address':{
        '@type':'PostalAddress',
        ...(p.address?{streetAddress:String(p.address)}:{}),
        ...(p.comuna?{addressLocality:String(p.comuna)}:{}),
        ...(p.city?{addressRegion:String(p.city)}:{}),
        addressCountry:'CL'
      }} : {}),
      ...(p.city?{areaServed:{'@type':'City',name:String(p.city)}}:{}),
      ...(services.length?{hasOfferCatalog:{
        '@type':'OfferCatalog',
        name:`Servicios de ${name}`,
        itemListElement:services.slice(0,30).map((service,index)=>({
          '@type':'Offer',
          itemOffered:{
            '@type':'Service',
            name:String(service.name||`Servicio ${index+1}`),
            ...(service.description?{description:String(service.description)}:{})
          }
        }))
      }}:{})
    };
    let script=document.getElementById('agenda-ya-business-jsonld');
    if(!script){script=document.createElement('script');script.id='agenda-ya-business-jsonld';script.type='application/ld+json';document.head.appendChild(script);}
    script.textContent=JSON.stringify(schema).replace(/</g,'\\u003c');
  }

  function render(data){
    profileData=data; const b=data.business||{},p=data.profile||{},c=data.category||null,services=Array.isArray(data.services)?data.services:[],professionals=Array.isArray(data.professionals)?data.professionals:[];
    setSeoMeta(data); $('businessName').textContent=b.name||'Negocio'; $('category').textContent=c?.name||'Servicios';
    $('location').textContent=[p.comuna,p.city].filter(Boolean).join(', ')||'Ubicación no informada'; $('description').textContent=p.description||'Este negocio aún no ha agregado una descripción pública.';
    $('address').textContent=p.address||'Dirección no publicada'; $('city').textContent=[p.comuna,p.city].filter(Boolean).join(', ');
    const logo=$('logo'); if(b.logo_url)logo.innerHTML=`<img src="${esc(b.logo_url)}" alt="Logo de ${esc(b.name)}">`; else logo.textContent=initials(b.name);
    $('cover').style.backgroundImage=`url("${encodeURI(categoryImage(data))}")`;
    renderMap(p);
    if(p.phone||b.phone||p.whatsapp){
      $('contactPanel').hidden=false; $('contactLocation').textContent=[p.comuna,p.city].filter(Boolean).join(', ')||'Contacto disponible';
      const phone=p.phone||b.phone; if(phone){ $('phone').hidden=false; $('phone').textContent=phone; $('phone').href=`tel:${normalizePhone(phone)}`; }
      const whatsappNumber = normalizePhone(p.whatsapp || p.phone || b.phone); if(whatsappNumber){ $('whatsapp').hidden=false; $('whatsapp').href=`https://wa.me/${whatsappNumber}`; }
    }
    $('serviceSummary').textContent=services.length?`${services.length} servicio${services.length===1?'':'s'} publicado${services.length===1?'':'s'}`:'Servicios publicados por el negocio';
    $('services').innerHTML=services.length?services.map(s=>`<article class="service-card"><div class="service-main"><h3>${esc(s.name||'Servicio')}</h3>${s.description?`<p>${esc(s.description)}</p>`:''}</div><div class="service-meta"><span>${s.duration_minutes?`${esc(s.duration_minutes)} min`:'Duración a consultar'}</span><span class="service-price">${s.price!=null?money(s.price):'Consultar'}</span></div></article>`).join(''):'<p class="empty-note">Este negocio aún no tiene servicios publicados.</p>';
    if(professionals.length){ $('professionalsPanel').hidden=false; $('professionals').innerHTML=professionals.map(pf=>{const name=[pf.first_name,pf.last_name].filter(Boolean).join(' ')||'Profesional';return `<article class="professional"><div class="professional-avatar">${esc(initials(name))}</div><div><h3>${esc(name)}</h3>${pf.bio?`<p>${esc(pf.bio)}</p>`:''}</div></article>`;}).join(''); }
    $('stateLoading').hidden=true; $('stateError').hidden=true; $('businessProfile').hidden=false;
    loadSimilarBusinesses(c?.slug,b.slug).catch(()=>{});
  }

  function bookingServices(){ return Array.isArray(profileData?.services)?profileData.services:[]; }
  function bookingProfessionals(){ return Array.isArray(profileData?.professionals)?profileData.professionals:[]; }
  function windowsForProfessional(p){
    const exceptions=p.availability||[];
    if(exceptions.length){ return {available:exceptions.filter(x=>x.status==='available').map(x=>({start_time:x.start_time,end_time:x.end_time})),blocked:exceptions.filter(x=>x.status==='blocked')}; }
    return {available:p.schedules||[],blocked:[]};
  }
  function bookingBlocksSlot(b){
    const status=String(b?.status||'pending').toLowerCase();
    return !['cancelled','rejected','no_show'].includes(status);
  }
  function slotIsFree(start,end,bookings){ return !(bookings||[]).some(b=>bookingBlocksSlot(b)&&start<timeToMinutes(b.end_time)&&end>timeToMinutes(b.start_time)); }
  function slotsFor(p,s){
    if(!p||!s)return[]; const {available,blocked}=windowsForProfessional(p),duration=Number(s.duration_minutes||0),bookings=p.bookings||[],options=[];
    for(const w of available){ const ws=timeToMinutes(w.start_time),we=timeToMinutes(w.end_time); for(let start=ws;start+duration<=we;start+=15){const end=start+duration; if(!blocked.some(b=>start<timeToMinutes(b.end_time)&&end>timeToMinutes(b.start_time))) options.push({start,end,occupied:!slotIsFree(start,end,bookings),booking:(bookings||[]).find(b=>bookingBlocksSlot(b)&&start<timeToMinutes(b.end_time)&&end>timeToMinutes(b.start_time))||null});} }
    return [...new Map(options.map(x=>[x.start,x])).values()];
  }
  async function fetchBookingContext(date){
    if(bookingContextByDate.has(date))return bookingContextByDate.get(date);
    const r=await client.rpc('get_public_booking_context',{p_slug:profileData?.business?.slug,p_date:date});
    if(r.error)throw r.error; bookingContextByDate.set(date,r.data); return r.data;
  }
  function monthLabel(){ $('bookingMonthLabel').textContent=bookingMonth.toLocaleDateString('es-CL',{month:'long',year:'numeric'}); }
  async function renderBookingCalendar(){
    monthLabel(); const grid=$('bookingCalendar'); grid.innerHTML='';
    const weekdays=['L','M','X','J','V','S','D']; weekdays.forEach(d=>{const e=document.createElement('span');e.className='booking-weekday';e.textContent=d;grid.appendChild(e);});
    const first=new Date(bookingMonth.getFullYear(),bookingMonth.getMonth(),1), last=new Date(bookingMonth.getFullYear(),bookingMonth.getMonth()+1,0);
    const offset=(first.getDay()+6)%7, today=todayLocal();
    for(let i=0;i<offset;i++){const e=document.createElement('span');e.className='booking-day empty';grid.appendChild(e);}
    const days=[];
    for(let day=1;day<=last.getDate();day++){ const d=new Date(bookingMonth.getFullYear(),bookingMonth.getMonth(),day),key=dateKey(d); const e=document.createElement('button'); e.type='button';e.className='booking-day';e.textContent=day;e.dataset.date=key; if(key<today)e.disabled=true; if(key===bookingSelectedDate)e.classList.add('selected'); grid.appendChild(e); days.push({key,e}); }
    await Promise.all(days.map(async item=>{
      if(item.e.disabled)return; item.e.classList.add('loading');
      try{const ctx=await fetchBookingContext(item.key);const has=bookingServices().some(s=>(ctx.professionals||[]).some(p=>slotsFor(p,s).length));item.e.classList.toggle('available',has);item.e.disabled=!has;}catch(_){item.e.disabled=true;}finally{item.e.classList.remove('loading');}
    }));
    grid.querySelectorAll('[data-date]').forEach(btn=>btn.addEventListener('click',()=>selectBookingDate(btn.dataset.date)));
    if(!bookingSelectedDate || !days.some(x=>x.key===bookingSelectedDate&&!x.e.disabled)){
      const firstAvailable=days.find(x=>!x.e.disabled&&x.e.classList.contains('available')); if(firstAvailable) await selectBookingDate(firstAvailable.key);
      else {bookingSelectedDate=null;$('bookingDateLabel').textContent='No hay fechas disponibles en este mes.';$('bookingSlots').innerHTML='';}
    } else await renderBookingSlots();
  }
  async function selectBookingDate(date){ bookingSelectedDate=date; bookingSelectedSlot=null; $('bookingDateLabel').textContent=formatDate(date); persistBookingDraft(); await renderBookingCalendar(); await renderBookingSlots(); }
  async function renderBookingSlots(){
    const wrap=$('bookingSlots');wrap.innerHTML=''; $('bookingAvailability').textContent=''; if(!bookingSelectedDate||!bookingSelectedService||!bookingSelectedProfessional){$('bookingAvailability').textContent='Selecciona servicio, profesional y fecha.';return;}
    const ctx=bookingContextByDate.get(bookingSelectedDate)||await fetchBookingContext(bookingSelectedDate); const p=(ctx.professionals||[]).find(x=>x.id===bookingSelectedProfessional),s=bookingServices().find(x=>x.id===bookingSelectedService); const slots=slotsFor(p,s);
    if(!slots.length){$('bookingAvailability').textContent='No hay horarios disponibles para esta combinación.';return;}
    const free=slots.filter(x=>!x.occupied);
    wrap.innerHTML=slots.map(x=>{
      const start=minutesToTime(x.start),end=minutesToTime(x.end);
      const cls=x.occupied?'booking-slot booking-slot-occupied':'booking-slot';
      const label=x.occupied?'No disponible':`${formatTime(start)} – ${formatTime(end)}`;
      return `<button type="button" class="${cls}" data-start="${start}" data-end="${end}" ${x.occupied?'disabled aria-disabled="true"':''}>${label}</button>`;
    }).join('');
    wrap.querySelectorAll('.booking-slot:not(.booking-slot-occupied)').forEach(btn=>btn.addEventListener('click',()=>{bookingSelectedSlot={start:btn.dataset.start,end:btn.dataset.end};wrap.querySelectorAll('.booking-slot').forEach(x=>x.classList.remove('selected'));btn.classList.add('selected');persistBookingDraft();}));
    $('bookingAvailability').textContent=`${free.length} horario${free.length===1?'':'s'} disponible${free.length===1?'':'s'}${free.length<slots.length?` · ${slots.length-free.length} ocupado${slots.length-free.length===1?'':'s'}`:''}.`;
  }
  function renderBookingServices(){
    const wrap=$('bookingServices');const items=bookingServices();
    wrap.innerHTML=items.length?items.map(s=>`<button type="button" class="booking-choice ${s.id===bookingSelectedService?'selected':''}" data-service="${s.id}"><span><strong>${esc(s.name)}</strong><small>${s.duration_minutes||0} min${s.price!=null?' · '+money(s.price):''}</small></span><b>✓</b></button>`).join(''):'<p class="booking-helper">Este negocio aún no tiene servicios disponibles.</p>';
    wrap.querySelectorAll('[data-service]').forEach(btn=>btn.addEventListener('click',async()=>{bookingSelectedService=btn.dataset.service;wrap.querySelectorAll('.booking-choice').forEach(x=>x.classList.toggle('selected',x===btn));const s=items.find(x=>x.id===bookingSelectedService);$('bookingServiceDescription').textContent=s?.description||'';persistBookingDraft();await renderBookingCalendar();await renderBookingSlots();}));
  }
  function renderBookingProfessionals(){
    const wrap=$('bookingProfessionals'),items=bookingProfessionals();
    if(!bookingSelectedProfessional&&items.length)bookingSelectedProfessional=items[0].id;
    wrap.innerHTML=items.length?items.map(p=>{const name=[p.first_name,p.last_name].filter(Boolean).join(' ')||'Profesional';return `<button type="button" class="booking-choice ${p.id===bookingSelectedProfessional?'selected':''}" data-professional="${p.id}"><span><strong>${esc(name)}</strong><small>${p.bio?esc(p.bio):'Disponible según agenda'}</small></span><b>✓</b></button>`;}).join(''):'<p class="booking-helper">Este negocio aún no tiene profesionales publicados.</p>';
    wrap.querySelectorAll('[data-professional]').forEach(btn=>btn.addEventListener('click',async()=>{bookingSelectedProfessional=btn.dataset.professional;wrap.querySelectorAll('.booking-choice').forEach(x=>x.classList.toggle('selected',x===btn));persistBookingDraft();await renderBookingCalendar();await renderBookingSlots();}));
  }
  async function hydrateBookingIdentity(){
    bookingSession=null; try{const s=await client.auth.getSession();bookingSession=s.data?.session||null;}catch(_){bookingSession=null;}
    const notice=$('bookingAuthNotice');notice.hidden=!!bookingSession;
    if(bookingSession){
      const user=bookingSession.user||{},r=await client.from('profiles').select('full_name,phone').eq('id',user.id).maybeSingle(),p=r.data||{};
      const name=p.full_name||user.user_metadata?.full_name||user.user_metadata?.name||'';const parts=String(name).trim().split(/\s+/).filter(Boolean);
      $('bookingFirstName').value=parts.shift()||'';$('bookingLastName').value=parts.join(' ')||'';$('bookingEmail').value=user.email||'';$('bookingPhone').value=p.phone||user.user_metadata?.phone||'';
    }
  }
  async function openBooking(options={}){
    const pending = readPendingDraft();
    const slug = profileData?.business?.slug || params().get('slug') || '';
    const resume = pending?.slug === slug ? pending : null;
    $('bookingPanel').hidden=false;
    bookingContextByDate=new Map();
    const requestedService=params().get('service');
    bookingSelectedService=resume?.serviceId || (requestedService&&bookingServices().some(x=>x.id===requestedService)?requestedService:null) || bookingServices()[0]?.id || null;
    bookingSelectedProfessional=resume?.professionalId || bookingProfessionals()[0]?.id || null;
    bookingSelectedDate=resume?.date || null;
    bookingSelectedSlot=resume?.slot || null;
    bookingMonth=resume?.date ? parseDateKey(resume.date) : parseDateKey(todayLocal());
    bookingMonth.setDate(1);
    renderBookingServices();
    renderBookingProfessionals();
    try{ await hydrateBookingIdentity(); }catch(_){}
    if(resume){
      if(resume.firstName) $('bookingFirstName').value=resume.firstName;
      if(resume.lastName) $('bookingLastName').value=resume.lastName;
      if(resume.email) $('bookingEmail').value=resume.email;
      if(resume.phone) $('bookingPhone').value=resume.phone;
      if(resume.notes) $('bookingNotes').value=resume.notes;
    }
    await renderBookingCalendar();
    if(resume?.date && bookingSelectedDate){
      await renderBookingSlots();
      if(resume.slot?.start){
        await restorePendingSlot(resume);
      }
    }
    if(options.scroll !== false) $('bookingPanel').scrollIntoView({behavior:'smooth',block:'start'});
  }
  function closeBooking(){ $('bookingPanel').hidden=true; }
  function draftFromForm(){return {slug:profileData?.business?.slug||params().get('slug')||'',date:bookingSelectedDate,serviceId:bookingSelectedService,professionalId:bookingSelectedProfessional,slot:bookingSelectedSlot,firstName:$('bookingFirstName').value.trim(),lastName:$('bookingLastName').value.trim(),email:$('bookingEmail').value.trim(),phone:$('bookingPhone').value.trim(),notes:$('bookingNotes').value.trim(),returnUrl:`public-profile.html?slug=${encodeURIComponent(profileData?.business?.slug||params().get('slug')||'')}`};}
  function persistBookingDraft(){
    const d=draftFromForm();
    if(d.slug&&d.date&&d.serviceId&&d.professionalId&&d.slot?.start){
      d.slot={start:String(d.slot.start).slice(0,5),end:String(d.slot.end||'').slice(0,5)};
      savePendingDraft(d);
    }
  }
  async function restorePendingSlot(resume, attempts=4){
    const start=String(resume?.slot?.start||'').slice(0,5);
    const end=String(resume?.slot?.end||'').slice(0,5);
    if(!start)return false;
    for(let i=0;i<attempts;i++){
      const target=Array.from(document.querySelectorAll('#bookingSlots .booking-slot')).find(btn=>String(btn.dataset.start||'').slice(0,5)===start && (!end || String(btn.dataset.end||'').slice(0,5)===end));
      if(target){
        if(!target.disabled && !target.classList.contains('booking-slot-occupied')){
          bookingSelectedSlot={start:String(target.dataset.start).slice(0,5),end:String(target.dataset.end).slice(0,5)};
          document.querySelectorAll('#bookingSlots .booking-slot').forEach(x=>x.classList.remove('selected'));
          target.classList.add('selected');
          persistBookingDraft();
          return true;
        }
        bookingSelectedSlot=null;
        $('bookingStatus').textContent='El horario que habías seleccionado ya fue ocupado. Selecciona otro horario disponible.';
        return false;
      }
      await new Promise(resolve=>setTimeout(resolve,120));
    }
    return false;
  }
  async function confirmBooking(){
    if(!bookingSelectedService||!bookingSelectedProfessional||!bookingSelectedDate||!bookingSelectedSlot){$('bookingStatus').textContent='Selecciona servicio, profesional, fecha y horario.';return;}
    const first=$('bookingFirstName').value.trim(),last=$('bookingLastName').value.trim(),email=$('bookingEmail').value.trim(),phone=$('bookingPhone').value.trim();
    if(!first||!last||(!email&&!phone)){ $('bookingStatus').textContent='Completa nombre, apellido y al menos un medio de contacto.';return; }
    if(!bookingSession){ savePendingDraft(draftFromForm());$('bookingStatus').textContent='Necesitas iniciar sesión para confirmar la reserva. Tu selección quedará guardada.';$('bookingAuthNotice').hidden=false;$('bookingLogin').focus();return; }
    const service=bookingServices().find(x=>x.id===bookingSelectedService),start=bookingSelectedSlot.start,end=bookingSelectedSlot.end;
    const btn=$('confirmBooking');btn.disabled=true;btn.textContent='Confirmando…';$('bookingStatus').textContent='Verificando disponibilidad…';
    const r=await client.rpc('create_public_booking',{p_slug:profileData.business.slug,p_client_first_name:first,p_client_last_name:last,p_client_email:email||null,p_client_phone:phone||null,p_service_id:service.id,p_professional_id:bookingSelectedProfessional,p_booking_date:bookingSelectedDate,p_start_time:start,p_end_time:end,p_notes:$('bookingNotes').value.trim()||null});
    btn.disabled=false;btn.textContent='Confirmar reserva →';
    if(r.error){const map={AUTH_REQUIRED:'Tu sesión expiró. Inicia sesión nuevamente.',BOOKING_OVERLAP:'Ese horario acaba de ser ocupado. Elige otro horario.',OUTSIDE_SCHEDULE:'Ese horario está fuera del horario del profesional.',OUTSIDE_AVAILABILITY:'Ese horario ya no está disponible.',SERVICE_NOT_AVAILABLE:'El servicio seleccionado ya no está disponible.',PROFESSIONAL_NOT_AVAILABLE:'El profesional seleccionado ya no está disponible.',BOOKING_DURATION_INVALID:'La duración del servicio no coincide con el horario seleccionado.'};$('bookingStatus').textContent=map[r.error.message]||r.error.message;bookingContextByDate.delete(bookingSelectedDate);await renderBookingCalendar();return;}
    const x=r.data||{};$('bookingSuccess').hidden=false;$('bookingSuccessText').textContent=`${x.service_name||service.name} con ${x.professional_name||'el profesional seleccionado'}, el ${formatDate(bookingSelectedDate)} de ${formatTime(x.start_time||start)} a ${formatTime(x.end_time||end)}. Tu solicitud quedó registrada como pendiente.`;$('bookingStatus').textContent='';clearPendingDraft();bookingContextByDate.delete(bookingSelectedDate);
  }

  $('reserveButton').addEventListener('click',openBooking);
  $('closeBooking').addEventListener('click',closeBooking);
  $('bookingPrevMonth').addEventListener('click',async()=>{bookingMonth.setMonth(bookingMonth.getMonth()-1);bookingContextByDate=new Map();await renderBookingCalendar();});
  $('bookingNextMonth').addEventListener('click',async()=>{bookingMonth.setMonth(bookingMonth.getMonth()+1);bookingContextByDate=new Map();await renderBookingCalendar();});
  $('confirmBooking').addEventListener('click',confirmBooking);
  $('bookingLogin').addEventListener('click',()=>{const draft=draftFromForm();savePendingDraft(draft);location.href=`login.html?return=${encodeURIComponent(draft.returnUrl)}`;});
  $('whatsapp').addEventListener('click',(event)=>{
    const href=$('whatsapp').getAttribute('href')||'';
    if(!/^https:\/\/wa\.me\/\d+$/.test(href)){ event.preventDefault(); return; }
    event.preventDefault();
    window.location.href=href;
  });

  async function init(){
    if(!client)return showError('No fue posible inicializar la conexión con Agenda Ya.');
    const slug=params().get('slug')?.trim();if(!slug)return showError('Este enlace no contiene el identificador público del negocio.');
    const r=await client.rpc('get_public_business_profile',{p_slug:slug});
    if(r.error||!r.data){const msg=r.error?.message||'';if(/NOT_FOUND|not found/i.test(msg))return showError('El negocio no existe o ya no está disponible públicamente.');if(/NOT_PUBLISHED|published/i.test(msg))return showError('Este negocio todavía no está publicado en el marketplace.');return showError('No pudimos cargar el perfil público en este momento.');}
    render(r.data);
    // Registra la visita al perfil público para que el propietario la reciba en su campana.
    // La RPC valida publicación, evita auto-visitas y deduplica por visitante/perfil/día.
    try {
      const visitBusinessId = r.data?.business?.id;
      if (visitBusinessId) {
        const visit = await client.rpc('register_business_profile_view', {
          p_business_id: visitBusinessId,
          p_slug: r.data?.business?.slug || slug
        });
        if (visit.error) console.warn('Agenda Ya: no se pudo registrar la visita al perfil público:', visit.error.message || visit.error);
      }
    } catch (visitError) {
      console.warn('Agenda Ya: error registrando visita al perfil público:', visitError);
    }
    const pending=readPendingDraft();
    const currentSlug=r.data?.business?.slug || slug;
    if(params().get('book')==='1'){setTimeout(()=>openBooking({scroll:true}),180);return;}
    if(pending?.slug === currentSlug){
      try{
        const s=await client.auth.getSession();
        if(s.data?.session?.user){
          setTimeout(()=>openBooking({scroll:true}),120);
        }
      }catch(_){}
    }
  }
  ['bookingFirstName','bookingLastName','bookingEmail','bookingPhone','bookingNotes'].forEach(id=>$(id)?.addEventListener('input',persistBookingDraft));
  init();
})();
