# Cansimidi — çevrimdışı acil durum uygulaması

İnternet olmadan çalışan ilk yardım, afet, SOS, mors, telsiz, konum/pusula, gök ve hazırlık rehberi.
Hesap yok, sunucu yok, takip yok. Bütün veriler cihazda kalır.

## Telefona / tablete / bilgisayara kurmak
Uygulamanın internetsiz çalışabilmesi için bir kez **https** adresinden açılması gerekir
(örnek: GitHub Pages, Netlify, Cloudflare Pages; hepsi ücretsiz). Açıldıktan sonra:

- **Android (Chrome):** menü (⋮) › *Uygulamayı yükle* / *Ana ekrana ekle*
- **iPhone / iPad (Safari):** Paylaş › *Ana Ekrana Ekle*
- **Bilgisayar (Chrome / Edge):** adres çubuğundaki *yükle* simgesi

Ana ekrandaki "● ÇEVRİMDIŞI HAZIR" yazısını gördükten sonra uçak modunda da açılır.

## Bilgisayarda yerel deneme
    cd hazirlik
    python3 -m http.server 8000
Tarayıcıda http://localhost:8000 adresini aç.

## Dosyalar
- `index.html`, `style.css`: arayüz
- `app.js`: ekranlar, SOS, fener, mors, GPS, pusula
- `data.js`: tüm rehber içerikleri (düzenlemesi kolay)
- `hesap.js`: güneş/ay hesapları, UTM/MGRS dönüşümleri
- `harita-veri.js`: Natural Earth (kamu malı) harita verisi
- `ilce-veri.js`: ilçe sınırları, © OpenStreetMap katkıcıları, ODbL 1.0
- `i18n-en.js`: İngilizce çeviriler
- `dugum.js`: düğüm çizimleri
- `qr.js`: QR kod üretici (MIT lisansı, Kazuhiko Arase)
- `sw.js`: çevrimdışı önbellek (içerik değişince `CACHE` sürüm adını artır)

## Sürüm 1.1'de eklenenler
- Çevrimdışı Türkiye haritası (81 il, kıyı, göl, nehir, şehir), iz kaydı, başlangıca dönüş, GPX paylaşımı
- Tıbbi kartı iPhone kilit ekranı görseline çevirme; kart ve aile planını AirDrop/mesajla paylaşma
- Verileri yedekleme ve geri yükleme
- Mikrofonla mors dinleyip çözme (deneysel)
- 46 rehber konusu (23 ilk yardım, 13 afet, 10 hayatta kalma)
- iPhone: sessiz moddayken de ses, ekranı açık tutma, ilk açılışta "Ana Ekrana Ekle" rehberi

## Sürüm 2.1'de eklenenler
- Yeni ad: **Cansimidi**. Yeni logo (kalkan ve ışık), kırmızı ana renk
- Gömülü yazı tipleri: Atkinson Hyperlegible (metin), Barlow Condensed (başlık), SIL OFL 1.1

## Sürüm 2.0'da eklenenler
- Güvendeyim / Yardım lazım: aile planındaki numaralara konumlu SMS
- 53 rehbere "30 saniyede" özet ve öncelik; rehber filtreleri
- Deprem tatbikatı ve açıklamalı bilgi testi
- Renkli modüller

## Sürüm 1.4'te eklenenler
- Haritada 973 ilçenin sınırları ve adları
- Gündüz görünümü (basılı harita gibi açık renkler, varsayılan) ve gece görünümü
- Yazılar artık üst üste binmiyor; önemli olan önce yazılıyor
- İlçe verisi: © OpenStreetMap katkıcıları, ODbL 1.0 (geoBoundaries üzerinden)

## Sürüm 1.3'te eklenenler
- Harita: ana yollar, demiryolları, şehir yerleşim alanları, dağ zirveleri, dağ sıraları, deniz adları, gösterge, kuzey işareti
- Izgara derece-dakika-saniye ya da ondalık; haritanın altında konumun ("Sen:")
- "Harita nasıl okunur?" çizimli rehber
- Afet toplanma alanlarım: e-Devlet'ten öğrendiğin alanı kaydet; ana ekranda mesafe ve yön, pusulayla oraya git

## Sürüm 1.2'de eklenenler
- İngilizce dil desteği (ana ekrandaki EN/TR düğmesi ya da Araçlar › Dil)
- Düğüm çizimleri: kazık bağı, sekiz, kroze, prusik, çadır gergisi
- QR kod ile internetsiz paylaşım: konum, tıbbi kart, aile planı
- Deniz rehberleri: denize adam düştü, seyir ışıkları, deniz haritası okuma (toplam 49 konu)

## Bilinen sınırlar (web sürümü)
- iPhone'da tarayıcı kamera flaşını kontrol edemez; "Ekran feneri" ve "Ekranla gönder" kullanılır.
- Tarayıcılar barometreye erişemez.
- iPhone'da uygulama arka plandayken ya da ekran kilitliyken konum alınamaz (iz kaydı ekran açıkken sürer).
- Harita genel yönelim içindir; patika ve sokak göstermez.
- Afet toplanma alanları için açık lisanslı ulusal veri yok; e-Devlet'ten öğrenip işaret noktası olarak kaydet.

Bu uygulama başvuru kaynağıdır; ilk yardım eğitiminin ve resmi uyarıların yerini tutmaz.
