// ============================================
// Weather Module
// ============================================

class WeatherService {
    constructor() {
        this.apiKey = 'demo';
        this.baseURL = 'https://api.openweathermap.org/data/2.5';
        this.useMockData = true;
    }

    async getWeatherByCity(city) {
        if (this.useMockData) {
            return this.getMockWeather(city);
        }
        try {
            const response = await fetch(
                `${this.baseURL}/weather?q=${city}&appid=${this.apiKey}&units=metric`
            );
            if (!response.ok) throw new Error('City not found');
            return await response.json();
        } catch (error) {
            console.error('Weather API error:', error);
            return this.getMockWeather(city);
        }
    }

    async getWeatherByCoords(lat, lon) {
        if (this.useMockData) {
            return this.getMockWeather('Your Location');
        }
        try {
            const response = await fetch(
                `${this.baseURL}/weather?lat=${lat}&lon=${lon}&appid=${this.apiKey}&units=metric`
            );
            if (!response.ok) throw new Error('Location not found');
            return await response.json();
        } catch (error) {
            console.error('Weather API error:', error);
            return this.getMockWeather('Your Location');
        }
    }

    async getForecast(city) {
        if (this.useMockData) {
            return this.getMockForecast(city);
        }
        try {
            const response = await fetch(
                `${this.baseURL}/forecast?q=${city}&appid=${this.apiKey}&units=metric`
            );
            if (!response.ok) throw new Error('Forecast not found');
            return await response.json();
        } catch (error) {
            console.error('Forecast API error:', error);
            return this.getMockForecast(city);
        }
    }

    getMockWeather(city) {
        const conditions = [
            { main: 'Clear', description: 'clear sky', icon: '01d' },
            { main: 'Clouds', description: 'few clouds', icon: '02d' },
            { main: 'Clouds', description: 'scattered clouds', icon: '03d' },
            { main: 'Rain', description: 'light rain', icon: '10d' },
            { main: 'Thunderstorm', description: 'thunderstorm', icon: '11d' },
            { main: 'Drizzle', description: 'light drizzle', icon: '09d' }
        ];

        const condition = conditions[Math.floor(Math.random() * conditions.length)];
        const temp = Math.floor(Math.random() * 20) + 15;
        const humidity = Math.floor(Math.random() * 40) + 40;
        const wind = (Math.random() * 10 + 1).toFixed(1);

        return {
            name: city,
            main: {
                temp: temp,
                humidity: humidity,
                pressure: Math.floor(Math.random() * 30) + 990,
                feels_like: temp + Math.floor(Math.random() * 5) - 2
            },
            weather: [condition],
            wind: {
                speed: parseFloat(wind),
                deg: Math.floor(Math.random() * 360)
            },
            visibility: Math.floor(Math.random() * 5000) + 5000,
            clouds: {
                all: Math.floor(Math.random() * 100)
            },
            sys: {
                country: 'IN',
                sunrise: Date.now() - 43200000,
                sunset: Date.now() + 43200000
            },
            dt: Date.now() / 1000
        };
    }

    getMockForecast(city) {
        const forecasts = [];
        const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        const conditions = [
            { main: 'Clear', description: 'clear sky', icon: '01d' },
            { main: 'Clouds', description: 'few clouds', icon: '02d' },
            { main: 'Rain', description: 'light rain', icon: '10d' },
            { main: 'Clouds', description: 'scattered clouds', icon: '03d' }
        ];

        for (let i = 1; i <= 5; i++) {
            const date = new Date();
            date.setDate(date.getDate() + i);
            const condition = conditions[Math.floor(Math.random() * conditions.length)];
            
            forecasts.push({
                dt: date.getTime() / 1000,
                day: days[date.getDay()],
                main: {
                    temp: {
                        min: Math.floor(Math.random() * 5) + 18,
                        max: Math.floor(Math.random() * 10) + 25
                    }
                },
                weather: [condition]
            });
        }

        return {
            city: { name: city },
            list: forecasts
        };
    }

    getFarmingAdvice(weather) {
        const temp = weather.main.temp;
        const humidity = weather.main.humidity;
        const windSpeed = weather.wind.speed;
        const weatherMain = weather.weather[0].main.toLowerCase();
        const advice = [];

        if (temp > 35) {
            advice.push({
                type: 'warning',
                icon: 'fas fa-temperature-high',
                titleKey: 'irrigateToday',
                descKey: 'irrigateDesc'
            });
        }

        if (windSpeed < 5 && !weatherMain.includes('rain')) {
            advice.push({
                type: 'info',
                icon: 'fas fa-spray-can',
                titleKey: 'sprayPesticide',
                descKey: 'sprayDesc'
            });
        }

        if (weatherMain.includes('rain')) {
            advice.push({
                type: 'warning',
                icon: 'fas fa-cloud-rain',
                titleKey: 'avoidFieldwork',
                descKey: 'avoidDesc'
            });
        }

        if (temp > 20 && temp < 35 && humidity > 40 && humidity < 80) {
            advice.push({
                type: 'success',
                icon: 'fas fa-seedling',
                titleKey: 'goodGrowing',
                descKey: 'goodDesc'
            });
        }

        if (temp < 15 && humidity > 70) {
            advice.push({
                type: 'warning',
                icon: 'fas fa-snowflake',
                titleKey: 'protectFrost',
                descKey: 'protectDesc'
            });
        }

        if (temp > 25 && temp < 32 && humidity < 60) {
            advice.push({
                type: 'info',
                icon: 'fas fa-tractor',
                titleKey: 'harvestTime',
                descKey: 'harvestDesc'
            });
        }

        if (advice.length === 0) {
            advice.push({
                type: 'success',
                icon: 'fas fa-leaf',
                titleKey: 'goodGrowing',
                descKey: 'goodDesc'
            });
        }

        return advice;
    }

    getWeatherIconUrl(iconCode) {
        return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    }
}

window.weatherService = new WeatherService();
