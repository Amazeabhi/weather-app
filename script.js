// Weather App JavaScript
class WeatherApp {
    constructor() {
        this.apiKey = 'a610fd9b8a3a9a1c036bdaf9dfe9e457'; // Replace with your OpenWeatherMap API key
        this.currentLocation = null;
        this.currentTheme = localStorage.getItem('theme') || 'light';
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.applyTheme();
        this.getCurrentLocation();
        this.updateCurrentDate();
    }

    setupEventListeners() {
        // Theme toggle
        const themeToggle = document.getElementById('themeToggle');
        themeToggle.addEventListener('click', () => this.toggleTheme());

        // Search functionality
        const searchBtn = document.getElementById('searchBtn');
        const locationInput = document.getElementById('locationInput');
        
        searchBtn.addEventListener('click', () => this.searchLocation());
        locationInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.searchLocation();
            }
        });

        // Retry button
        const retryBtn = document.getElementById('retryBtn');
        retryBtn.addEventListener('click', () => this.getCurrentLocation());
    }

    toggleTheme() {
        this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        this.applyTheme();
        localStorage.setItem('theme', this.currentTheme);
    }

    applyTheme() {
        document.documentElement.setAttribute('data-theme', this.currentTheme);
        const themeIcon = document.querySelector('#themeToggle i');
        themeIcon.className = this.currentTheme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
    }

    updateCurrentDate() {
        const now = new Date();
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        };
        document.getElementById('currentDate').textContent = now.toLocaleDateString('en-US', options);
    }

    async getCurrentLocation() {
        this.showLoading();
        
        try {
            if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(
                    (position) => {
                        const { latitude, longitude } = position.coords;
                        this.fetchWeatherData(latitude, longitude);
                    },
                    (error) => {
                        console.error('Geolocation error:', error);
                        // Fallback to default location (London)
                        this.fetchWeatherData(51.5074, -0.1278);
                    }
                );
            } else {
                // Fallback to default location
                this.fetchWeatherData(51.5074, -0.1278);
            }
        } catch (error) {
            console.error('Error getting location:', error);
            this.showError();
        }
    }

    async searchLocation() {
        const locationInput = document.getElementById('locationInput');
        const location = locationInput.value.trim();
        
        if (!location) return;

        this.showLoading();
        
        try {
            // First get coordinates for the location
            const geoResponse = await fetch(
                `https://api.openweathermap.org/geo/1.0/direct?q=${location}&limit=1&appid=${this.apiKey}`
            );
            
            if (!geoResponse.ok) {
                throw new Error('Location not found');
            }
            
            const geoData = await geoResponse.json();
            
            if (geoData.length === 0) {
                throw new Error('Location not found');
            }
            
            const { lat, lon } = geoData[0];
            this.fetchWeatherData(lat, lon);
            locationInput.value = '';
            
        } catch (error) {
            console.error('Search error:', error);
            this.showError();
        }
    }

    async fetchWeatherData(lat, lon) {
        try {
            // Fetch current weather and forecast
            const [currentResponse, forecastResponse] = await Promise.all([
                fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${this.apiKey}&units=metric`),
                fetch(`https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${this.apiKey}&units=metric`)
            ]);

            if (!currentResponse.ok || !forecastResponse.ok) {
                throw new Error('Failed to fetch weather data');
            }

            const currentData = await currentResponse.json();
            const forecastData = await forecastResponse.json();

            this.displayCurrentWeather(currentData);
            this.displayForecast(forecastData);
            this.hideLoading();

        } catch (error) {
            console.error('Weather fetch error:', error);
            this.showError();
        }
    }

    displayCurrentWeather(data) {
        // Update location
        document.getElementById('currentLocation').textContent = `${data.name}, ${data.sys.country}`;
        
        // Update temperature
        document.getElementById('currentTemp').textContent = Math.round(data.main.temp);
        
        // Update weather description
        document.getElementById('weatherDesc').textContent = data.weather[0].description;
        document.getElementById('feelsLike').textContent = `Feels like ${Math.round(data.main.feels_like)}°C`;
        
        // Update weather details
        document.getElementById('visibility').textContent = `${(data.visibility / 1000).toFixed(1)} km`;
        document.getElementById('humidity').textContent = `${data.main.humidity}%`;
        document.getElementById('windSpeed').textContent = `${data.wind.speed} m/s`;
        document.getElementById('pressure').textContent = `${data.main.pressure} hPa`;
        
        // Update weather icon and animation
        this.updateWeatherIcon(data.weather[0], data.wind);
        
        // Update background based on weather
        this.updateWeatherBackground(data.weather[0]);
    }

    updateWeatherIcon(weather, wind) {
        const weatherIcon = document.getElementById('weatherIcon');
        const weatherAnimation = document.getElementById('weatherAnimation');
        
        // Remove existing animation classes
        weatherAnimation.className = 'weather-animation';
        
        // Set icon based on weather condition
        const iconMap = {
            '01d': 'fas fa-sun',           // clear sky day
            '01n': 'fas fa-moon',          // clear sky night
            '02d': 'fas fa-cloud-sun',     // few clouds day
            '02n': 'fas fa-cloud-moon',    // few clouds night
            '03d': 'fas fa-cloud',         // scattered clouds
            '03n': 'fas fa-cloud',
            '04d': 'fas fa-cloud',         // broken clouds
            '04n': 'fas fa-cloud',
            '09d': 'fas fa-cloud-rain',    // shower rain
            '09n': 'fas fa-cloud-rain',
            '10d': 'fas fa-cloud-sun-rain', // rain day
            '10n': 'fas fa-cloud-moon-rain', // rain night
            '11d': 'fas fa-bolt',          // thunderstorm
            '11n': 'fas fa-bolt',
            '13d': 'fas fa-snowflake',     // snow
            '13n': 'fas fa-snowflake',
            '50d': 'fas fa-smog',          // mist
            '50n': 'fas fa-smog'
        };
        
        weatherIcon.className = `weather-icon ${iconMap[weather.icon] || 'fas fa-cloud'}`;
        
        // Add appropriate animation based on weather condition
        const mainCondition = weather.main.toLowerCase();
        const description = weather.description.toLowerCase();
        
        if (mainCondition === 'rain' || description.includes('rain')) {
            weatherAnimation.classList.add('rain-animation');
        } else if (mainCondition === 'clear') {
            weatherAnimation.classList.add('sun-animation');
        } else if (description.includes('wind') || wind.speed > 5) {
            weatherAnimation.classList.add('wind-animation');
        } else if (mainCondition === 'snow') {
            weatherAnimation.classList.add('snow-animation');
        } else if (mainCondition === 'clouds') {
            weatherAnimation.classList.add('cloud-animation');
        }
    }

    updateWeatherBackground(weather) {
        const body = document.body;
        
        // Remove existing weather background classes
        body.classList.remove('clear-sky', 'rainy', 'cloudy', 'snowy', 'stormy', 'misty', 'default');
        
        // Add appropriate background class based on weather condition
        const mainCondition = weather.main.toLowerCase();
        const description = weather.description.toLowerCase();
        
        if (mainCondition === 'clear') {
            body.classList.add('clear-sky');
        } else if (mainCondition === 'rain' || description.includes('rain')) {
            body.classList.add('rainy');
        } else if (mainCondition === 'clouds') {
            body.classList.add('cloudy');
        } else if (mainCondition === 'snow') {
            body.classList.add('snowy');
        } else if (mainCondition === 'thunderstorm' || description.includes('thunder')) {
            body.classList.add('stormy');
        } else if (mainCondition === 'mist' || mainCondition === 'fog' || mainCondition === 'haze') {
            body.classList.add('misty');
        } else {
            body.classList.add('default');
        }
    }

    displayForecast(data) {
        const forecastContainer = document.getElementById('forecastContainer');
        forecastContainer.innerHTML = '';
        
        // Group forecast by day and get daily data
        const dailyForecast = this.groupForecastByDay(data.list);
        
        dailyForecast.forEach((day, index) => {
            if (index === 0) return; // Skip today (already shown in current weather)
            
            const forecastItem = document.createElement('div');
            forecastItem.className = 'forecast-item';
            
            const date = new Date(day.date);
            const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
            const monthDay = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
            
            // Get weather icon
            const iconMap = {
                '01d': 'fas fa-sun',
                '01n': 'fas fa-moon',
                '02d': 'fas fa-cloud-sun',
                '02n': 'fas fa-cloud-moon',
                '03d': 'fas fa-cloud',
                '03n': 'fas fa-cloud',
                '04d': 'fas fa-cloud',
                '04n': 'fas fa-cloud',
                '09d': 'fas fa-cloud-rain',
                '09n': 'fas fa-cloud-rain',
                '10d': 'fas fa-cloud-sun-rain',
                '10n': 'fas fa-cloud-moon-rain',
                '11d': 'fas fa-bolt',
                '11n': 'fas fa-bolt',
                '13d': 'fas fa-snowflake',
                '13n': 'fas fa-snowflake',
                '50d': 'fas fa-smog',
                '50n': 'fas fa-smog'
            };
            
            forecastItem.innerHTML = `
                <div class="forecast-day">${dayName}</div>
                <div class="forecast-date">${monthDay}</div>
                <div class="forecast-icon">
                    <i class="${iconMap[day.icon] || 'fas fa-cloud'}"></i>
                </div>
                <div class="forecast-temp">
                    <span>${Math.round(day.maxTemp)}°</span>
                    <span>${Math.round(day.minTemp)}°</span>
                </div>
                <div class="forecast-desc">${day.description}</div>
            `;
            
            forecastContainer.appendChild(forecastItem);
        });
    }

    groupForecastByDay(forecastList) {
        const dailyData = {};
        
        forecastList.forEach(item => {
            const date = new Date(item.dt * 1000).toDateString();
            
            if (!dailyData[date]) {
                dailyData[date] = {
                    date: date,
                    maxTemp: item.main.temp_max,
                    minTemp: item.main.temp_min,
                    description: item.weather[0].description,
                    icon: item.weather[0].icon
                };
            } else {
                dailyData[date].maxTemp = Math.max(dailyData[date].maxTemp, item.main.temp_max);
                dailyData[date].minTemp = Math.min(dailyData[date].minTemp, item.main.temp_min);
            }
        });
        
        return Object.values(dailyData).slice(0, 7); // Return 7 days
    }

    showLoading() {
        document.getElementById('loadingOverlay').classList.remove('hidden');
        document.getElementById('errorMessage').classList.remove('show');
    }

    hideLoading() {
        document.getElementById('loadingOverlay').classList.add('hidden');
    }

    showError() {
        document.getElementById('loadingOverlay').classList.add('hidden');
        document.getElementById('errorMessage').classList.add('show');
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new WeatherApp();
});
