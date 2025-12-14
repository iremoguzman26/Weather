# 🌤️ Modern Hava Durumu Uygulaması

HTML5, CSS3 ve Vanilla JavaScript kullanılarak geliştirilmiş, şık ve minimalist bir hava durumu web uygulamasıdır. Kullanıcılara anlık hava durumu verilerini modern bir "Glassmorphism" (Buzlu Cam) tasarımıyla sunar.

## 🌟 Özellikler

*   **Anahtarsız (Keyless) API Kullanımı:** Open-Meteo altyapısı sayesinde herhangi bir API anahtarı (API Key) almaya gerek kalmadan çalışır.
*   **Dinamik Arkaplan:** Hava durumuna göre (Güneşli, Yağmurlu, Karlı, Bulutlu) sayfanın renk teması ve arkaplan geçişleri otomatik değişir.
*   **Glassmorphism Tasarım:** Dribbble trendlerine uygun, buzlu cam efektli modern arayüz.
*   **Mobil Uyumlu (Responsive):** Hem masaüstü hem de mobil cihazlarda kusursuz görünen "Mobile-First" tasarım.
*   **Detaylı Veriler:**
    *   Anlık Sıcaklık
    *   Hissedilen Sıcaklık
    *   Nem Oranı
    *   Rüzgar Hızı
    *   Hava Durumu Açıklaması (Örn: Parçalı Bulutlu, Sağanak Yağışlı)
*   **Akıllı Hata Yönetimi:** Şehir bulunamadığında veya yanlış girildiğinde kullanıcı dostu uyarılar verir.

## 🛠️ Kullanılan Teknolojiler

*   **HTML5:** Semantik yapı.
*   **CSS3:** Flexbox, CSS Variables, Backdrop-filter, Keyframe Animasyonları.
*   **JavaScript (ES6+):** Async/Await ile API istekleri, DOM manipülasyonu.
*   **FontAwesome:** Hava durumu ikonları için.
*   **Google Fonts:** Poppins yazı tipi.
*   **API:** [Open-Meteo](https://open-meteo.com/) (Hava Durumu ve Geocoding verileri için).

## 🚀 Kurulum ve Çalıştırma

Bu projeyi çalıştırmak için herhangi bir sunucu kurulumuna veya `npm install` gibi komutlara ihtiyacınız yoktur.

1.  Klasörü indirin.
2.  `index.html` dosyasına çift tıklayın.
3.  Tarayıcınızda açılan ekranda şehir ismini girip arama butonuna basın.

## 📂 Dosya Yapısı

*   `index.html`: Uygulamanın iskeleti ve temel yapısı.
*   `style.css`: Tüm görsel stiller, renkler, cam efektleri ve animasyonlar.
*   `script.js`: API bağlantıları, veri çekme işlemleri ve arayüz güncelleme mantığı.

## 🌐 API Hakkında
Bu proje veri kaynağı olarak **Open-Meteo** kullanmaktadır. Bu servis:
- Ücretsizdir.
- API Anahtarı (Key) gerektirmez.
- Ticari olmayan kullanım için uygundur.

---
*Bu proje eğitim ve portfolyo amaçlı geliştirilmiştir.*
