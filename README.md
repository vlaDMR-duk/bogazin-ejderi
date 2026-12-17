# Boğazın Ejderi

Tarayıcıda çalışan 3B bir ejderha uçuş oyunu. Galata Kulesi'nin tepesinden havalanıyor, İstanbul Boğazı'nın üstünde kanat çırparak uçuyor ve ateş nefesinle 36 kâğıt feneri yakıyorsun. Gün batımından geceye geçerken şehir de seninle birlikte ışıklanıyor.

Tek bir HTML dosyası. three.js dışında hiçbir dış dosya yok: gökyüzü, bulutlar, su, şehir, ejderha ve sesler kodla üretiliyor.

## Nasıl oynanır

`index.html` dosyasını tarayıcıda açman yeterli. three.js internetten (jsDelivr) yüklendiği için bağlantı gerekir. Bazı tarayıcılar dosyayı doğrudan açınca modülleri engelleyebilir; o durumda klasörde küçük bir sunucu çalıştır:

```
python -m http.server
```

sonra `http://localhost:8000` adresini aç.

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

## Neler var

- Rayleigh/Mie saçılımlı gerçek zamanlı gökyüzü ve hacimsel bulutlar
- Şehri ve köprüleri yansıtan su, vapur dümen suları, kıyı köpüğü
- Camiler, Galata Kulesi, Kız Kulesi'nin feneri, Boğaziçi ve FSM köprüleri, mahya
- Gece pencere pencere yanan şehir, yollar ve akan araç ışıkları
- Levent gökdelenleri arasında altın halkalar, köprü altından geçişte ağır çekim
- Tamamen sentezlenmiş sesler ve Hicaz makamında ney ezgisi
- Bütün fenerler yanınca havai fişekli final

Ekran kartın zorlanırsa başlangıç ekranındaki kalite seçicisini düşür.

three.js (MIT lisansı) ile yapıldı.
