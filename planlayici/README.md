# 2027 Dijital Planlayıcı

Tablette yatay açılan, bağlantılı (tıklanabilir) bir PDF planlayıcı. Türkçe, 515 sayfa, 8 renk.

![Renkler](onizleme-renkler.png)

## Neler var?
- **Kapak** (dokununca içindekilere gider) ve **İçindekiler** sayfası: her bölüme tek dokunuşla gidilir
- **Kenar sekmeleri:** sağda ≡ (içindekiler) ve 12 ay, solda 2027, Hedefler, Alışkanlık, Finans, Sağlık, Projeler, Okul/İş, Hobiler, Şablonlar, Notlar
- **Yıllık:** 2027 takvimi, özel günler ve resmi tatiller, yıllık hedefler, vizyon panosu, yılın özeti, kendime mektup, doğum günleri, okuma listesi
- **Aylık (12 ay):** aylık plan (güne dokun: günlük sayfa, H düğmesine dokun: haftalık sayfa), alışkanlık takibi, bütçe
- **Haftalık (53 hafta):** 7 gün sütunu, haftanın odağı, su takibi, alışkanlıklar, öncelikler, yapılacaklar, notlar
- **Günlük (365 gün):** 06:00–23:00 saat planı, öncelikler, ruh hali, su, uyku, şükran, yapılacaklar, notlar; önceki/sonraki gün düğmeleri
- **Alışkanlık:** yıllık ruh hali, yıllık alışkanlık, uyku, 30 ve 100 gün meydan okuma, okuma takibi
- **Finans:** yıllık bütçe, harcama, birikim hedefleri, borç takibi
- **Sağlık:** sağlık takibi, egzersiz, kilo ve ölçüler, yemek planı ve alışveriş listesi
- **Hedefler ve projeler:** 4 hedef sayfası, 4 proje sayfası
- **Okul ve iş:** ders programı, ödev takibi, sınav takvimi, toplantı notları
- **Hobiler:** film, dizi, podcast, gezilecek yerler, favoriler, kitaplık
- **Şablonlar:** noktalı, çizgili, kareli, boş, yapılacaklar, Cornell, 2 ve 4 bölmeli, 10 not sayfası

| Aylık | Haftalık | Günlük |
|---|---|---|
| ![](onizleme-aylik.png) | ![](onizleme-haftalik.png) | ![](onizleme-gunluk.png) |

## Nasıl kullanılır?
`pdf/` klasöründen bir renk seç ve PDF'i şu uygulamalardan birinde aç:
GoodNotes, Notability, Noteshelf, Samsung Notes, Xodo, Flexcil, PDF Expert.

GoodNotes'ta bağlantıların çalışması için kalem modundan çıkıp **okuma moduna** geç ya da bağlantıya parmağınla dokun.

## Yeniden üretmek / değiştirmek
    pip install reportlab
    python3 olustur.py                 # 8 rengin hepsi
    python3 olustur.py --renk mint     # tek renk

Renkler `TEMALAR`, tatiller `OZEL` sözlüğündedir. Dini bayram tarihleri takvim tahminidir.
Yazı tipi: Poppins (SIL Open Font License, `fontlar/OFL.txt`).
