/*
 * JAVASCRIPT MANTIĞI
 */

// Open-Meteo API (Ücretsiz ve Anahtarsız)
const geoUrl = 'https://geocoding-api.open-meteo.com/v1/search?count=1&language=tr&format=json&name=';
const weatherUrl = 'https://api.open-meteo.com/v1/forecast?current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&wind_speed_unit=kmh&timezone=auto';

const searchBtn = document.getElementById('searchBtn');
const cityInput = document.getElementById('cityInput');
const weatherIcon = document.getElementById('weatherIcon');

// Element Seçimleri
const weatherBox = document.getElementById('weatherBox');
const startMsg = document.getElementById('startMsg');
const errorMsg = document.getElementById('errorMsg');
const body = document.querySelector('body');

// Hava durumunu getiren asıl fonksiyon
async function checkWeather(city) {
    if (!city) return;

    try {
        // 1. Adım: Şehir isminden koordinatları bul (Geocoding)
        const geoResponse = await fetch(geoUrl + city);
        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            showError("Şehir bulunamadı! Lütfen ismimi doğru yazdığınızdan emin olun.");
            return;
        }

        const { latitude, longitude, name, country } = geoData.results[0];

        // 2. Adım: Koordinatlarla hava durumu verisini çek
        const weatherResponse = await fetch(`${weatherUrl}&latitude=${latitude}&longitude=${longitude}`);
        const weatherData = await weatherResponse.json();

        // Veriyi düzenle ve arayüzü güncelle
        updateUI(name, country, weatherData.current);

    } catch (err) {
        console.error("Hata:", err);
        showError("Bağlantı hatası! Lütfen internetinizi kontrol edin.");
    }
}

// Arayüzü Güncelleme Fonksiyonu
function updateUI(cityName, country, current) {
    // WMO Kodunu Çözümle (Hava durumu kodu)
    const weatherInfo = getWeatherDescription(current.weather_code);

    // Verileri DOM elementlerine yerleştir
    document.getElementById('city').innerHTML = `${cityName}, ${country || ''}`;
    document.getElementById('temp').innerHTML = Math.round(current.temperature_2m) + "°c";
    document.getElementById('humidity').innerHTML = current.relative_humidity_2m + "%";
    document.getElementById('wind').innerHTML = Math.round(current.wind_speed_10m) + " km/s";
    document.getElementById('feelsLike').innerHTML = Math.round(current.apparent_temperature) + "°c";
    document.getElementById('description').innerHTML = weatherInfo.description;

    // Arkaplan ve İkon Değişimi
    updateTheme(weatherInfo.type);

    // Görünüm Ayarları
    errorMsg.style.display = "none";
    startMsg.style.display = "none";
    weatherBox.style.display = "block";

    // Fade-in animasyonunu tetiklemek için ufak bir hack
    weatherBox.style.animation = 'none';
    weatherBox.offsetHeight; /* trigger reflow */
    weatherBox.style.animation = 'fadeIn 1s ease-out';
}

// WMO Hava Durumu Kodlarını Anlamlı Veriye Çevirme
function getWeatherDescription(code) {
    // Kod listesi: https://open-meteo.com/en/docs
    const codes = {
        0: { description: 'Açık', type: 'clear' },
        1: { description: 'Çoğunlukla Açık', type: 'clear' },
        2: { description: 'Parçalı Bulutlu', type: 'clouds' },
        3: { description: 'Kapalı', type: 'clouds' },
        45: { description: 'Sisli', type: 'mist' },
        48: { description: 'Kırağı', type: 'mist' },
        51: { description: 'Hafif Çiseleme', type: 'rain' },
        53: { description: 'Çiseleme', type: 'rain' },
        55: { description: 'Yoğun Çiseleme', type: 'rain' },
        61: { description: 'Hafif Yağmur', type: 'rain' },
        63: { description: 'Yağmur', type: 'rain' },
        65: { description: 'Şiddetli Yağmur', type: 'rain' },
        71: { description: 'Hafif Kar', type: 'snow' },
        73: { description: 'Kar Yağışlı', type: 'snow' },
        75: { description: 'Yoğun Kar', type: 'snow' },
        77: { description: 'Kar Taneleri', type: 'snow' },
        80: { description: 'Sağanak Yağış', type: 'rain' },
        81: { description: 'Şiddetli Sağanak', type: 'rain' },
        82: { description: 'Çok Şiddetli Sağanak', type: 'rain' },
        95: { description: 'Fırtına', type: 'rain' },
        96: { description: 'Dolu ve Fırtına', type: 'snow' },
        99: { description: 'Şiddetli Dolu Fırtınası', type: 'snow' }
    };

    return codes[code] || { description: 'Bilinmiyor', type: 'clear' };
}

// Tema ve İkon Güncelleyici
function updateTheme(type) {
    let iconElement = weatherIcon.querySelector('i');

    // Tüm classları temizle
    body.className = "";
    iconElement.className = "fa-solid";

    if (type === 'clear') {
        body.classList.add('sunny');
        iconElement.classList.add('fa-sun');
    } else if (type === 'clouds') {
        body.classList.add('cloudy');
        iconElement.classList.add('fa-cloud');
    } else if (type === 'rain') {
        body.classList.add('rainy');
        iconElement.classList.add('fa-cloud-showers-heavy');
    } else if (type === 'snow') {
        body.classList.add('snowy');
        iconElement.classList.add('fa-snowflake');
    } else if (type === 'mist') {
        body.classList.add('cloudy');
        iconElement.classList.add('fa-smog');
    } else {
        // Varsayılan
        iconElement.classList.add('fa-cloud-sun');
    }
}

function showError(message) {
    errorMsg.querySelector('p').innerText = message || "Bir hata oluştu.";
    errorMsg.style.display = "block";
    weatherBox.style.display = "none";
    startMsg.style.display = "none";
}

// Tıklama Olayı
searchBtn.addEventListener('click', () => {
    checkWeather(cityInput.value);
});

// Enter Tuşu Desteği
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        checkWeather(cityInput.value);
    }
});
