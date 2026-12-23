# Boğazın Ejderi

Tarayıcıda çalışan 3B bir ejderha uçuş oyunu. Galata Kulesi'nin tepesinden havalanıyor, İstanbul Boğazı'nın üstünde kanat çırparak uçuyor ve ateş nefesinle 36 kâğıt feneri yakıyorsun. Gün batımından geceye geçerken şehir de seninle birlikte ışıklanıyor.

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

## Neler var

- Rayleigh/Mie saçılımlı gerçek zamanlı gökyüzü ve hacimsel bulutlar
- Şehri ve köprüleri yansıtan su, vapur dümen suları, kıyı köpüğü
- Camiler, Galata Kulesi, Kız Kulesi'nin feneri, Boğaziçi ve FSM köprüleri, mahya
- Gece pencere pencere yanan şehir, yollar ve akan araç ışıkları
- Levent gökdelenleri arasında altın halkalar, köprü altından geçişte ağır çekim
- Tamamen sentezlenmiş sesler ve Hicaz makamında ney ezgisi
- Bütün fenerler yanınca havai fişekli final

Ekran kartın zorlanırsa başlangıç ekranındaki kalite seçicisini düşür.

## Geliştirme

Düzenlenecek kaynak `src/index.src.html`. `index.html` ondan üretilir, elle değiştirme:

```
npm install
npm run build
```

three.js (MIT lisansı) ile yapıldı. Yazı tipleri Cormorant Garamond ve Manrope (SIL Open Font License 1.1).
