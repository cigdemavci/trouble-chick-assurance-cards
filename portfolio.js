// Evidence portfolio and a four-question review built from this browser’s solved cases.
const reviewKeys=['PASS','FAIL','INCONCLUSIVE'];
const collected=answer=>ids.filter(k=>correct(k)&&CASES[k].answer===answer);
const labsSolved=()=>ids.filter(k=>progress[k]?.labPass);
const canReview=()=>reviewKeys.every(a=>collected(a).length)&&labsSolved().length>0;
const reviewed=()=>progress.review?.passed===true;
function collection(){
  return [
    [done()>0,t('First verdict','İlk karar')],
    [collected('INCONCLUSIVE').length>0,t('Mind the gap','Eksik kanıt avcısı')],
    [labsSolved().length>=3,t('Lab regular','Deney ustası')],
    [done()===15,t('Full deck','Tam deste')],
    [reviewed(),t('Reviewer 2 survived','Hakem 2’yi atlattın')]
  ];
}
function portfolioData(){
  return {
    format:'tc-portfolio-1',language:lang,version:VERSION,
    badges:collection().filter(([has])=>has).map(([,name])=>name),
    review:reviewed()?progress.review:null,
    missions:ids.filter(k=>progress[k]).map(k=>{
      const r=progress[k];
      const [claim,log,why]=CASES[k][lang];
      return {id:k,title:cardText(k)[0],case: r.first?{
        claim,log,first:r.first,attempts:r.attempts,solved:correct(k),
        verdict:correct(k)?CASES[k].answer:null,explanation:correct(k)?why:null
      }:null, lab:r.lab?{attempts:r.labAttempts,latestCorrect:r.lab.ok===true,latest:r.lab[lang],lastCorrect:r.labPass?.[lang]??null}:null,
      note:r.note||''};
    })
  };
}
function portfolio(){
  refreshProgress();
  const data=portfolioData();
  const chips=collection().map(([has,label])=>`<span class="chip ${has?'earned':''}">${has?'★':'☆'} ${label}</span>`).join('');
  const missing=reviewKeys.filter(a=>!collected(a).length);
  const target=ids.find(k=>missing.includes(CASES[k].answer)&&!correct(k));
  const jump=target||(!labsSolved().length?'moon':null);
  const entries=data.missions.map(m=>`<details class="record"><summary>${num(ids.indexOf(m.id)+1)} · ${m.title}
    <small>${m.case?.solved?m.case.verdict:''} ${m.lab?.lastCorrect?t('Lab ✓','Deney ✓'):''}</small></summary>
    ${m.case?`<p><b>${escapeHTML(m.case.claim)}</b></p><pre>${escapeHTML(m.case.log)}</pre>
        <p>${t('First verdict','İlk karar')} · ${escapeHTML(m.case.first)}　${t('Attempts','Deneme')} · ${Number(m.case.attempts)}</p>
        <p>${m.case.solved?escapeHTML(m.case.explanation):t('Case open. Give it another try.','Vaka açık. Bir daha dene.')}</p>`:''}
    ${m.lab?`<p><b>${t('Latest lab result','Son deney sonucu')} · ${Number(m.lab.attempts)} · ${m.lab.latestCorrect?t('Correct','Doğru'):t('Incorrect','Hatalı')}</b><br>${escapeHTML(m.lab.latest)}</p>
       ${m.lab.lastCorrect&&!m.lab.latestCorrect?`<p>✓ ${t('Previous success','Önceki başarı')} · ${escapeHTML(m.lab.lastCorrect)}</p>`:''}`:''}
    <label>${t('Personal note · included in portfolio export','Kişisel not · portföy çıktısına eklenir')}
      <textarea maxlength="450" rows="2" data-note="${m.id}">${escapeHTML(m.note)}</textarea></label>
    <button data-card="${m.id}" data-open="${m.case&&!m.case.solved?'play':'lab'}">${t('Revisit','Tekrar aç')} ${icon('arrow')}</button>
  </details>`).join('');
  modal(t('Evidence portfolio','Kanıt portföyü'),`<div class="portfolio">
    <div class="row"><strong>${done()}/15 ${t('cases','vaka')} · ${labsSolved().length}/15 ${t('labs','deney')}</strong>
    <button id="exportPortfolio" ${entries?'':'disabled'}>${t('Export portfolio','Portföyü indir')} · JSON</button></div>
    <div class="row chips">${chips}</div>
    <section class="boss"><div class="eyebrow">${t('Final challenge','Son sınav')}</div>
      <h3>${t('Reviewer 2','Hakem 2')} ${reviewed()?'✓':''}</h3>
      <p>${reviewed()?t('Your defence held up. You can replay with other evidence.','Savunman kabul edildi. Farklı kanıtlarla tekrar oynayabilirsin.'):t('Solve at least one case of each verdict and one lab. Then defend your conclusions in four rounds.','Her karar türünden en az bir vaka ve bir deney tamamla. Sonra dört turda sonuçlarını savun.')}</p>
      <div class="row">${reviewKeys.map(a=>`<b>${collected(a).length?'✓':'○'} ${a}</b>`).join('')}<b>${labsSolved().length?'✓':'○'} ${t('Lab','Deney')}</b></div>
      ${canReview()?`<button class="gold" id="defend">${t('Face Reviewer 2','Hakem 2 ile yüzleş')} ${icon('arrow')}</button>`:
         `<button class="dark" data-card="${jump}" data-open="${target?'play':'lab'}">${target?t('Try another case','Sıradaki vakayı çöz'):t('Run a lab','Deney yap')} ${icon('arrow')}</button>`}
    </section>
    <h3>${t('Your records','Kayıtların')}</h3>${entries||`<p>${t('Try a case or lab to start your collection.','Kayıt oluşturmak için bir vaka çöz veya deney yap.')}</p>`}
    <p class="hint">${t('For practice only. Portfolio files contain personal notes. Keep them separate from classroom data.','Eğitim amaçlıdır. Portföy dosyasında kişisel notlar bulunur. Sınıf verileriyle karıştırma.')}</p>
    </div>`);
  $('modalBody').oninput=e=>{
    const key=e.target.dataset.note;
    if(!ids.includes(key))return;
    refreshProgress();
    if(!progress[key])return;
    progress[key].note=e.target.value.slice(0,450);save('tc.progress.v2',progress);
  };
  $('exportPortfolio').onclick=()=>download(new Blob([JSON.stringify(portfolioData(),null,2)],{type:'application/json'}),'trouble-chick-portfolio-'+lang+'.json');
  if(canReview())$('defend').onclick=startReview;
}

// What observation would resolve each gap? Alternatives are plausible but insufficient.
const gaps={
  oracle:[['A dated answer sheet from before the first code access','A green build','A larger test suite'],
    ['Koda ilk erişimden önce tarihli beklenen sonuçlar','Yeşil bir derleme','Daha büyük bir test paketi']],
  eyes:[['Verified model family records for both participants','Two different product names','A longer review'],
    ['İki tarafın doğrulanmış model ailesi kayıtları','İki farklı ürün adı','Daha uzun bir inceleme']],
  box:[['A completed official registry lookup for the exact name','A second timeout','A screenshot of a similarly named package'],
    ['Tam adla tamamlanmış resmî dizin sorgusu','İkinci bir zaman aşımı','Benzer adlı paketin ekran görüntüsü']],
  seal:[['Test results for commit c42','A valid signature on c42','Tests on the previous commit'],
    ['c42 sürümünün test sonuçları','c42 için geçerli bir imza','Önceki sürümün testleri']],
  moon:[['A stop event plus zero transmissions in the complete log','A photograph of the open hatch','The operator’s training record'],
    ['Tam kayıtta durdurma olayı ve sıfır gönderim','Açık kapağın fotoğrafı','Operatörün eğitim belgesi']]
};
function startReview(){
  if(!canReview())return;
  const pick=list=>list[Math.floor(Math.random()*list.length)];
  const [pass,fail,gap]=reviewKeys.map(a=>pick(collected(a)));
  const lab=pick(labsSolved());
  const log=k=>CASES[k][lang][1];
  const claim=k=>CASES[k][lang][0];
  const why=k=>CASES[k][lang][2];
  const questions=[
    [claim(pass),t('Which of your records supports this claim?','Kayıtlarından hangisi bu iddiayı destekliyor?'),[log(pass),log(gap),log(fail)],why(pass)],
    [claim(fail),t('Which record contradicts this claim?','Hangi kayıt bu iddiayı çürütüyor?'),[log(fail),log(pass),log(gap)],why(fail)],
    [claim(gap)+'\n'+log(gap),t('What would settle this question?','Hangi ek kanıt bu soruyu netleştirir?'),gaps[gap][lang==='tr'?1:0],why(gap)],
    [cardText(lab)[0]+' · '+progress[lab].labPass[lang],t('You passed this simulation. What does that establish?','Bu simülasyonu geçtin. Hangi sonucu savunabilirsin?'),
      [t('The exercise met its stated criterion.','Alıştırma belirtilen ölçütü sağladı.'),t('Every future run will pass.','Gelecekteki her deneme başarılı olur.'),t('The real product is ready to ship.','Gerçek ürün yayımlanmaya hazır.')],
      t('A simulation supports a claim about this exercise. A production release needs evidence from its own context.','Simülasyon bu alıştırmayla ilgili kanıt sağlar. Gerçek bir sürüm için kendi bağlamında kanıt gerekir.')]
  ];
  let round=0,errors=0;
  function show(){
    if(round===questions.length){
      refreshProgress();
      if(!canReview())return portfolio();
      progress.review={passed:true,cases:[pass,fail,gap],lab,errors};save('tc.progress.v2',progress);
      modal(t('Defence accepted','Savunma kabul edildi'),`<div class="portfolio"><div class="boss">
      <h3>★ ${t('Reviewer 2 survived','Hakem 2’yi atlattın')}</h3>
      <p>${t('“I asked for evidence. You actually brought it.”','“Kanıt istemiştim. Gerçekten getirmişsin.”')}</p>
      <p>4/4 · ${t('Revisions','Düzeltme sayısı')} · ${errors}</p>
      <button id="openCollection" class="gold">${t('View portfolio','Portföyü aç')}</button></div></div>`);
      return;
    }
    const [subject,question,answers,reason]=questions[round];
    const order=[0,1,2];
    for(let i=2;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}
    modal(t('Reviewer 2','Hakem 2')+' · '+(round+1)+'/4',`<div class="portfolio">
      <pre>${escapeHTML(subject)}</pre><h3>${question}</h3>
      <div class="roundOptions">${order.map(i=>`<button>${escapeHTML(answers[i])}</button>`).join('')}</div>
      <div role="status" id="reviewResult"></div></div>`);
    const buttons=[...document.querySelectorAll('.roundOptions button')];
    buttons.forEach((button,n)=>button.onclick=()=>{
      if(order[n]!==0){
        errors++;button.disabled=true;button.classList.add('fail');
        $('reviewResult').textContent=t('Objection. That leaves a gap. Try again.','İtirazım var. Bu kanıt yetersiz. Bir daha dene.');return;
      }
      buttons.forEach(b=>b.disabled=true);button.classList.add('pass');
      $('reviewResult').innerHTML=`<p>✓ ${escapeHTML(reason)}</p><button class="dark" id="advanceReview">${t('Continue','Devam')} ${icon('arrow')}</button>`;
      $('advanceReview').onclick=()=>{round++;show()};$('advanceReview').focus();
    });
  }
  show();
}
