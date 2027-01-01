# Ankara İş İlanları — Web Sitesi

**ANKARA İŞ İLANLARI** (`@06is.ilanlari`) kanalı için hazırlanmış hızlı, mobil uyumlu ve ücretsiz barındırılabilir web sitesi.

## Dosya Yapısı

- `index.html` — Sayfa yapısı ve SEO bilgileri
- `styles.css` — Tasarım sistemi ve mobil uyumlu stiller
- `config.js` — **Kanal bağlantıları ve ilan listesi (düzenleyeceğiniz tek dosya)**
- `app.js` — Arama, ilçe/kategori filtreleme, kaydedilen ilanlar ve İlan Ver metin oluşturucu
- `assets/ankara-hero.jpg` — Optimize edilmiş Ankara şehir manzarası

## Telegram ve Facebook Bağlantılarını Ekleme

`config.js` dosyasını açıp ilgili `url` alanlarını doldurmanız yeterlidir:

```js
{
  id: "telegram",
  ...
  url: "https://t.me/KULLANICI_ADINIZ",
},
{
  id: "facebook",
  ...
  url: "https://facebook.com/SAYFA_ADINIZ",
},
```

Bağlantıyı eklediğiniz anda sitedeki ilgili kart otomatik olarak tıklanabilir **Kanala Katıl / Sayfayı Aç** butonuna dönüşür.

## Yeni İlan Ekleme

`config.js` içindeki `window.ORNEK_ILANLAR` dizisinin başına aynı yapıda yeni bir ilan nesnesi ekleyin.

## Ücretsiz Yayına Alma Seçenekleri

1. **Netlify Drop (En kolay):** `ankara-is-ilanlari` klasörünü [app.netlify.com/drop](https://app.netlify.com/drop) ekranına sürükleyip bırakın; birkaç saniyede HTTPS'li linkiniz hazır olur.
2. **GitHub Pages / Cloudflare Pages / Vercel:** Klasörü bir GitHub deposuna yükleyip ücretsiz yayınlayabilirsiniz.
