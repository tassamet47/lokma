# Lokma İngilizce

Her gün 5 dakikalık mikro görevlerle İngilizce öğreten, telefona kurulabilen (PWA) ücretsiz web sitesi.

**Her günün lokması (4 adım):**
1. **5 yeni kelime**: çevrilebilir kartlar, sesli okuma, örnek cümle
2. **Mini test**: anlam, boşluk doldurma, dinleyip seçme
3. **Günün kalıbı**: dinle, mikrofonla sesli söyle, telaffuz puanını gör
4. **Gerçek hayat görevi**: kısa yazma ya da uygulama görevi (İngilizce defterine kaydedilir)

Öğrenilen kelimeler **Tekrar** sekmesinde aralıklı tekrar (Leitner kutuları) ile pekiştirilir.
Seri, puan, takvim, rozetler, yedekleme, açık/koyu tema vardır. Veriler yalnızca cihazda (localStorage) tutulur.

## Dosyalar
- `index.html`: uygulamanın tamamı (tasarım + kod)
- `data.js`: kelimeler (A1–B2, ~400), kalıplar ve görevler. Yeni içerik eklemek için buraya satır ekle.
- `sw.js`, `manifest.webmanifest`, `icon-*.png`: telefona kurulum ve internetsiz çalışma

