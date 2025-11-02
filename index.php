<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Weather Forecast</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body class="dark-mode">
    <div class="container">
        <header>
            <div class="controls">
                <select id="citySelect" class="city-selector">
                    <option value="riga,latvia">Rīga</option>
                    <option value="daugavpils,latvia">Daugavpils</option>
                    <option value="liepaja,latvia">Liepāja</option>
                    <option value="jelgava,latvia">Jelgava</option>
                    <option value="jurmala,latvia">Jūrmala</option>
                    <option value="cesis,latvia">Cēsis</option>
                </select>
                
                <div class="toggle-group">
                    <button id="themeToggle" class="toggle-btn">
                        <span class="sun-icon">☀️</span>
                        <span class="moon-icon">🌙</span>
                    </button>
                    <button id="unitToggle" class="unit-toggle active">
                        Celsius and Kilometers
                    </button>
                </div>
            </div>
        </header>

        <div class="main-grid">
            <div class="left-panel">
                <div class="current-weather card">
                    <h2>Current weather</h2>
                    <div class="weather-main">
                        <div class="weather-icon" id="currentIcon">🌧️</div>
                        <div class="temp-display">
                            <span class="temp-large" id="currentTemp">--</span>
                            <span class="temp-unit">°C</span>
                        </div>
                        <div class="weather-desc">
                            <div id="weatherDescription">Loading...</div>
                            <div id="feelsLike">Feels Like --°C</div>
                        </div>
                    </div>
                    <div class="weather-info">
                        <div id="localTime">Local time: --</div>
                        <div id="windDirection">Current wind direction: --</div>
                    </div>
                </div>

                <div class="metrics-grid">
                    <div class="metric-card card">
                        <div class="metric-icon">🌫️</div>
                        <div class="metric-label">Air Quality</div>
                        <div class="metric-value" id="airQuality">--</div>
                    </div>
                    <div class="metric-card card">
                        <div class="metric-icon">💨</div>
                        <div class="metric-label">Wind</div>
                        <div class="metric-value" id="windSpeed">-- km/h</div>
                    </div>
                    <div class="metric-card card">
                        <div class="metric-icon">💧</div>
                        <div class="metric-label">Humidity</div>
                        <div class="metric-value" id="humidity">--%</div>
                    </div>
                    <div class="metric-card card">
                        <div class="metric-icon">👁️</div>
                        <div class="metric-label">Visibility</div>
                        <div class="metric-value" id="visibility">-- km</div>
                    </div>
                    <div class="metric-card card">
                        <div class="metric-icon">🌡️</div>
                        <div class="metric-label">Pressure</div>
                        <div class="metric-value" id="pressure">-- in</div>
                    </div>
                    <div class="metric-card card">
                        <div class="metric-icon">🌡️</div>
                        <div class="metric-label">Pressure</div>
                        <div class="metric-value" id="pressureAlt">----°</div>
                    </div>
                </div>

                <div class="sun-moon card">
                    <h3>Sun & Moon Summary</h3>
                    <div class="sun-moon-grid">
                        <div class="sun-moon-item">
                            <span class="icon">☀️</span>
                            <span class="label">Air Quality</span>
                            <span class="time" id="sunrise">--:--</span>
                        </div>
                        <div class="sun-moon-item">
                            <span class="icon">🌅</span>
                            <span class="label">Sunrise</span>
                            <div class="sun-arc"></div>
                            <span class="time" id="sunset">--:--</span>
                        </div>
                        <div class="sun-moon-item">
                            <span class="icon">🌆</span>
                            <span class="label">Sunset</span>
                            <span class="time" id="sunsetTime">--:--</span>
                        </div>
                    </div>
                    <div class="sun-moon-grid">
                        <div class="sun-moon-item">
                            <span class="icon">🌙</span>
                            <span class="label">Air Quality</span>
                            <span class="time" id="moonrise">--:--</span>
                        </div>
                        <div class="sun-moon-item">
                            <span class="icon">🌙</span>
                            <span class="label">Moonrise</span>
                            <div class="moon-arc"></div>
                            <span class="time" id="moonset">--:--</span>
                        </div>
                        <div class="sun-moon-item">
                            <span class="icon">🌜</span>
                            <span class="label">Moonset</span>
                            <span class="time" id="moonsetTime">--:--</span>
                        </div>
                    </div>
                </div>
            </div>

            <div class="right-panel">
                <div class="forecast-tabs">
                    <button class="tab-btn active" data-tab="today">Today</button>
                    <button class="tab-btn" data-tab="tomorrow">Tomorrow</button>
                    <button class="tab-btn" data-tab="10days">10 Days</button>
                </div>

                <div class="tab-content active" id="today">
                    <div class="hourly-forecast" id="hourlyForecast">
                    </div>
                </div>

                <div class="tab-content" id="tomorrow">
                    <div class="daily-forecast" id="tomorrowForecast">
                    </div>
                </div>

                <div class="tab-content" id="10days">
                    <div class="daily-forecast" id="tenDayForecast">
                    </div>
                </div>
            </div>
        </div>
    </div>

    <script src="script.js"></script>
</body>
</html>
