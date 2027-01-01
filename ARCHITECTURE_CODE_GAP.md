# Mimari–kod fark analizi — trouble-chick-assurance-cards

Tarih: 2027-01-01 · **Karar: Kod önde — as-built eksik** · **Öncelik: P2 — tersine mimari mühendislik**

## 1. Karşılaştırma tablosu

| Boyut | Kod / as-is | Mimari / to-be | Fark |
|---|---|---|---|
| Genel kapsam | 8 kaynak adayı, 0 test dosyası adayı | Önceki taramada ayrı mimari baseline bulunamadı; [yeni beş görünüm](ARCHITECTURE_VIEWS.md) | app.js/deck.js/labs.js kart, artwork, lab ve progress işlevleri içeriyor; aday CardPresenter tek sınıfa indirgenmiş, gerçek UI/state/evaluation modülleri çizilmeli. |
| Sınıf / veri modeli | `action`, `read`, `save`, `refreshProgress`, `refreshTicks`, `warn`, `cardURL`, `navigate` | `CardSelection`, `AssuranceCard`, `CardPresenter`, `ContentGuard`, `CardExplanation`, `SessionState` | Aday sınıf/rol adları örnek deklarasyonlarla birebir eşlenmedi. İsim farkı tek başına işlev yokluğu değildir; anlamsal eşleme gerekir. |
| Bileşen ve çalışma sınırı | `index.html`, `app.js`, `deck.js`, `labs.js` | `static-ui` mantıksal mimari; aday tasarım | Gerçek modül, bağımlılık ve çalışma sınırı ile aday komponent arasında 1:1 iz henüz onaylanmadı. |
| Aktivite / DFD / sequence | Kaynak örneğinde işlev ve veri yapıları gözlendi; çağrı/durum sırası çalıştırılarak izlenmedi. | `CardSelection → ContentGuard → CardPresenter → CardExplanation / SessionState`, hata/unknown dalı ve kanıt kaydı | Card schema/answer evaluation/local progress/state akışını ayrı modelle; test fixture. |
| Kalite / test | 0 test adayı; örnek test yok | [Kalite modeli](QUALITY_MODEL.md) ve [kalite odaklı tasarım](QUALITY_DRIVEN_ARCHITECTURE.md) | Bu tur test çalıştırılmadı; quality scenario sonuçları ve karar bazında trace gereklidir. |

**Karar gerekçesi:** Uygulama yapısı gözleniyor; önceki taramada tam açık mimari baseline görünmüyor, yeni UML aday tasarım.

## 2. Kaynak kanıtı — [incelenen Git revizyonu](https://github.com/cigdemavci/trouble-chick-assurance-cards/tree/99241c6176567daac060fd372e0eb049cc4549f7)

| Kaynak | Gözlemlenen tanımlar (seçili) | İnceleme |
|---|---|---|
| [`index.html`](https://github.com/cigdemavci/trouble-chick-assurance-cards/blob/99241c6176567daac060fd372e0eb049cc4549f7/index.html) | Dosya gözlendi; isimli sınıf/işlev bu örnekte ayrıştırılmadı | Dosya içeriği yeniden okundu (büyük dosya üst sınırı uygulanabilir) |
| [`app.js`](https://github.com/cigdemavci/trouble-chick-assurance-cards/blob/99241c6176567daac060fd372e0eb049cc4549f7/app.js) | `action`, `read`, `save`, `refreshProgress`, `refreshTicks`, `warn`, `cardURL`, `navigate` | Sınırlı kaynak örneği |
| [`deck.js`](https://github.com/cigdemavci/trouble-chick-assurance-cards/blob/99241c6176567daac060fd372e0eb049cc4549f7/deck.js) | Dosya gözlendi; isimli sınıf/işlev bu örnekte ayrıştırılmadı | Sınırlı kaynak örneği |
| [`labs.js`](https://github.com/cigdemavci/trouble-chick-assurance-cards/blob/99241c6176567daac060fd372e0eb049cc4549f7/labs.js) | `mountLab`, `update`, `check`, `choices`, `range`, `refresh` | Sınırlı kaynak örneği |


## 3. Aksiyon ve kabul

- Card schema/answer evaluation/local progress/state akışını ayrı modelle; test fixture.
- Gerçek sınıf/bileşen ve interface kontratını kaynak revizyonu ile ilişkilendir; nominal, hata ve belirsizlik dalını ölç.
- Hedef D seçilmediği sürece dağıtık alternatifi zorunlu implementasyon eksikliği olarak açma. Tasarım sahibi kararını kaydet.
- Uygunluk testi çalıştırılmadan maturity seviyesi yükseltilmez.

## 4. Sınırlar

Bu bir kaynak örneklerine ve mimari belgelerine dayalı statik gap incelemesidir; tüm satırların tam AST/çağrı grafı analizi, dinamik yürütme, kalite ölçümü veya bağımsız denetim değildir. Aday UML isimlerinin kodda birebir geçmemesi tek başına uygunsuzluk kanıtı değildir. Test sayısı dosya adayı sayısıdır, başarı sonucu değildir.
