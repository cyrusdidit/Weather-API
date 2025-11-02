let weatherData = null;
let isCelsius = true;
let currentCity = 'riga,latvia';

const weatherIcons = {
    '01d': '☀️', '01n': '🌙',
    '02d': '⛅', '02n': '☁️',
    '03d': '☁️', '03n': '☁️',
    '04d': '☁️', '04n': '☁️',
    '09d': '🌧️', '09n': '🌧️',
    '10d': '🌦️', '10n': '🌧️',
    '11d': '⛈️', '11n': '⛈️',
    '13d': '❄️', '13n': '❄️',
    '50d': '🌫️', '50n': '🌫️'
};

const weatherIconsByCondition = {
    'Clear': '☀️',
    'Clouds': '☁️',
    'Rain': '🌧️',
    'Drizzle': '🌦️',
    'Thunderstorm': '⛈️',
    'Snow': '❄️',
    'Mist': '🌫️',
    'Fog': '🌫️'
};

function celsiusToFahrenheit(celsius) {
    return (celsius * 9/5) + 32;
}

function kmToMiles(km) {
    return km * 0.621371;
}

function formatTemp(temp) {
    if (isCelsius) {
        return Math.round(temp) + '°C';
    } else {
        return Math.round(celsiusToFahrenheit(temp)) + '°F';
    }
}

function formatSpeed(speed) {
    if (isCelsius) {
        return Math.round(speed) + ' km/h';
    } else {
        return Math.round(kmToMiles(speed)) + ' mph';
    }
}

function formatDistance(km) {
    if (isCelsius) {
        return km + ' km';
    } else {
        return Math.round(kmToMiles(km)) + ' mi';
    }
}

function getWeatherIcon(iconCode, mainCondition) {
    if (iconCode && weatherIcons[iconCode]) {
        return weatherIcons[iconCode];
    }
    if (mainCondition && weatherIconsByCondition[mainCondition]) {
        return weatherIconsByCondition[mainCondition];
    }
    return '🌤️';
}

function formatTime(timestamp) {
    const date = new Date(timestamp * 1000);
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
}

function formatHour(timestamp) {
    const date = new Date(timestamp * 1000);
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
}

function getDayName(timestamp) {
    const date = new Date(timestamp * 1000);
    return date.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
}

function getWindDirection(deg) {
    const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    const index = Math.round(deg / 45) % 8;
    return directions[index];
}

async function fetchWeather(cityId) {
    try {
        const response = await fetch(`api.php?city=${cityId}`);
        if (!response.ok) {
            throw new Error('Failed to fetch weather data');
        }
        weatherData = await response.json();
        updateDisplay();
    } catch (error) {
        console.error('Error fetching weather:', error);
        alert('Failed to load weather data. Please try again.');
    }
}

function updateDisplay() {
    if (!weatherData || !weatherData.list || weatherData.list.length === 0) {
        return;
    }

    const current = weatherData.list[0];
    const currentTime = new Date();

    document.getElementById('currentTemp').textContent = Math.round(isCelsius ? current.temp.day : celsiusToFahrenheit(current.temp.day));
    document.querySelector('.temp-unit').textContent = isCelsius ? '°C' : '°F';
    
    const weatherMain = current.weather[0].main;
    const weatherIcon = current.weather[0].icon;
    document.getElementById('currentIcon').textContent = getWeatherIcon(weatherIcon, weatherMain);
    document.getElementById('weatherDescription').textContent = current.weather[0].description.charAt(0).toUpperCase() + current.weather[0].description.slice(1);
    document.getElementById('feelsLike').textContent = 'Feels Like ' + formatTemp(current.feels_like.day);
    
    document.getElementById('localTime').textContent = 'Local time: ' + currentTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
    document.getElementById('windDirection').textContent = 'Current wind direction: ' + getWindDirection(current.deg);
    
    document.getElementById('airQuality').textContent = 'N/A';
    document.getElementById('windSpeed').textContent = formatSpeed(current.speed);
    document.getElementById('humidity').textContent = current.humidity + '%';
    document.getElementById('visibility').textContent = 'N/A';
    document.getElementById('pressure').textContent = (current.pressure / 33.864).toFixed(2) + ' in';
    document.getElementById('pressureAlt').textContent = current.pressure + ' hPa';
    
    document.getElementById('sunrise').textContent = formatTime(current.sunrise);
    document.getElementById('sunset').textContent = formatTime(current.sunset);
    document.getElementById('sunsetTime').textContent = formatTime(current.sunset);
    
    document.getElementById('moonrise').textContent = 'N/A';
    document.getElementById('moonset').textContent = 'N/A';
    document.getElementById('moonsetTime').textContent = 'N/A';
    
    updateHourlyForecast();
    updateTomorrowForecast();
    update10DayForecast();
}

function updateHourlyForecast() {
    const container = document.getElementById('hourlyForecast');
    container.innerHTML = '';
    
    if (!weatherData || !weatherData.list || weatherData.list.length === 0) {
        return;
    }
    
    const today = weatherData.list[0];
    const currentHour = new Date().getHours();
    const hours = [];
    
    const tempMorn = today.temp.morn;
    const tempDay = today.temp.day;
    const tempEve = today.temp.eve;
    const tempNight = today.temp.night;
    
    for (let i = 0; i < 9; i++) {
        const hour = (currentHour + i) % 24;
        const hourTimestamp = Math.floor(Date.now() / 1000) + (i * 3600);
        
        let temp;
        if (hour >= 6 && hour < 12) {
            const progress = (hour - 6) / 6;
            temp = tempMorn + (tempDay - tempMorn) * progress;
        } else if (hour >= 12 && hour < 18) {
            const progress = (hour - 12) / 6;
            temp = tempDay + (tempEve - tempDay) * progress;
        } else if (hour >= 18 && hour < 24) {
            const progress = (hour - 18) / 6;
            temp = tempEve + (tempNight - tempEve) * progress;
        } else {
            const progress = hour / 6;
            temp = tempNight + (tempMorn - tempNight) * progress;
        }
        
        hours.push({
            time: hourTimestamp,
            temp: temp,
            weather: today.weather[0],
            wind: today.speed,
            humidity: today.humidity,
            hour: hour
        });
    }
    
    hours.forEach(hour => {
        const item = document.createElement('div');
        item.className = 'hourly-item';
        
        const isNight = hour.hour < 6 || hour.hour >= 18;
        const icon = isNight ? '🌙' : getWeatherIcon(hour.weather.icon, hour.weather.main);
        
        item.innerHTML = `
            <div class="hour-time">
                <span class="hour-icon">${icon}</span>
                <span>${formatHour(hour.time)}</span>
            </div>
            <div class="hour-condition">${hour.weather.description}</div>
            <div class="hour-temp">${formatTemp(hour.temp)}</div>
            <div class="hour-details">Wind: ${formatSpeed(hour.wind)} Humidity: ${hour.humidity}%</div>
        `;
        
        container.appendChild(item);
    });
}

function updateTomorrowForecast() {
    const container = document.getElementById('tomorrowForecast');
    container.innerHTML = '';
    
    if (!weatherData || !weatherData.list || weatherData.list.length < 2) {
        return;
    }
    
    const tomorrow = weatherData.list[1];
    const hours = [];
    
    const tempMorn = tomorrow.temp.morn;
    const tempDay = tomorrow.temp.day;
    const tempEve = tomorrow.temp.eve;
    const tempNight = tomorrow.temp.night;
    
    const tomorrowStartTimestamp = tomorrow.dt;
    
    for (let i = 0; i < 24; i++) {
        const hour = i;
        const hourTimestamp = tomorrowStartTimestamp + (i * 3600);
        
        let temp;
        if (hour >= 6 && hour < 12) {
            const progress = (hour - 6) / 6;
            temp = tempMorn + (tempDay - tempMorn) * progress;
        } else if (hour >= 12 && hour < 18) {
            const progress = (hour - 12) / 6;
            temp = tempDay + (tempEve - tempDay) * progress;
        } else if (hour >= 18 && hour < 24) {
            const progress = (hour - 18) / 6;
            temp = tempEve + (tempNight - tempEve) * progress;
        } else {
            const progress = hour / 6;
            temp = tempNight + (tempMorn - tempNight) * progress;
        }
        
        hours.push({
            time: hourTimestamp,
            temp: temp,
            weather: tomorrow.weather[0],
            wind: tomorrow.speed,
            humidity: tomorrow.humidity,
            hour: hour
        });
    }
    
    hours.forEach(hour => {
        const item = document.createElement('div');
        item.className = 'hourly-item';
        
        const isNight = hour.hour < 6 || hour.hour >= 18;
        const icon = isNight ? '🌙' : getWeatherIcon(hour.weather.icon, hour.weather.main);
        
        item.innerHTML = `
            <div class="hour-time">
                <span class="hour-icon">${icon}</span>
                <span>${formatHour(hour.time)}</span>
            </div>
            <div class="hour-condition">${hour.weather.description}</div>
            <div class="hour-temp">${formatTemp(hour.temp)}</div>
            <div class="hour-details">Wind: ${formatSpeed(hour.wind)} Humidity: ${hour.humidity}%</div>
        `;
        
        container.appendChild(item);
    });
}

function update10DayForecast() {
    const container = document.getElementById('tenDayForecast');
    container.innerHTML = '';
    
    if (!weatherData || !weatherData.list) {
        return;
    }
    
    weatherData.list.slice(0, 10).forEach(day => {
        const item = document.createElement('div');
        item.className = 'daily-item';
        
        const icon = getWeatherIcon(day.weather[0].icon, day.weather[0].main);
        
        item.innerHTML = `
            <div class="day-name">${getDayName(day.dt)}</div>
            <div class="day-icon">${icon}</div>
            <div class="day-condition">${day.weather[0].description}</div>
            <div class="day-temp">
                ${formatTemp(day.temp.day)}
                <div class="temp-range">${formatTemp(day.temp.min)} / ${formatTemp(day.temp.max)}</div>
            </div>
        `;
        
        container.appendChild(item);
    });
}

document.getElementById('themeToggle').addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    document.body.classList.toggle('light-mode');
});

document.getElementById('unitToggle').addEventListener('click', () => {
    isCelsius = !isCelsius;
    const btn = document.getElementById('unitToggle');
    btn.textContent = isCelsius ? 'Celsius and Kilometers' : 'Fahrenheit and Miles';
    updateDisplay();
});

document.getElementById('citySelect').addEventListener('change', (e) => {
    currentCity = e.target.value;
    fetchWeather(currentCity);
});

document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const tabName = btn.dataset.tab;
        
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });
        document.getElementById(tabName).classList.add('active');
    });
});

fetchWeather(currentCity);
