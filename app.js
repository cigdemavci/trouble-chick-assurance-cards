'use strict';
const VERSION = '5.0.0';
const $ = id => document.getElementById(id);
const escapeHTML = text => String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const num = n => String(n).padStart(2,'0');
const ids = C.map(row=>row[0]);
const choices = ['PASS','FAIL','INCONCLUSIVE'];
const paths = {
  grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  arrow:'M4 12h16m-7-7 7 7-7 7',back:'M20 12H4m7 7-7-7 7-7',
  share:'M9 8 15 5M9 16l6 3M9 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0M22 5a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0M22 19a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0',
  play:'M7 4 20 12 7 20z',pause:'M8 4v16m8-16v16',
  check:'M4 12l5 5L20 6',x:'M5 5l14 14M19 5 5 19',ask:'M8 8a4 4 0 1 1 6 3.5Q12 12 12 15M12 19v.4',
  bolt:'M14 2 4 14h7l-1 8L20 9h-7z',book:'M12 6Q6 3 2 5v14q5-2 10 1 5-3 10-1V5Q17 3 12 6v14',
  lab:'M9 3h6M10 3v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3M8 14h8',
  evidence:'M6 3h12v18H6zM9 8h6m-6 4h6m-6 4h4',
  star:'M12 2l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z',
  folder:'M2 6V4h7l3 3h10v13H2z',school:'M2 9l10-5 10 5-10 5zM6 12v5q6 5 12 0v-5M22 9v8',
};
const icon = name => `<svg class="icon" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`;
function action(id, glyph, label, style='', short=false){
  return `<button type="button" id="${id}" class="${style}" aria-label="${label}" title="${label}">${icon(glyph)}${short?'':`<span class="hideSmall">${label}</span>`}</button>`;
}
let memoryOnly = false;
function read(key){
  try{const x=JSON.parse(localStorage.getItem(key));return x && typeof x==='object' && !Array.isArray(x) ? x : {}}
  catch {memoryOnly=true;return {}}
}
const prefs = read('tc.preferences');
let progress = read('tc.progress.v2');
let ticks = read('chick');
try{if (prefs.still===undefined) prefs.still=localStorage.getItem('chick-still')==='1'}catch{memoryOnly=true}
const params=new URLSearchParams(location.search);
let lang=[params.get('lang'), prefs.lang, navigator.language.startsWith('tr')?'tr':'en'].find(v=>['tr','en'].includes(v));
const t=(en,tr)=>lang==='tr'?tr:en;
function save(key,data){
  try{localStorage.setItem(key,JSON.stringify(data))}catch{memoryOnly=true}
  warn();
}
// Reload before a targeted write so a stale tab keeps other missions intact.
function refreshProgress(){
  if(memoryOnly)return;
  const latest=read('tc.progress.v2');
  if(!memoryOnly)progress=latest;
}
function refreshTicks(){
  if(memoryOnly)return;
  const latest=read('chick');
  if(!memoryOnly)ticks=latest;
}
window.addEventListener('storage',e=>{
  if(!e.key||e.key==='tc.progress.v2'){refreshProgress();drawProgress()}
  if(!e.key||e.key==='chick'){
    refreshTicks();
    document.querySelectorAll('[data-tick]').forEach(el=>el.checked=!!ticks[el.dataset.tick]);
  }
});
function warn(){
  $('warning').textContent=memoryOnly?t('Storage is unavailable. Keep this tab open to retain new progress.','Tarayıcı kaydı kullanılamıyor. Yeni ilerlemeni korumak için bu sekmeyi açık tut.'):'';
}
const modes=['play','learn','lab'];
let id=ids.includes(params.get('card'))?params.get('card'):ids.includes(prefs.last)?prefs.last:'gates';
let mode=modes.includes(params.get('mode'))?params.get('mode'):'play';
let lastChoice=null;
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const cardText=k=>lang==='tr'?TR[k]:C[ids.indexOf(k)].slice(1,6);
const correct=k=>progress[k]?.solved===true;
const done=()=>ids.filter(correct).length;
const today=()=>{const d=new Date();return ids[Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000)%ids.length]};
const go = (offset)=>navigate(ids[(ids.indexOf(id)+offset+ids.length)%ids.length]);
function cardURL(k=id,m=mode){
  const url=new URL(location.href);
  url.search=new URLSearchParams({card:k,mode:m,lang}); url.hash=''; return url.href;
}
function navigate(k, nextMode=mode){
  if(!ids.includes(k)||!modes.includes(nextMode))return;
  id=k;mode=nextMode;lastChoice=null;prefs.last=id;save('tc.preferences',prefs);
  render();
  if($('mission').getBoundingClientRect().top < 0) $('mission').scrollIntoView();
}
function render(){
  document.documentElement.lang=lang;
  document.title=cardText(id)[0]+' · Trouble Chick';
  try{history.replaceState(null,'',cardURL())}catch{}
  $('tools').innerHTML=action('browse','grid',t('Missions','Görevler'))+
    action('portfolio','folder',t('Portfolio','Portföy'))+
    action('move',prefs.still?'play':'pause',prefs.still?t('Play animations','Animasyonları başlat'):t('Pause animations','Animasyonları duraklat'),'square',true)+
    `<div id="lang">${['en','tr'].map(l=>`<button lang="${l}" aria-label="${l==='tr'?'Türkçe':'English'}" aria-pressed="${lang===l}" data-lang="${l}">${l.toUpperCase()}</button>`).join('')}</div>`;
  $('intro').innerHTML=`<div><div class="slogan">${t('Trust me. <em>Actually, don’t.</em>','Bana güven. <em>Ya da güvenme.</em>')}</div><p>${t('Trouble Chick is an AI engineer. Check the evidence behind each claim.','Belalı Civciv bir yapay zekâ mühendisi. Her iddiasını kanıtlarla karşılaştır.')}</p></div>`+
    action('daily','star',t('Today’s trouble','Günün vakası'));
  $('footer').innerHTML=`<div><strong>Trouble Chick · v${VERSION}</strong><p>${t('Practice only. Use fictional projects and data. Progress stays in this browser.','Yalnızca eğitim amaçlı. Hayalî proje ve veriler kullan. İlerlemen bu tarayıcıda kalır.')}</p></div>
    <div class="links"><a href="Trouble_Chick_Cards.pdf" download>${t('Print deck','Kartları yazdır')} (PDF · EN)</a><a href="https://github.com/cigdemavci/ise-lab-handbook/blob/main/WIKI_TOC${t('.en','')}.md">Lab wiki</a>
    <a href="https://cigdemavci.github.io/agent-sdlc-assurance-demonstrator/?lang=${lang}">Demo</a><button id="reset">${t('Reset progress','İlerlemeyi sıfırla')}</button></div>`;
  const [title,topic]=cardText(id);
  const index=ids.indexOf(id);
  const tint=id==='gates'?'#ff85ae':C[index][7];
  const labels=[t('Quick play','Hızlı oyna'),t('Learn','Öğren'),t('Lab','Deney')];
  $('mission').innerHTML=`<div class="poster" style="--tint:${tint}">
    <div class="posterTop"><span class="badge">${t('Mission','Görev')} ${num(index+1)} / 15</span>${action('share','share',t('Share mission','Görevi paylaş'),'',true)}</div>
    <h1 id="title">${title}</h1><p class="topic">${topic}</p><div id="comment"></div>
    <div class="picture"><svg class="sparkle" viewBox="0 0 45 48" aria-hidden="true"><path d="M19 2Q19 22 35 22Q19 22 19 42Q19 22 3 22Q19 22 19 2Z"/><path d="M36 27Q36 36 44 36Q36 36 36 45Q36 36 28 36Q36 36 36 27Z"/></svg>${art(id)}</div>
    </div>
    <div id="panel"><div class="tabs">${modes.map((m,i)=>`<button data-mode="${m}" aria-pressed="${mode===m}">${icon(['bolt','book','lab'][i])}${labels[i]}</button>`).join('')}</div>
    <div id="activity"></div></div>`;
  $('navigation').setAttribute('aria-label',t('Mission navigation','Görevlerde gezin'));
  $('navigation').innerHTML=action('prev','back',t('Previous','Önceki'))+'<div id="progress" aria-live="polite"></div>'+
    `<button id="next" class="dark" aria-label="${t('Next mission','Sonraki görev')}"><span class="hideSmall">${t('Next mission','Sonraki görev')}</span> ${icon('arrow')}</button>`;
  drawProgress();warn();motion();classTools();
  if(mode==='play') quiz();
  if(mode==='learn') learn();
  if(mode==='lab'){
    const key=id;
    mountLab($('activity'),key,lang,attempt=>{
      refreshProgress();
      const prev=progress[key]||{};
      progress[key]={...prev,lab:attempt,labAttempts:(Number(prev.labAttempts)||0)+1,
        labPass:attempt.ok?attempt:(prev.labPass||null)};
      save('tc.progress.v2',progress);drawProgress();
      const result=document.querySelector('.lab-result');
      if(result.getBoundingClientRect().bottom>innerHeight) result.scrollIntoView({block:'nearest'});
    });
  }
}
function motion(){
  const button=$('move');
  const label=prefs.still?t('Play animations','Animasyonları başlat'):t('Pause animations','Animasyonları duraklat');
  button.title=label;button.setAttribute('aria-label',label);button.innerHTML=icon(prefs.still?'play':'pause');
  document.querySelector('.picture .art').classList.toggle('go',!prefs.still&&!reduce.matches&&!document.hidden);
}
document.addEventListener('visibilitychange',motion);
reduce.addEventListener('change',motion);
function drawProgress(){
  const inLab=mode==='lab';
  const isDone=inLab?k=>!!progress[k]?.labPass:correct;
  $('progress').innerHTML=`${ids.filter(isDone).length} / 15 ${inLab?t('labs solved','deney tamamlandı'):t('cases solved','vaka çözüldü')}<div id="segments" aria-hidden="true">${ids.map(k=>`<span class="${isDone(k)?'done':''} ${k===id?'selected':''}"></span>`).join('')}</div>`;
}
function quiz(){
  const [claim,evidence]=CASES[id][lang];
  $('activity').innerHTML=`<div class="eyebrow">${t('Trouble Chick says','Belalı Civciv diyor ki')}</div><blockquote class="claim">“${escapeHTML(claim)}”</blockquote>
  <div class="evidence"><div class="eyebrow">${icon('evidence')} ${t('Evidence log','Kanıt kaydı')}</div><pre>${escapeHTML(evidence)}</pre></div>
  <h2 class="prompt">${t('Does the evidence support my claim?','Kanıt iddiamı destekliyor mu?')}</h2>
  <div class="verdicts">${choices.map((v,i)=>`<button data-choice="${v}" class="${v.toLowerCase()}" aria-pressed="false">${icon(['check','x','ask'][i])} ${v}</button>`).join('')}</div>
  <p class="hint" id="hint">${t('Choose PASS if supported, FAIL if contradicted, or INCONCLUSIVE if evidence is missing.','PASS destekliyor, FAIL çürütüyor, INCONCLUSIVE karar vermek için kanıt yetersiz.')}</p>
  <div id="result" role="status"></div>`;
  prepareStudyQuestion();
  if(lastChoice) feedback(lastChoice);
}
function decide(choice){
  if(!choices.includes(choice)||lastChoice||mode!=='play')return;
  const ok=choice===CASES[id].answer;
  recordDecision(choice,ok);
  refreshProgress();
  const record=progress[id]||{};
  progress[id]={...record,solved:correct(id)||ok, first:record.first||choice,attempts:(Number(record.attempts)||0)+1};
  save('tc.progress.v2',progress);lastChoice=choice;
  feedback(choice);drawProgress();
  if(ok && canReview() && !reviewed()) $('result').insertAdjacentHTML('beforeend','<button class="gold" style="margin-top:10px" id="challenge">'+t('Face Reviewer 2','Hakem 2 ile yüzleş')+'</button>');
  if($('result').getBoundingClientRect().bottom>innerHeight)$('result').scrollIntoView({block:'nearest'});
}
function feedback(choice){
  const ok=choice===CASES[id].answer;
  for(const b of document.querySelectorAll('[data-choice]')){
    b.setAttribute('aria-pressed',b.dataset.choice===choice);
    b.setAttribute('aria-disabled','true');b.disabled=true;
  }
  const quip=ok?(choice==='INCONCLUSIVE'?t('Fine. I’ll get the missing log.','Peki, eksik kaydı getiriyorum.'):choice==='FAIL'?t('Who gave you my logs?','Kayıtlarımı sana kim verdi?'):t('See? I even brought proof.','Bak, kanıtımı da getirdim.')):t('My sunglasses fooled you.','Gözlüklerime kandın.');
  $('comment').innerHTML=`<p class="reaction">${quip}</p>`;
  document.querySelector('.picture').classList.add(ok?'right':'wrong');
  $('hint').hidden=true;
  $('result').innerHTML=`<div class="feedback ${ok?'':'retry'}"><strong>${ok?t('Correct verdict','Doğru karar'):t('Take another look','Bir daha incele')} · ${CASES[id].answer}</strong>
    <p>${escapeHTML(CASES[id][lang][2])}</p>
    <div class="row">${ok?action('continue','arrow',done()===15?t('All missions','Tüm görevler'):t('Next unsolved','Sıradaki açık vaka'),'dark'):action('retry','back',t('Try again','Tekrar dene'))}<button id="openLab">${icon('lab')}${t('Try the lab','Deneye geç')}</button></div></div>`;
}
function learn(){
  const [, ,story,steps,proof]=cardText(id);
  const words=C[ids.indexOf(id)][6].split(' · ');
  $('activity').innerHTML=`<div class="learn"><div class="eyebrow">${t('The adventure','Hikâye')}</div><p>${escapeHTML(story)}</p>
    <div class="eyebrow">${t('Practice checklist','Uygulama adımları')}</div>
    <div class="steps">${steps.map((s,i)=>`<label><input data-tick="${id}-${i}" type="checkbox" ${ticks[id+'-'+i]?'checked':''}><span>${escapeHTML(s)}</span></label>`).join('')}</div>
    <p class="proof"><strong>${t('Collect this evidence','Toplanacak kanıt')}</strong><br>${escapeHTML(proof)}</p>
    <p class="hint">${t('Use a toy project and fictional data. Ticks are personal notes. Solve the case in Quick play to earn credit.','Hayalî proje ve veriler kullan. Tikler kişisel notlarındır. Sayacı ilerletmek için Hızlı oyna bölümündeki vakayı çöz.')}</p>
    <details><summary>${t('Glossary','Sözlük')} · EN / TR</summary>${words.map(escapeHTML).join('<br>')}</details>
    <details><summary>${t('Explore the lab wiki','Laboratuvar kaynakları')}</summary>${L[id].map(([name,url])=>`<a href="${url}" target="_blank" rel="noopener">${escapeHTML(name)} ↗</a>`).join('')}</details></div>`;
}
function modal(title,body){
  $('modalHead').innerHTML=`<div class="modalTop"><h2 id="modalTitle">${title}</h2>${action('close','x',t('Close','Kapat'),'square',true)}</div>`;
  $('modalBody').innerHTML=body;
  if(!$('modal').open)$('modal').showModal();
  $('modal').scrollTop=0;$('close').focus({preventScroll:true});
}
function browse(){
  modal(t('Choose a mission','Görev seç'),`<div class="deck">${ids.map((k,i)=>`<button data-card="${k}" class="${k===id?'current':''}" style="background:${C[i][7]}">
    <span class="number">${num(i+1)}${(mode==='lab'?progress[k]?.labPass:correct(k))?`<span aria-label="${t('Solved','Çözüldü')}">✓</span>`:''}</span>${art(k)}${cardText(k)[0]}</button>`).join('')}</div>`);
}
let toastTimer;
function toast(s){
  $('toast').textContent=s; clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>$('toast').textContent='',3000);
}
function download(blob,filename){
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=filename;
  document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
}
function share(){
  const url=new URL(cardURL());
  if(url.protocol==='file:'){
    const remote=new URL('https://cigdemavci.github.io/trouble-chick-assurance-cards/');
    remote.search=url.search;url.href=remote.href;
  }
  modal(t('Share mission','Görevi paylaş'),`<p>${t('Send this challenge without the answer or your progress.','Cevabı ve ilerlemeni paylaşmadan vakayı gönder.')}</p>
    <input id="link" aria-label="URL" readonly style="width:100%;padding:12px;margin-bottom:14px" value="${escapeHTML(url.href)}">
    <div class="row"><button class="gold" id="copy">${t('Copy link','Bağlantıyı kopyala')}</button>
    <button id="story">${t('Save story image','Hikâye görselini indir')} · PNG</button></div><p id="shareStatus" role="status"></p>`);
}
async function story(){
  const canvas=document.createElement('canvas');canvas.width=1080;canvas.height=1920;
  const c=canvas.getContext('2d'),image=new Image();
  const svg=art(id).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="660" ');
  image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
  await image.decode();
  c.fillStyle=C[ids.indexOf(id)][7];c.fillRect(0,0,1080,1920);
  c.fillStyle='#fffaf0';c.fillRect(0,925,1080,995);
  c.fillStyle='#21182b';
  function block(s,y,size,weight='bold'){
    c.font=weight+' '+size+'px sans-serif';
    for(const part of s.split('\n')){
      let line='';
      for(const word of part.split(' ')){
        const value=(line+' '+word).trim();
        if(c.measureText(value).width>930){c.fillText(line,72,y);line=word;y+=size*1.23}else line=value;
      }
      c.fillText(line,72,y);y+=size*1.23;
    }
    return y;
  }
  block('TROUBLE CHICK   /   '+num(ids.indexOf(id)+1)+'    ✦    15',135,38);
  block(cardText(id)[0],250,74);
  c.drawImage(image,60,389,960,528);
  const [claim,log]=CASES[id][lang];
  const y=block('“'+claim+'”',1040,52);
  block(log,y+42,40,'normal');
  block('PASS    /    FAIL    /    INCONCLUSIVE',1695,44);
  block('cigdemavci.github.io/trouble-chick-assurance-cards/?card='+id+'&lang='+lang,1785,25,'normal');
  const blob=await new Promise(resolve=>canvas.toBlob(resolve));
  if(!blob)throw new Error('PNG');
  download(blob,'Trouble-Chick-'+id+'-'+lang+'.png');
}
$('modal').addEventListener('close',()=>{
  // Remove imported class data and references as soon as the view is dismissed.
  if(!$('modal').open){
    $('modalBody').replaceChildren();
    $('modalBody').oninput=null;
  }
});
const commands={
  browse,share,portfolio,session,classroom,recording:session,challenge:portfolio,openLab:()=>navigate(id,"lab"),openCollection:portfolio,close:()=>$('modal').close(),
  prev:()=>go(-1),next:()=>go(1),retry:()=>navigate(id),
  continue:()=>{
    if(done()===15)return browse();
    const n=ids.indexOf(id)+1;navigate([...ids.slice(n),...ids.slice(0,n)].find(k=>!correct(k)));
  },
  daily:()=>navigate(today(),'play'),
  move:()=>{prefs.still=!prefs.still;save('tc.preferences',prefs);motion()},
  copy:async()=>{
    try{await navigator.clipboard.writeText($('link').value);$('modal').close();toast(t('Link copied','Bağlantı kopyalandı'))}
    catch{$('link').select();$('shareStatus').textContent=t('Copy the selected URL.','Seçili bağlantıyı kopyala.')}
  },
  story:async()=>{try{await story()}catch{$('shareStatus').textContent=t('Image export failed. Copy the link instead.','Görsel oluşturulamadı. Bağlantıyı kopyalayabilirsin.')}},
  reset:()=>modal(t('Reset progress?','İlerleme sıfırlansın mı?'),`<p>${t('This permanently clears all your mission results and practice ticks, including portfolio notes, review results and this study session.','Bu tarayıcıdaki görev sonuçları, uygulama işaretleri, portföy notları, hakem değerlendirmeleri ve bu çalışma oturumu kalıcı olarak silinecek.')}</p>
    <div class="row"><button id="cancel">${t('Cancel','Vazgeç')}</button><button id="confirmReset" class="fail">${t('Clear data','Verileri sil')}</button></div>`),
  cancel:()=>$('modal').close(),
  confirmReset:()=>{clearSession();progress={};ticks={};save('tc.progress.v2',progress);save('chick',ticks);$('modal').close();navigate('gates','play')}
};
document.addEventListener('click',event=>{
  const b=event.target.closest('button');
  if(!b||b.disabled)return;
  const d=b.dataset;
  if(d.lang){lang=d.lang;prefs.lang=lang;save('tc.preferences',prefs);render();document.querySelector('[data-lang='+lang+']').focus({preventScroll:true})}
  else if(d.mode){if(d.mode!==mode){navigate(id,d.mode);document.querySelector('[data-mode='+mode+']').focus({preventScroll:true})}}
  else if(d.card){$('modal').close();navigate(d.card,d.open||mode)}
  else if(d.choice)decide(d.choice);
  else if(Object.hasOwn(commands,b.id))commands[b.id]();
});
document.addEventListener('change',e=>{
  if(e.target.dataset.tick){refreshTicks();ticks[e.target.dataset.tick]=e.target.checked;save('chick',ticks)}
});
document.addEventListener('keydown',e=>{
  if($('modal').open||e.altKey||e.ctrlKey||e.metaKey||e.target.closest('input,select,textarea,[contenteditable],.lab'))return;
  if(e.key==='ArrowRight')go(1);
  if(e.key==='ArrowLeft')go(-1);
});
let start;
$('mission').addEventListener('touchstart',e=>{
  start=e.touches.length===1 && !e.target.closest('.lab,input,button,a,textarea,select')?e.touches[0]:null;
},{passive:true});
$('mission').addEventListener('touchend',e=>{
  if(!start)return;
  const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
  start=null;
  if(Math.abs(dx)>65 && Math.abs(dx)>2*Math.abs(dy))go(dx<0?1:-1);
},{passive:true});
render();
