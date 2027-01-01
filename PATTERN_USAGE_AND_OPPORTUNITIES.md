# Örüntü kullanım ve uygunluk analizi — trouble-chick-assurance-cards

Tarih: 2027-01-01 · [Örüntü ağacı (arşiv)](https://github.com/cigdemavci/processes/blob/main/wiki/PATTERN_TREE.md) · [Mimari beş görünüm](ARCHITECTURE_VIEWS.md) · [Mimari–kod gap](ARCHITECTURE_CODE_GAP.md) · [Kalite modeli](QUALITY_MODEL.md) · [Kalite odaklı tasarım](QUALITY_DRIVEN_ARCHITECTURE.md)

**Mevcut fark kararı:** Kod önde — as-built eksik. **Kaynak revizyonu:** [`99241c617656`](https://github.com/cigdemavci/trouble-chick-assurance-cards/tree/99241c6176567daac060fd372e0eb049cc4549f7).

## 1. Kaynakta gözlenen örüntü/mekanizma işaretleri

Aşağıdaki eşleştirme örüntünün tam implementasyonu, onayı veya deployment doğrulaması değildir. Özellikle bir veri sınıfı veya validator tek başına tam sözleşme, yerel simülasyon gerçek dağıtık mimari ya da fonksiyonel modül gerçek ajan değildir.

| Arşiv örüntüsü / taktiği | Tip | Somut gözlem | Durum | İncelenen kaynak seti |
|---|---|---|---|---|
| [DT23 Modular Boundaries / Değişimi kapsülleme](https://docs.google.com/document/d/1hAjnrkXDN83bqnRV-EYSn1MT95XjR_e4tEUNcM3WIrQ/edit#heading=h.5dg4mhrrdb8d) | Tasarım taktiği | app.js/deck.js/labs.js modülleri | Kaynakta mekanizma işareti | [`index.html`](https://github.com/cigdemavci/trouble-chick-assurance-cards/blob/99241c6176567daac060fd372e0eb049cc4549f7/index.html), [`app.js`](https://github.com/cigdemavci/trouble-chick-assurance-cards/blob/99241c6176567daac060fd372e0eb049cc4549f7/app.js), [`deck.js`](https://github.com/cigdemavci/trouble-chick-assurance-cards/blob/99241c6176567daac060fd372e0eb049cc4549f7/deck.js), [`labs.js`](https://github.com/cigdemavci/trouble-chick-assurance-cards/blob/99241c6176567daac060fd372e0eb049cc4549f7/labs.js) |
| [DT38 Human Review Trigger / İnsan incelemesine yönlendirme](https://docs.google.com/document/d/1hAjnrkXDN83bqnRV-EYSn1MT95XjR_e4tEUNcM3WIrQ/edit#heading=h.n9p8x9y7bq88) | Tasarım taktiği | check/answer flow eğitim simülasyonu | Kısmi / benzetim / yapısal benzerlik | [`index.html`](https://github.com/cigdemavci/trouble-chick-assurance-cards/blob/99241c6176567daac060fd372e0eb049cc4549f7/index.html), [`app.js`](https://github.com/cigdemavci/trouble-chick-assurance-cards/blob/99241c6176567daac060fd372e0eb049cc4549f7/app.js), [`deck.js`](https://github.com/cigdemavci/trouble-chick-assurance-cards/blob/99241c6176567daac060fd372e0eb049cc4549f7/deck.js), [`labs.js`](https://github.com/cigdemavci/trouble-chick-assurance-cards/blob/99241c6176567daac060fd372e0eb049cc4549f7/labs.js) |

## 2. Önceki mimari belgelerindeki örüntü iddiaları

Kaynak: Önceki açık mimari belgesi tespit edilmedi.. Bunlar eski dokümanın bildirdiği durumdur, bu tur bağımsız test sonucu değildir.

Örüntü kimliği ve açık durum içeren satır bulunamadı; yeni kaynak işaretleriyle karıştırılmadı.

## 3. Uygulanabilir / güçlendirilebilir örüntüler

**Proje özelindeki gerekçe:** Card state, learning evidence, incomplete assessment; agent mimarisi zorunlu değil.

| Arşiv örüntüsü / taktiği | Tip | Karar önerisi | Trade-off / sınırlama |
|---|---|---|---|
| [DT25 Typed Contracts / Girdi ve çıktıyı şemayla sınırlama](https://docs.google.com/document/d/1hAjnrkXDN83bqnRV-EYSn1MT95XjR_e4tEUNcM3WIrQ/edit#heading=h.raobtj3ckg92) | Tasarım taktiği | Aday — değerlendirmeye al | Şema sürümü ve yanlış ret riski; geçerli/geçersiz/unknown örneklerini doğrula. |
| [DT36 Explicit Unavailable and Unknown / Bilinmeyeni görünür tutma](https://docs.google.com/document/d/1hAjnrkXDN83bqnRV-EYSn1MT95XjR_e4tEUNcM3WIrQ/edit#heading=h.85c10oimfl5) | Tasarım taktiği | Aday — değerlendirmeye al | Şema sürümü ve yanlış ret riski; geçerli/geçersiz/unknown örneklerini doğrula. |
| [DT29 Append-Only Provenance / Karar kökenini koruma](https://docs.google.com/document/d/1hAjnrkXDN83bqnRV-EYSn1MT95XjR_e4tEUNcM3WIrQ/edit#heading=h.vh5d6b3detbt) | Tasarım taktiği | Aday — değerlendirmeye al | Kayıt hacmi ve veri gizliliği; yalnız gerekli kimlik/revizyon. |

**Gap:** app.js/deck.js/labs.js kart, artwork, lab ve progress işlevleri içeriyor; aday CardPresenter tek sınıfa indirgenmiş, gerçek UI/state/evaluation modülleri çizilmeli.

**Aksiyon:** Card schema/answer evaluation/local progress/state akışını ayrı modelle; test fixture.

### Kalite senaryosu ile doğrulama

| Hedef kalite | Önceki kalite modelindeki doğrulama senaryosu |
|---|---|
| functional suitability | Play each mission fixture; evidence and decision feedback correspond to the selected case. |
| interaction capability | Switch English/Turkish and revisit mission; no loss of intended state. |
| security | Use offline browser and monitor network; game state remains local, external links explicit. |

Örüntü seçimi ancak kalite senaryosu için ölçülebilir fayda ve gözden geçirilmiş ADR ile kabul edilir. Katalogdaki L0, aday veya tasarım statüsü değiştirilmez. Aşırı tasarımdan kaçın: yerel prototip için agent, microservice, dağıtık koordinasyon ve ayrı DB ancak gerçek gereksinim doğurursa seçilir.

## 4. Klasik tasarım örüntüleri — önceki kalite odaklı tasarımdan adaylar

Aşağıdaki mekanizma–klasik örüntü eşlemesi ayrı bir öneri katmanıdır. Birleşik arşiv ağacında doğrudan ID bulunmayan GoF/mimari terimleri arşiv örüntüsü sayılmaz; kodda kullanıldığı iddia edilmez.

| Mekanizma | Aday örüntü (önceki tasarım) |
|---|---|
| case deck schema and mission state reducer | State |
| locale adapter over stable card IDs | Adapter |
| offline assets and browser-local state boundary | Module |

## 5. Kabul ve kanıt

- Kaynak sınıf/fonksiyon, arayüz, dependency ve runtime davranışı ile pattern katılımcılarını eşleştir.
- Gözlenen yerel mekanizmayı tam örüntü kabul etme; eski belge statüsünü de ayrı tut.
- Hedef mimari seçimi, test, hata/unknown senaryosu, kalite ölçümü ve ADR ile doğrula. Bu tur test veya deploy çalıştırılmadı, AML yükseltilmedi.
- Kısıtlı/patent adaylarında yalnız daha önce kataloglanan ID ve genel yaklaşım kullanılmıştır; yayımlanmamış tasarım ayrıntısı aktarılmamıştır.
