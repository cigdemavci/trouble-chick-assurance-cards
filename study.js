// An optional classroom session lives in RAM only. No session identifier, name or note.
const study = {active:false,events:[],started:0};
function classTools(){
  $('classTools').innerHTML=action('session','evidence',
    study.active?t('Recording','Kaydediliyor')+' · '+study.events.length:
    t('Study session','Çalışma oturumu')+(study.events.length?' · '+study.events.length:''),
    study.active?'active':'')+action('classroom','school',t('Instructor','Eğitmen'));
}
function classroom(){
  modal(t('Instructor','Eğitmen'),'');
  mountTeacher($('modalBody'),lang,ids.map(k=>({id:k,title:cardText(k)[0]})),study.events);
}
function session(){
  modal(t('Study session','Çalışma oturumu'),`<div class="study">
    <p>${t('Optional · Use this for a classroom exercise or to reflect on your decisions. The game works without it.',
      'İsteğe bağlıdır. Sınıf etkinliği için veya kendi kararlarını değerlendirmek için kullanabilirsin. Oturum açmadan da oynayabilirsin.')}</p>
    <p>${t('After you start, each Quick play decision records the mission, verdict, correctness, attempt number, elapsed milliseconds and optional confidence. Time runs from opening the question and can include interruptions. No name, personal notes or device identifier is included.',
      'Başlattıktan sonra Hızlı oyna bölümünde görev, karar, doğruluk, deneme sırası, geçen milisaniye ve isteğe bağlı eminlik düzeyi kaydedilir. Süre soru açıldığında başlar, araları da içerebilir. Ad, kişisel not ve cihaz kimliği alınmaz.')}</p>
    <p>${t('Nothing is sent. This session disappears on reload or close. Download your final file before leaving if you want to keep it. Share voluntarily. Answer patterns can identify you.',
      'Veriler gönderilmez. Sayfa yenilendiğinde veya kapandığında bu oturum silinir. Saklamak istersen çıkmadan son dosyanı indir. Paylaşmak sana kalmış. Yanıt örüntün seni tanınır kılabilir.')}</p>
    <strong>${study.active?t('Recording','Kayıt açık'):t('Recording off','Kayıt kapalı')} · ${study.events.length}/1000</strong>
    <div class="row">
    <button id="toggleStudy" class="gold" ${study.events.length>=1000?'disabled':''}>${study.active?t('Stop recording','Kaydı durdur'):study.events.length?t('Resume recording','Kayda devam et'):t('Start recording','Kaydı başlat')}</button>
    <button id="saveStudy" ${study.events.length?'':'disabled'}>${t('Download study JSON','Çalışma JSON dosyasını indir')}</button>
    <button id="clearStudy" ${study.events.length||study.active?'':'disabled'}>${t('Delete session','Oturumu sil')}</button></div></div>`);
  $('toggleStudy').onclick=()=>{
    study.active=!study.active;
    $('modal').close();classTools();
    if(study.active)navigate(id,'play');
    else { $('confidence')?.remove();toast(t('Recording stopped','Kayıt durdu')) }
  };
  $('saveStudy').onclick=()=>{
    const data=makeResearchRecord(study.events);
    download(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}),'trouble-chick-study.json');
  };
  $('clearStudy').onclick=()=>{
    modal(t('Delete this session?','Bu oturum silinsin mi?'),`<p>${t('Recorded responses will be lost. Your portfolio is kept.','Oturum yanıtları silinecek. Portföyün korunacak.')}</p>
      <div class="row"><button id="cancel">${t('Cancel','Vazgeç')}</button><button class="fail" id="deleteStudy">${t('Delete','Sil')}</button></div>`);
    $('deleteStudy').onclick=()=>{
      clearSession();classTools();$('confidence')?.remove();$('modal').close();
    };
  };
}
function clearSession(){
  study.active=false;study.events=[];study.started=0;
}
function prepareStudyQuestion(){
  if(!study.active||lastChoice)return;
  study.started=performance.now();
  document.querySelector('.prompt').insertAdjacentHTML('beforebegin',`<div id="confidence">
  <button id="recording">● ${t('Recording','Kayıt açık')} · ${study.events.length}</button>
  <label>${t('Confidence','Eminliğin')}
    <select id="certainty"><option value="">${t('Skip','Atla')}</option><option value="1">${t('Low','Düşük')}</option>
    <option value="2">${t('Medium','Orta')}</option><option value="3">${t('High','Yüksek')}</option></select>
  </label></div>`);
}
function recordDecision(choice,correct){
  if(!study.active)return;
  const confidence=Number($('certainty')?.value)||null;
  const attempt=study.events.filter(event=>event.id===id).length+1;
  study.events.push({id,choice,correct,confidence,attempt,ms:Math.round(performance.now()-study.started)});
  $('confidence')?.remove();
  if(study.events.length>=1000){
    study.active=false;toast(t('Session full. Download your JSON.','Oturum doldu. JSON dosyanı indir.'));
  }
  classTools();
}
