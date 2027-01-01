/**
 * ANKARA İŞ İLANLARI — SİTE VE KANAL AYARLARI
 *
 * Telegram ve Facebook bağlantılarınızı aldığınızda yalnızca aşağıdaki
 * tırnak içi alanları doldurmanız yeterlidir. Boş bırakılan kanallar sitede
 * "Yakında / Bağlantı eklenecek" uyarısıyla şık bir şekilde gösterilir.
 */

window.SITE_CONFIG = {
  markaAdi: "ANKARA İŞ İLANLARI",
  kisaAciklama:
    "Ankara'nın tüm ilçelerinden güncel tam zamanlı, yarı zamanlı ve vardiyalı iş ilanlarını her gün kanallarımızda paylaşıyoruz.",
  kullaniciAdi: "@06is.ilanlari",
  sehir: "Ankara",

  // İletişim (isteğe bağlı, boş bırakılabilir)
  iletisimEposta: "",
  iletisimTelefon: "", // Örn: "905xxxxxxxxx" (başında + olmadan, boşluksuz)

  // Sosyal medya ve kanal bağlantıları
  kanallar: [
    {
      id: "whatsapp",
      ad: "WhatsApp Kanalı",
      altBaslik: "Yeni ilanlar anında cebinize gelsin",
      etiket: "En Hızlı Bildirim",
      url: "https://whatsapp.com/channel/0029VbCCa3SFSAsunUFUyH0v",
      butonMetni: "Kanala Katıl",
      aktif: true,
    },
    {
      id: "instagram",
      ad: "Instagram",
      altBaslik: "@06is.ilanlari · Günlük hikâye ve gönderiler",
      etiket: "Günlük Akış",
      url: "https://www.instagram.com/06is.ilanlari?hvrq=YmVyeXAzb3d5ZXRl",
      butonMetni: "Takip Et",
      aktif: true,
    },
    {
      id: "telegram",
      ad: "Telegram Kanalı",
      altBaslik: "Arşivlenmiş tüm ilanlar ve hızlı arama",
      etiket: "Arşiv",
      url: "", // Örn: "https://t.me/ankara_is_ilanlari"
      butonMetni: "Kanala Katıl",
      aktif: true,
    },
    {
      id: "facebook",
      ad: "Facebook Sayfası",
      altBaslik: "Topluluk paylaşımları ve işveren duyuruları",
      etiket: "Topluluk",
      url: "", // Örn: "https://facebook.com/..."
      butonMetni: "Sayfayı Aç",
      aktif: true,
    },
  ],
};

/**
 * ÖRNEK İŞ İLANLARI LİSTESİ
 * Yeni ilan eklemek için aşağıdaki listeye aynı yapıda bir blok ekleyebilirsiniz.
 */
window.ORNEK_ILANLAR = [
  {
    id: "ank-101",
    baslik: "Mağaza Satış Danışmanı",
    firma: "Kızılay Giyim Mağazası",
    ilce: "Çankaya",
    semt: "Kızılay / Tunus",
    kategori: "Hizmet & Mağaza",
    calismaSekli: "Tam Zamanlı",
    maas: "26.000 - 30.000 TL + Prim",
    tarih: "Bugün",
    saat: "09:30",
    sira: 1,
    ozet:
      "Kızılay şubemizde vardiya sistemine uyum sağlayabilecek, güler yüzlü ve ekip çalışmasına yatkın satış danışmanları aranıyor.",
    detaylar: [
      "En az lise mezunu, tercihen perakende sektöründe deneyimli",
      "İki vardiya düzeninde (09:30-18:00 / 13:30-22:00) çalışabilecek",
      "Haftada 1 gün hafta içi izin",
      "SGK, yemek kartı ve aylık satış primi imkânı",
    ],
    basvuruNotu:
      "Başvuru ve güncel iletişim bilgileri için WhatsApp kanalımızdaki ilgili ilana göz atabilirsiniz.",
  },
  {
    id: "ank-102",
    baslik: "CNC Operatörü (Torna / Freze)",
    firma: "Ostim Hassas Makine",
    ilce: "Yenimahalle",
    semt: "OSTİM OSB",
    kategori: "Sanayi & Üretim",
    calismaSekli: "Tam Zamanlı",
    maas: "35.000 - 45.000 TL",
    tarih: "Bugün",
    saat: "08:45",
    sira: 2,
    ozet:
      "OSTİM Organize Sanayi Bölgesi'ndeki üretim tesisimizde teknik resim okuyabilen deneyimli CNC operatörü alınacaktır.",
    detaylar: [
      "CNC torna veya dik işleme merkezlerinde en az 2 yıl deneyim",
      "Ölçüm aletlerini (kumpas, mikrometre) etkin kullanabilme",
      "Hafta içi 08:00-18:00, cumartesi-pazar tatil",
      "Ulus, Keçiören, Demetevler ve Sincan güzergâhlarında servis",
    ],
    basvuruNotu:
      "Başvuru detayları ve fabrika adresi için WhatsApp kanalımızı takip edin.",
  },
  {
    id: "ank-103",
    baslik: "Ön Muhasebe ve Ofis Asistanı",
    firma: "Söğütözü Danışmanlık",
    ilce: "Çankaya",
    semt: "Söğütözü",
    kategori: "Ofis & Yönetim",
    calismaSekli: "Tam Zamanlı",
    maas: "28.000 - 33.000 TL",
    tarih: "Bugün",
    saat: "11:10",
    sira: 3,
    ozet:
      "E-fatura, cari hesap takibi ve evrak düzenleme süreçlerini yürütecek düzenli ve dikkatli çalışma arkadaşı arıyoruz.",
    detaylar: [
      "Logo veya Mikro programlarından en az birinde temel bilgi",
      "MS Excel ve Google E-Tablolar kullanımına hâkim",
      "Hafta içi 09:00-18:00 çalışma düzeni",
      "Yol ücreti, yemek ve özel sağlık sigortası desteği",
    ],
    basvuruNotu:
      "Güncel özgeçmiş gönderim adresi WhatsApp ve Instagram hikâyelerimizde paylaşılıyor.",
  },
  {
    id: "ank-104",
    baslik: "Depo ve Sevkiyat Personeli",
    firma: "Anadolu Lojistik Dağıtım",
    ilce: "Sincan",
    semt: "Sincan OSB",
    kategori: "Lojistik & Kurye",
    calismaSekli: "Vardiyalı",
    maas: "29.000 TL + Mesai",
    tarih: "Dün",
    saat: "16:20",
    sira: 4,
    ozet:
      "Ürün kabul, barkodlama, sipariş hazırlama ve araç yükleme süreçlerinde görev alacak takım arkadaşları aranıyor.",
    detaylar: [
      "El terminali ve depo düzenine hızlı uyum sağlayabilen",
      "Askerlik hizmetini tamamlamış veya muaf",
      "Üç vardiya düzeninde çalışabilen (ek vardiya primi)",
      "Sincan, Etimesgut, Yenimahalle servis + sıcak yemek",
    ],
    basvuruNotu:
      "Toplu görüşme gün ve saatleri için kanallarımızdaki duyuruları takip edebilirsiniz.",
  },
  {
    id: "ank-105",
    baslik: "Diş Kliniği Hasta Kabul ve Sekreter",
    firma: "Özel Batıkent Ağız ve Diş",
    ilce: "Yenimahalle",
    semt: "Batıkent",
    kategori: "Sağlık",
    calismaSekli: "Tam Zamanlı",
    maas: "25.000 - 29.000 TL",
    tarih: "Dün",
    saat: "14:05",
    sira: 5,
    ozet:
      "Randevu planlama, hasta karşılama ve telefon trafiğini yönetecek iletişim becerisi yüksek çalışma arkadaşı arıyoruz.",
    detaylar: [
      "Tercihen sağlık sektöründe veya hasta kabulde deneyim",
      "Bilgisayar ve randevu yazılımlarını rahat kullanabilen",
      "Güler yüzlü, diksiyonu düzgün ve çözüm odaklı",
      "Pazar günleri kapalı, yemek ve yol desteği mevcut",
    ],
    basvuruNotu:
      "İletişim ve randevu bilgileri WhatsApp kanalımızdaki ilan kartında yer alır.",
  },
  {
    id: "ank-106",
    baslik: "Kurye (Kendi Motoru / Firma Aracı)",
    firma: "Başkent Ekspres Paket",
    ilce: "Keçiören",
    semt: "Etlik / Bağlum",
    kategori: "Lojistik & Kurye",
    calismaSekli: "Yarı Zamanlı",
    maas: "Paket Başı / Esnek",
    tarih: "Dün",
    saat: "10:15",
    sira: 6,
    ozet:
      "Etlik, Ayvalı ve Keçiören çevresinde esnek saatlerle çalışabilecek A1/A2 ehliyetli kurye arkadaşlara ihtiyaç vardır.",
    detaylar: [
      "Kendi motosikletiyle veya firma aracıyla çalışma seçeneği",
      "Akşam ve hafta sonu ek vardiya imkânı",
      "Haftalık düzenli ödeme garantisi",
      "Bölgeye hâkimiyet ve güvenli sürüş önceliklidir",
    ],
    basvuruNotu:
      "Detaylı paket ücret tablosu için kanallarımızı takip edebilirsiniz.",
  },
  {
    id: "ank-107",
    baslik: "Barista ve Kafe Servis Elemanı",
    firma: "Bahçelievler Kahve Atölyesi",
    ilce: "Çankaya",
    semt: "Bahçelievler 7. Cad.",
    kategori: "Hizmet & Mağaza",
    calismaSekli: "Yarı Zamanlı",
    maas: "22.000 - 26.000 TL + Tip",
    tarih: "2 gün önce",
    saat: "17:40",
    sira: 7,
    ozet:
      "Üniversite öğrencilerine uygun esnek ders programı uyumlu vardiyalarla barista ve servis personeli alınacaktır.",
    detaylar: [
      "Espresso makinesi ve temel kahve bilgisi tercih sebebidir (eğitim verilir)",
      "Haftada 4 veya 5 gün esnek vardiya düzeni",
      "Öğrenci dostu çalışma saatleri",
      "Bahşiş havuzu, yemek ve SGK dâhil",
    ],
    basvuruNotu:
      "Doğrudan başvuru formu ve şube bilgileri WhatsApp kanalımızda yayınlanmıştır.",
  },
  {
    id: "ank-108",
    baslik: "Junior Web Geliştirici (Uzaktan / Hibrit)",
    firma: "Teknokent Yazılım Stüdyosu",
    ilce: "Uzaktan / Hibrit",
    semt: "ODTÜ Teknokent",
    kategori: "Bilişim",
    calismaSekli: "Staj",
    maas: "Görüşmede Belirlenecek",
    tarih: "2 gün önce",
    saat: "12:00",
    sira: 8,
    ozet:
      "HTML, CSS, JavaScript ve temel React bilgisine sahip, uzun dönem staj veya yetiştirilmek üzere junior adaylar aranıyor.",
    detaylar: [
      "Haftada 2 gün ofis (ODTÜ Teknokent), 3 gün uzaktan",
      "Git kullanımı ve temel web standartlarına aşinalık",
      "Portföy veya örnek GitHub projesi büyük avantajdır",
      "Dönem sonunda tam zamanlı kadroya geçiş imkânı",
    ],
    basvuruNotu:
      "Portföy gönderim bağlantısı Instagram ve WhatsApp kanal duyurularımızdadır.",
  },
  {
    id: "ank-109",
    baslik: "Oto Elektrik ve Bakım Ustası",
    firma: "Şaşmaz Oto Servis Merkezi",
    ilce: "Etimesgut",
    semt: "Şaşmaz",
    kategori: "Sanayi & Üretim",
    calismaSekli: "Tam Zamanlı",
    maas: "40.000 TL ve üzeri",
    tarih: "3 gün önce",
    saat: "09:00",
    sira: 9,
    ozet:
      "Şaşmaz Oto Sanayi'deki tam donanımlı servisimizde arıza tespit cihazı kullanabilen deneyimli usta alınacaktır.",
    detaylar: [
      "Binek ve hafif ticari araçlarda en az 3 yıl tecrübe",
      "Arıza tespit cihazları ve elektrik şeması okuma bilgisi",
      "Pazar tatil, SGK + sıcak yemek + düzenli maaş",
      "Uzun vadeli çalışmaya uygun, temiz atölye ortamı",
    ],
    basvuruNotu:
      "Atölye konumu ve yetkili numarası WhatsApp kanalımızda paylaşılmıştır.",
  },
  {
    id: "ank-110",
    baslik: "İngilizce Öğretmeni (Etüt / Kurs)",
    firma: "Eryaman Dil Akademisi",
    ilce: "Etimesgut",
    semt: "Eryaman",
    kategori: "Eğitim",
    calismaSekli: "Yarı Zamanlı",
    maas: "Saat Ücreti / Dolgun",
    tarih: "3 gün önce",
    saat: "15:15",
    sira: 10,
    ozet:
      "İlkokul ve ortaokul gruplarıyla konuşma odaklı dersler işleyecek enerjik İngilizce öğretmeni aranmaktadır.",
    detaylar: [
      "İngilizce Öğretmenliği, İngiliz Dili ve Edebiyatı veya formasyonlu mezun",
      "Hafta içi öğleden sonra ve cumartesi gruplarına uyum",
      "Küçük sınıflarda (en fazla 10 öğrenci) verimli ders ortamı",
      "Metro istasyonuna 5 dakika yürüme mesafesi",
    ],
    basvuruNotu:
      "Başvuru koşulları için WhatsApp veya Instagram üzerinden ulaşabilirsiniz.",
  },
];
