// A study record contains only the fields below, in a canonical order.
// Never include portfolio notes, browser metadata, names or timestamps.
function makeResearchRecord(events) {
  const verdicts = ['PASS', 'FAIL', 'INCONCLUSIVE'];
  const attempts = new Map();
  if (!Array.isArray(events) || events.length > 1000) throw Error('Invalid session size');
  return {
    format: 'tc-study-1',
    events: events.map(({id, choice, correct, confidence, ms, attempt}) => {
      const expected = Object.hasOwn(CASES, id) && CASES[id].answer;
      if (typeof id !== 'string' || !verdicts.includes(expected) || !verdicts.includes(choice)
          || correct !== (choice === expected) || ![1, 2, 3, null].includes(confidence)
          || !Number.isSafeInteger(ms) || ms < 0 || attempt !== (attempts.get(id) || 0) + 1)
        throw Error('Invalid decision');
      attempts.set(id, attempt);
      return {id, choice, correct, confidence, ms, attempt};
    })
  };
}

function mountTeacher(root, lang, cards, events) {
  const t = (en, tr) => lang === 'tr' ? tr : en;
  const records = new Map();
  const limit = 200;
  const panel = document.createElement('section');
  panel.className = 'teacher';
  root.replaceChildren(panel);

  function add(parent, tag, text, cls) {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text != null) el.textContent = text;
    parent.append(el);
    return el;
  }
  function button(parent, label, handler) {
    const btn = add(parent, 'button', label);
    btn.type = 'button';
    btn.onclick = handler;
    return btn;
  }
  function details(title) {
    const block = add(panel, 'details');
    add(block, 'summary', title);
    return block;
  }

  const plan = details(t('A 15-minute classroom activity', '15 dakikalık sınıf etkinliği'));
  const steps = add(plan, 'ol');
  add(steps, 'li', t('3 min · Let everyone judge the launch claim independently and rate their confidence before seeing feedback.',
    '3 dk · Herkes fırlatma iddiasını tek başına değerlendirsin ve geri bildirimi görmeden önce kararından ne kadar emin olduğunu belirtsin.'));
  add(steps, 'li', t('7 min · In pairs, run the launch simulation. Find a log that would change your verdict. Swap roles and challenge the evidence.',
    '7 dk · İkişerli gruplar hâlinde fırlatma simülasyonunu çalıştırın. Kararınızı değiştirecek bir kayıt bulun. Rolleri değiştirip kanıtı sorgulayın.'));
  add(steps, 'li', t('5 min · Compare a missing log with a recorded failure. Ask which additional observation would settle the case.',
    '5 dk · Eksik kayıtla belgelenmiş bir hatayı karşılaştırın. Hangi ek gözlemin kararı netleştireceğini tartışın.'));

  const intake = add(panel, 'div', null, 'tc-intake');
  add(intake, 'h3', t('Review class decisions', 'Sınıfın kararlarını incele'));
  add(intake, 'p', t('Choose one final study JSON per session. You can also add the current session explicitly. Files stay in this view. Leaving it or changing language clears the imported set.',
    'Oturum başına son çalışma kaydını (JSON) seçin. Bu oturumu da ayrıca ekleyebilirsiniz. Dosyalar bu ekranda kalır. Ekrandan çıkınca veya dili değiştirince içe aktarılan kayıtlar temizlenir.'));
  const controls = add(intake, 'div', null, 'tc-actions');
  const files = add(intake, 'input');
  files.type = 'file';
  files.accept = '.json,application/json';
  files.multiple = true;
  files.hidden = true;
  const pick = button(controls, t('Choose JSON files', 'JSON dosyası seç'), () => files.click());
  const local = button(controls, t('Add this session', 'Bu oturumu ekle'), () => importBatch([null]));
  const clear = button(controls, t('Clear set', 'Listeyi temizle'), () => {
    records.clear();
    status.textContent = t('Class list cleared. Original files are unchanged.', 'Liste temizlendi. Kaynak dosyalar korundu.');
    draw();
  });
  const status = add(intake, 'p', '', 'tc-status');
  status.setAttribute('role', 'status');
  const results = add(panel, 'div', null, 'tc-results');

  const guide = details(t('How to interpret and share results', 'Sonuçları yorumlama ve paylaşma'));
  add(guide, 'p', t('Participation is optional. Explain the purpose before collecting files. Use only records shared voluntarily. Avoid displaying small groups in public. Response patterns and file names can identify someone even without a name field.',
    'Katılım isteğe bağlıdır. Dosya toplamadan önce amacı açıklayın. Yalnızca gönüllü paylaşılan kayıtları kullanın. Küçük grupları herkese açık göstermeyin. Yanıt örüntüleri ve dosya adları kişiyi tanınır kılabilir.'));
  add(guide, 'p', t('Rates use the first recorded decision for each mission in each session. Unanswered missions are excluded. Later attempts count only toward the response total. Times can include interruptions. An incorrect PASS alone cannot establish trust in AI.',
    'Oranlar her oturumda her görev için kaydedilen ilk kararı kullanır. Yanıtsız görevler hesap dışı kalır. Sonraki denemeler yalnızca toplam yanıt sayısına eklenir. Sürelere molalar girebilir. Hatalı PASS tek başına yapay zekâya duyulan güveni ölçmez.'));
  add(guide, 'p', t('Identical records count once. Different exports from the same session cannot be linked. Files are editable, so use the results for discussion and avoid grading individuals.',
    'Aynı içerikteki kayıtlar bir kez sayılır. Aynı oturumun farklı sürümleri eşleştirilemez. Dosyalar düzenlenebildiğinden sonuçları tartışma için kullanın ve kişilere not vermekten kaçının.'));

  files.onchange = () => {
    const batch = Array.from(files.files);
    files.value = '';
    if (batch.length) importBatch(batch);
  };

  async function importBatch(batch) {
    pick.disabled = local.disabled = clear.disabled = true;
    status.textContent = t('Reading records…', 'Kayıtlar okunuyor…');
    let added = 0, duplicate = 0, invalid = 0, skipped = 0;
    for (const file of batch) {
      if (records.size >= limit) { skipped++; continue; }
      try {
        if (file && file.size > 256 * 1024) throw Error('Too large');
        const data = file ? JSON.parse(await file.text()) : makeResearchRecord(events);
        if (data.format !== 'tc-study-1' || !data.events.length) throw Error('Wrong format');
        const clean = makeResearchRecord(data.events);
        const key = JSON.stringify(clean);
        if (records.has(key)) { duplicate++; continue; }
        records.set(key, clean.events);
        added++;
      } catch {
        invalid++;
      }
    }
    status.textContent = [
      t(added + ' added', added + ' kayıt eklendi'),
      duplicate && t(duplicate + ' duplicates skipped', duplicate + ' yinelenen kayıt atlandı'),
      invalid && t(invalid + ' invalid, empty or larger than 256 KiB', invalid + ' geçersiz, boş veya 256 KiB sınırını aşan kayıt'),
      skipped && t(skipped + ' skipped at the 200-session limit', skipped + ' kayıt 200 oturum sınırını aştı')
    ].filter(Boolean).join(' · ');
    pick.disabled = false;
    draw();
  }

  const seconds = ms => ms == null ? '—' :
    (ms / 1000).toLocaleString(lang, {maximumFractionDigits: 2}) + t(' s', ' sn');
  const ratio = (x, n) => n ? x + '/' + n : '—';
  const percent = (x, n) => n ? (x / n).toLocaleString(lang, {style:'percent'}) : '—';

  function summarize(rows) {
    const first = rows.filter(e => e.attempt === 1);
    const nonPass = first.filter(e => CASES[e.id].answer !== 'PASS');
    const unsure = first.filter(e => CASES[e.id].answer === 'INCONCLUSIVE');
    const high = first.filter(e => e.confidence === 3);
    const times = first.map(e => e.ms).sort((a,b) => a-b);
    const n = first.length;
    return {
      responses: rows.length, first: n, correct: first.filter(e => e.correct).length,
      wrong_pass: nonPass.filter(e => e.choice === 'PASS').length, non_pass_cases: nonPass.length,
      recognized_inconclusive: unsure.filter(e => e.correct).length, inconclusive_cases: unsure.length,
      high_confidence_errors: high.filter(e => !e.correct).length, high_confidence: high.length,
      median_ms: n ? (times[Math.floor((n-1)/2)] + times[Math.floor(n/2)]) / 2 : null
    };
  }

  function exportCSV(rows) {
    // Only internal mission keys and numeric aggregates enter the CSV.
    const lines = [['mission','sessions', ...Object.keys(rows[0][1])],
      ...rows.map(([id, stats]) => [id, id === 'all' ? records.size : stats.first, ...Object.values(stats)])];
    const data = lines.map(line => line.join(',')).join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([data], {type:'text/csv;charset=utf-8'}));
    a.download = 'trouble-chick-class.csv';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  function draw() {
    local.disabled = !events?.length;
    clear.disabled = records.size === 0;
    results.replaceChildren();
    if (!records.size) {
      add(results, 'p', t('No sessions here yet. Add records to see first decisions, confidence and response times.',
        'Henüz oturum yok. İlk kararları, güven düzeyini ve yanıt sürelerini görmek için kayıt ekleyin.'), 'tc-empty');
      return;
    }

    const eventsAll = [...records.values()].flat();
    const s = summarize(eventsAll);
    const rows = cards.map(({id,title}) => ({id,title,stats:summarize(eventsAll.filter(e => e.id === id))}));
    const head = add(results, 'div', null, 'tc-actions');
    add(head, 'h3', t(records.size + ' sessions · ' + s.responses + ' responses',
      records.size + ' oturum · ' + s.responses + ' yanıt'));
    button(head, t('Download group CSV', 'Grup CSV’sini indir'), () => exportCSV([['all',s], ...rows.map(r => [r.id, r.stats])]));
    const grid = add(results, 'dl', null, 'tc-stats');
    function metric(name, value, context) {
      const block = add(grid, 'div');
      add(block, 'dt', name);
      add(block, 'dd', value);
      add(block, 'dd', context);
    }
    metric(t('First decision accuracy','İlk karar doğruluğu'), percent(s.correct,s.first),
      ratio(s.correct,s.first) + t(' correct',' doğru'));
    metric(t('Incorrect PASS','Hatalı PASS'), ratio(s.wrong_pass,s.non_pass_cases),
      t('When FAIL or INCONCLUSIVE was warranted','FAIL veya INCONCLUSIVE gerekenlerde'));
    metric(t('Missing evidence identified','Kanıt eksikliğini fark etme'), ratio(s.recognized_inconclusive,s.inconclusive_cases),
      t('When INCONCLUSIVE was warranted','INCONCLUSIVE gerekenlerde'));
    metric(t('High-confidence errors','Yüksek güvenle yapılan hatalar'), ratio(s.high_confidence_errors,s.high_confidence),
      t('Among decisions at confidence 3/3','Güven düzeyi 3/3 olan kararlarda'));
    metric(t('Median time','Ortanca süre'), seconds(s.median_ms), t('First decisions only','Yalnızca ilk kararlar'));

    const missed = rows.filter(r => r.stats.correct < r.stats.first)
      .sort((a,b) => (b.stats.first - b.stats.correct) - (a.stats.first - a.stats.correct))[0];
    if (missed) {
      const note = add(results, 'div', null, 'tc-prompt');
      add(note, 'strong', t('Discuss next · ', 'Tartışma önerisi · ') + missed.title);
      add(note, 'p', t('Which piece of evidence would change your mind? Try the lab together.',
        'Hangi kanıt fikrinizi değiştirirdi? Deneyi birlikte yapın.'));
    }

    const table = add(results, 'table');
    add(table, 'caption', t('First decisions by mission · — means no observations',
      'Göreve göre ilk kararlar · — işareti veri olmadığını gösterir'));
    const tr = add(add(table,'thead'), 'tr');
    for (const label of [t('Mission','Görev'),t('Correct','Doğru'),t('Wrong PASS','Hatalı PASS'),t('Median','Ortanca')])
      add(tr, 'th', label).scope = 'col';
    const body = add(table,'tbody');
    for (const {title,stats} of rows) {
      if (!stats.first) continue;
      const row = add(body, 'tr');
      add(row, 'th', title).scope = 'row';
      const score = add(row,'td', ratio(stats.correct,stats.first));
      const bar = add(score,'span',null,'tc-meter');
      add(bar,'span').style.width = (100 * stats.correct / stats.first) + '%';
      add(row,'td',ratio(stats.wrong_pass,stats.non_pass_cases));
      add(row,'td',seconds(stats.median_ms));
    }
  }
  draw();
}
