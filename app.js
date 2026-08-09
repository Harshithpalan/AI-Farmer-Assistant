// ============================================
// Main Application Script
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initDiseaseDetection();
    initWeather();
    initFertilizer();
    initMobileMenu();
});

// ============================================
// Navigation
// ============================================
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
            
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            const nav = document.querySelector('.nav');
            if (nav.classList.contains('active')) {
                nav.classList.remove('active');
            }
        });
    });

    window.addEventListener('scroll', () => {
        const sections = document.querySelectorAll('section');
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

function initMobileMenu() {
    const menuBtn = document.getElementById('mobileMenuBtn');
    const nav = document.querySelector('.nav');
    
    if (menuBtn && nav) {
        menuBtn.addEventListener('click', () => {
            nav.classList.toggle('active');
        });
    }
}

// ============================================
// Disease Detection
// ============================================
function initDiseaseDetection() {
    const uploadArea = document.getElementById('uploadArea');
    const fileInput = document.getElementById('fileInput');
    const uploadBtn = document.getElementById('uploadBtn');
    const analyzeBtn = document.getElementById('analyzeBtn');
    const clearBtn = document.getElementById('clearBtn');
    const previewArea = document.getElementById('previewArea');
    const previewImage = document.getElementById('previewImage');

    if (!uploadArea || !fileInput) return;

    uploadBtn.addEventListener('click', () => {
        fileInput.click();
    });

    uploadArea.addEventListener('click', (e) => {
        if (e.target === uploadArea || e.target.closest('.upload-content')) {
            fileInput.click();
        }
    });

    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.classList.add('drag-over');
    });

    uploadArea.addEventListener('dragleave', () => {
        uploadArea.classList.remove('drag-over');
    });

    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.classList.remove('drag-over');
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            handleFile(files[0]);
        }
    });

    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            handleFile(e.target.files[0]);
        }
    });

    function handleFile(file) {
        if (!file.type.match('image.*')) {
            alert('Please select an image file');
            return;
        }

        if (file.size > 10 * 1024 * 1024) {
            alert('File size should be less than 10MB');
            return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
            previewImage.src = e.target.result;
            uploadArea.style.display = 'none';
            previewArea.style.display = 'block';
        };
        reader.readAsDataURL(file);
    }

    if (analyzeBtn) {
        analyzeBtn.addEventListener('click', analyzeDisease);
    }

    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            uploadArea.style.display = 'block';
            previewArea.style.display = 'none';
            document.getElementById('resultArea').style.display = 'none';
            fileInput.value = '';
        });
    }
}

async function analyzeDisease() {
    const loading = document.getElementById('loadingOverlay');
    const loadingText = document.getElementById('loadingText');
    
    if (loading) {
        loading.style.display = 'flex';
        if (loadingText) {
            loadingText.textContent = window.languageManager.t('analyzing');
        }
    }

    try {
        const fileInput = document.getElementById('fileInput');
        const file = fileInput.files[0];
        
        if (!file) {
            alert('Please upload an image first');
            if (loading) loading.style.display = 'none';
            return;
        }

        const result = await window.diseaseDetector.analyzeImage(file);
        
        if (result.success) {
            displayDiseaseResult(result.disease, result.confidence);
        }
    } catch (error) {
        console.error('Analysis error:', error);
        alert('Error analyzing image. Please try again.');
    } finally {
        if (loading) loading.style.display = 'none';
    }
}

function displayDiseaseResult(disease, confidence) {
    const resultArea = document.getElementById('resultArea');
    if (!resultArea) return;

    const lang = window.languageManager.currentLang;
    
    document.getElementById('diseaseName').textContent = 
        lang === 'hi' ? disease.nameHi : disease.name;
    
    const severityFill = document.getElementById('severityFill');
    severityFill.className = 'severity-fill ' + disease.severity;
    
    const severityText = document.getElementById('severityText');
    severityText.textContent = disease.severity.charAt(0).toUpperCase() + disease.severity.slice(1);
    
    document.getElementById('diseaseDescription').textContent = 
        lang === 'hi' ? disease.descriptionHi : disease.description;
    
    const symptomsList = document.getElementById('symptomsList');
    symptomsList.innerHTML = '';
    const symptoms = lang === 'hi' ? disease.symptomsHi : disease.symptoms;
    symptoms.forEach(symptom => {
        const li = document.createElement('li');
        li.textContent = symptom;
        symptomsList.appendChild(li);
    });
    
    const treatmentList = document.getElementById('treatmentList');
    treatmentList.innerHTML = '';
    const treatments = lang === 'hi' ? disease.treatmentHi : disease.treatment;
    treatments.forEach(treatment => {
        const li = document.createElement('li');
        li.textContent = treatment;
        treatmentList.appendChild(li);
    });
    
    const preventionList = document.getElementById('preventionList');
    preventionList.innerHTML = '';
    const preventions = lang === 'hi' ? disease.preventionHi : disease.prevention;
    preventions.forEach(prevention => {
        const li = document.createElement('li');
        li.textContent = prevention;
        preventionList.appendChild(li);
    });

    resultArea.style.display = 'block';
    resultArea.scrollIntoView({ behavior: 'smooth' });
}

// ============================================
// Weather
// ============================================
function initWeather() {
    const searchBtn = document.getElementById('searchWeatherBtn');
    const cityInput = document.getElementById('cityInput');
    const getLocationBtn = document.getElementById('getLocationBtn');

    if (searchBtn && cityInput) {
        searchBtn.addEventListener('click', () => {
            const city = cityInput.value.trim();
            if (city) {
                fetchWeather(city);
            }
        });

        cityInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const city = cityInput.value.trim();
                if (city) {
                    fetchWeather(city);
                }
            }
        });
    }

    if (getLocationBtn) {
        getLocationBtn.addEventListener('click', () => {
            if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(
                    async (position) => {
                        const { latitude, longitude } = position.coords;
                        await fetchWeatherByCoords(latitude, longitude);
                    },
                    (error) => {
                        console.error('Geolocation error:', error);
                        alert('Unable to get your location. Please enter a city name.');
                    }
                );
            } else {
                alert('Geolocation is not supported by your browser');
            }
        });
    }
}

async function fetchWeather(city) {
    const loading = document.getElementById('loadingOverlay');
    if (loading) loading.style.display = 'flex';

    try {
        const weather = await window.weatherService.getWeatherByCity(city);
        const forecast = await window.weatherService.getForecast(city);
        
        displayWeather(weather);
        displayForecast(forecast);
        displayFarmingAdvice(weather);
    } catch (error) {
        console.error('Weather fetch error:', error);
        alert('Error fetching weather data. Please try again.');
    } finally {
        if (loading) loading.style.display = 'none';
    }
}

async function fetchWeatherByCoords(lat, lon) {
    const loading = document.getElementById('loadingOverlay');
    if (loading) loading.style.display = 'flex';

    try {
        const weather = await window.weatherService.getWeatherByCoords(lat, lon);
        displayWeather(weather);
        displayFarmingAdvice(weather);
    } catch (error) {
        console.error('Weather fetch error:', error);
        alert('Error fetching weather data. Please try again.');
    } finally {
        if (loading) loading.style.display = 'none';
    }
}

function displayWeather(weather) {
    const weatherDisplay = document.getElementById('weatherDisplay');
    if (!weatherDisplay) return;

    const iconUrl = window.weatherService.getWeatherIconUrl(weather.weather[0].icon);
    
    document.getElementById('weatherIcon').src = iconUrl;
    document.getElementById('temperature').textContent = Math.round(weather.main.temp);
    document.getElementById('weatherDesc').textContent = weather.weather[0].description;
    document.getElementById('humidity').textContent = weather.main.humidity + '%';
    document.getElementById('wind').textContent = weather.wind.speed + ' m/s';
    document.getElementById('pressure').textContent = weather.main.pressure + ' hPa';
    document.getElementById('visibility').textContent = (weather.visibility / 1000).toFixed(1) + ' km';

    weatherDisplay.style.display = 'block';
}

function displayFarmingAdvice(weather) {
    const adviceCards = document.getElementById('adviceCards');
    if (!adviceCards) return;

    const advice = window.weatherService.getFarmingAdvice(weather);
    const lang = window.languageManager.currentLang;

    adviceCards.innerHTML = '';
    
    advice.forEach(item => {
        const card = document.createElement('div');
        card.className = 'advice-card';
        card.innerHTML = `
            <i class="${item.icon}"></i>
            <h4>${window.languageManager.t(item.titleKey)}</h4>
            <p>${window.languageManager.t(item.descKey)}</p>
        `;
        adviceCards.appendChild(card);
    });
}

function displayForecast(forecast) {
    const forecastSection = document.getElementById('forecast');
    const forecastCards = document.getElementById('forecastCards');
    
    if (!forecastSection || !forecastCards) return;

    forecastCards.innerHTML = '';
    
    forecast.list.forEach(day => {
        const card = document.createElement('div');
        card.className = 'forecast-card';
        
        const iconUrl = window.weatherService.getWeatherIconUrl(day.weather[0].icon);
        
        card.innerHTML = `
            <div class="day">${day.day}</div>
            <img src="${iconUrl}" alt="${day.weather[0].description}">
            <div class="temp">${Math.round(day.main.temp.max)}°</div>
            <div class="desc">${day.weather[0].description}</div>
        `;
        
        forecastCards.appendChild(card);
    });

    forecastSection.style.display = 'block';
}

// ============================================
// Fertilizer Calculator
// ============================================
function initFertilizer() {
    const calculateBtn = document.getElementById('calculateBtn');
    
    if (calculateBtn) {
        calculateBtn.addEventListener('click', calculateFertilizer);
    }
}

function calculateFertilizer() {
    const cropSelect = document.getElementById('cropSelect');
    const soilSelect = document.getElementById('soilSelect');
    const areaInput = document.getElementById('areaInput');

    if (!cropSelect || !soilSelect || !areaInput) return;

    const crop = cropSelect.value;
    const soil = soilSelect.value;
    const area = parseFloat(areaInput.value);

    if (!crop || !soil || !area || area <= 0) {
        alert('Please fill all fields correctly');
        return;
    }

    const result = window.fertilizerCalculator.calculate(crop, soil, area);
    
    if (result.success) {
        displayFertilizerResult(result);
    } else {
        alert('Error calculating fertilizer. Please try again.');
    }
}

function displayFertilizerResult(result) {
    const fertilizerResult = document.getElementById('fertilizerResult');
    if (!fertilizerResult) return;

    document.getElementById('nitrogenAmount').textContent = result.nutrients.nitrogen;
    document.getElementById('phosphorusAmount').textContent = result.nutrients.phosphorus;
    document.getElementById('potassiumAmount').textContent = result.nutrients.potassium;

    const productList = document.getElementById('productList');
    productList.innerHTML = '';
    
    result.products.forEach(product => {
        const item = document.createElement('div');
        item.className = 'product-item';
        item.innerHTML = `
            <span class="product-name">${product.name}</span>
            <span class="product-amount">${product.amount}</span>
        `;
        productList.appendChild(item);
    });

    const guideList = document.getElementById('applicationGuide');
    guideList.innerHTML = '';
    
    result.guide.forEach(guide => {
        const li = document.createElement('li');
        li.textContent = guide;
        guideList.appendChild(li);
    });

    fertilizerResult.style.display = 'block';
    fertilizerResult.scrollIntoView({ behavior: 'smooth' });
}
