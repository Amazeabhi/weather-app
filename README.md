# Weather App

A beautiful, animated weather application with 7-day forecast, weather animations, and dark/light theme toggle.
[![Launch App](https://img.shields.io/badge/🚀%20Launch%20App-Live%20Demo-blue?style=for-the-badge&logo=github)](https://amazeabhi.github.io/weather-app/)

## 🌟 Live Demo

**[👉 Try the Weather App Now](https://amazeabhi.github.io/weather-app/)**

## Features

- 🌤️ **Current Weather Display**: Shows current temperature, weather conditions, and detailed weather information
- 📅 **7-Day Forecast**: Displays weather forecast for the next 7 days
- 🎨 **Weather Animations**: Animated weather effects including rain, sun, wind, clouds, and snow
- 🌙 **Dark/Light Theme**: Toggle between dark and light themes with smooth transitions
- 🔍 **Location Search**: Search for weather in any city worldwide
- 📱 **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- 🎯 **Geolocation**: Automatically detects your current location

## Setup Instructions

### 1. Get OpenWeatherMap API Key

1. Go to [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for a free account
3. Navigate to the API keys section
4. Copy your API key

### 2. Configure the App

1. Open `script.js`
2. Find the line: `this.apiKey = 'YOUR_API_KEY_HERE';`
3. Replace `'YOUR_API_KEY_HERE'` with your actual API key
4. Save the file

### 3. Run the App

Simply open `index.html` in your web browser. The app will work immediately with demo data if no API key is configured.

## Usage

- **Search**: Type a city name in the search box and press Enter or click the search button
- **Theme Toggle**: Click the moon/sun icon in the header to switch between dark and light themes
- **Current Location**: The app automatically detects your location on first load
- **Forecast**: Scroll down to see the 7-day weather forecast

## Weather Animations

The app includes beautiful CSS animations that respond to weather conditions:

- ☀️ **Sunny**: Rotating sun animation
- 🌧️ **Rainy**: Falling rain effect
- 💨 **Windy**: Swaying motion
- ☁️ **Cloudy**: Floating cloud animation
- ❄️ **Snowy**: Falling snowflakes

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Technologies Used

- HTML5
- CSS3 (with CSS Grid and Flexbox)
- Vanilla JavaScript (ES6+)
- Font Awesome icons
- OpenWeatherMap API

## Demo Mode

If no API key is configured, the app runs in demo mode with sample weather data for London and search functionality with sample data for any searched location.

## Customization

You can easily customize the app by modifying:

- **Colors**: Update CSS variables in `styles.css`
- **Animations**: Modify animation keyframes in the CSS
- **Layout**: Adjust the grid and flexbox layouts
- **Icons**: Change Font Awesome icons in the JavaScript

## License

This project is open source and available under the MIT License.

