# Boğazın Ejderi

Tarayıcıda çalışan 3B bir ejderha uçuş oyunu. Galata Kulesi'nin tepesinden havalanıyor, İstanbul Boğazı'nın üstünde kanat çırparak uçuyor ve ateş nefesinle 36 kâğıt feneri yakıyorsun. Gün batımından geceye geçerken şehir de seninle birlikte ışıklanıyor.

İstersen ejderi ahırda bırakıp **Noel Baba** olursun: iki geyikli kızakla karlı İstanbul'un üstünden geçer, 12 hediyeyi paraşütle yerlerine bırakırsın.

Tek bir HTML dosyası, hiçbir dış dosya yok; three.js ve yazı tipleri de içine gömülü. Gökyüzü, bulutlar, su, şehir, ejderha ve sesler kodla üretiliyor.

## Nasıl oynanır

`index.html` dosyasını bilgisayarda ya da telefonda tarayıcıyla açman yeterli. İnternet bağlantısı ve sunucu gerekmez.

## Kontroller

| Tuş | İş |
|---|---|
| Fare / A D | Yatış ve dönüş |
| Fare / W S | Burun aşağı / yukarı |
| Boşluk (basılı tut) | Kanat çırp |
| Shift | Kanatları topla, dalış |
| Sol tık / F | Ateş püskür |
| Sağ tık / E | Kanatları aç, frenle |
| C · T · M | Kamera · zaman · müzik |
| K · G | Kar aç/kapa · kartpostal çek |
| Esc | Duraklat |

### Telefon ve tablet

Dokunmatik ekranda kontroller kendiliğinden gelir. Telefonu yan çevirmen önerilir.

| Dokunuş | İş |
|---|---|
| Ekranın sol altı (sürükle) | Yön, yükseliş ve alçalış |
| Kanat (basılı tut) | Havalan, kanat çırp |
| Ateş | Ateş püskür |
| Dalış / Fren | Hızla alçal / yavaşla |
| Üstteki simgeler | Kamera · zaman · müzik · duraklat |

Hız düşünce ejderha kendisi kanat çırpar, böylece tek başparmakla ateş ederken de uçabilirsin. Telefonda kalite "Orta" başlar.

## Noel Baba kipi

Başlangıç ekranında ya da mola menüsünde seçilir. Kontroller aynıdır; Kanat yerine **Koştur**, Ateş yerine **Hediye** gelir.

- Üç bölüm, 12 teslimat: dört mahalle, hareket hâlindeki iki vapur ve gece ekspresi
- Işık sütununa yaklaş. Parlak halka hediyenin düşeceği yeri gösterir, yeşile dönünce bırak
- Merkeze ne kadar yakınsa o kadar yıldız: en çok 36
- Her teslimatta bir yılbaşı ağacı yanar, mahalleli çevresine toplanır
- Son hediyeden sonra gökyüzünden ayrılma
- Arkada beş telifsiz yılbaşı ezgisi çalar: Jingle Bells, Deck the Halls, O Tannenbaum, neyle Silent Night ve yeni yılda Auld Lang Syne

Kar iki kipte de açılabilir. Karda Boğaz'a buzlar iner, vapurlar ve Galata Kulesi ışıklarla süslenir, ejderin ateşi değdiği yerdeki karı eritir. Şehirde beş dev kardan adam saklı; hepsini bulmanın bir ödülü var.

## Neler var

- Rayleigh/Mie saçılımlı gerçek zamanlı gökyüzü ve hacimsel bulutlar
- Şehri ve köprüleri yansıtan su, vapur dümen suları, kıyı köpüğü
- Camiler, Galata Kulesi, Kız Kulesi'nin feneri, Boğaziçi ve FSM köprüleri, mahya
- Gece pencere pencere yanan şehir, yollar ve akan araç ışıkları
- Levent gökdelenleri arasında altın halkalar, köprü altından geçişte ağır çekim
- Tamamen sentezlenmiş sesler ve Hicaz makamında ney ezgisi
- Bütün fenerler yanınca havai fişekli final
- O anki manzarayı pullu, damgalı karta çeviren kartpostal

Ekran kartın zorlanırsa başlangıç ekranındaki kalite seçicisini düşür.

## Geliştirme

Düzenlenecek kaynak `src/index.src.html`. `index.html` ondan üretilir, elle değiştirme:

```
npm install
npm run build
```

three.js (MIT lisansı) ile yapıldı. Yazı tipleri Cormorant Garamond ve Manrope (SIL Open Font License 1.1).

## Grafik

Hepsi kodla üretilir, dışarıdan doku ya da model yüklenmez.

- **Yüzeyler:** gürültüden üretilen normal haritaları ve PBR malzemeler (taş, sıva, kiremit, asfalt, kaya, cam cephe)
- **Işık:** bütün şehri kapsayan yumuşak gölgeler, bulut gölgeleri, ortam gölgelemesi (AO), gölge haritasında yürüyen hacimsel ışık huzmeleri
- **Gökyüzü:** Rayleigh, Mie ve ozon saçılımı, zaman içinde biriken hacimsel bulutlar, tül bulutlar, Samanyolu, iki katmanlı yükseklik sisi
- **Doğa:** örneklenmiş (instanced) çim ve çiçekler, yaprakta ve kanat zarında ışık geçirgenliği
- **Son işlem:** yumuşak eşikli bloom, ACES film tonu ve renk ayarı

Kalite dört kademelidir; oyun uzun süre yavaş kalırsa kendiliğinden bir kademe düşer.
