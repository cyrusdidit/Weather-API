# Weather Forecast Application

## Overview
A modern weather forecast application built with PHP, HTML, CSS, and JavaScript that displays current weather conditions, hourly forecasts, and 10-day forecasts for multiple cities in Latvia. The application fetches real-time weather data from the emo.lv weather API and features a beautiful dark/light mode interface.

## Features
- **Current Weather Display**: Large temperature display with weather icon, conditions, feels-like temperature, and local time
- **Multiple City Support**: Select from major Latvian cities (Rīga, Daugavpils, Liepāja, Jelgava, Jūrmala)
- **Temperature Unit Toggle**: Switch between Celsius/Kilometers and Fahrenheit/Miles
- **Dark/Light Mode**: Beautiful theme switcher with smooth transitions
- **Weather Metrics Grid**: Displays wind speed, humidity, pressure, and marks unavailable data (air quality, visibility) as N/A
- **Hourly Forecast**: Shows weather progression for the next 9 hours using interpolated temperatures from API data
- **Tomorrow Forecast**: 24-hour detailed forecast for the next day
- **10-Day Forecast**: Extended weather outlook with daily temperatures and conditions
- **Sun & Moon Summary**: Displays sunrise and sunset times (moon data marked as N/A when unavailable)
- **Responsive Design**: Works beautifully on desktop and mobile devices

## Project Structure
```
├── index.php       # Main application HTML/PHP file
├── api.php         # Backend API proxy for weather data
├── styles.css      # All styling with CSS variables for theming
├── script.js       # Frontend JavaScript for interactivity
└── .gitignore      # PHP project ignore patterns
```

## Technical Implementation

### Backend (PHP)
- **api.php**: Secure API proxy that fetches weather data from emo.lv
  - Proper SSL/TLS certificate verification enabled
  - Error handling for failed requests
  - CORS headers for frontend access

### Frontend (JavaScript)
- **Real API Data**: All weather data comes from the emo.lv API
  - Current conditions use live temperature, humidity, wind, and pressure readings
  - Hourly forecasts interpolate between morning, day, evening, and night temperatures provided by API
  - No fabricated or random data
- **Unit Conversion**: Proper Celsius/Fahrenheit and Kilometers/Miles conversion
- **Theme Switching**: Dynamic CSS variable updates for instant theme changes
- **Tab Navigation**: Seamless switching between Today, Tomorrow, and 10 Days views

### Styling (CSS)
- **CSS Custom Properties**: Theme variables for easy dark/light mode switching
- **Card-Based Layout**: Modern, clean design matching the reference screenshot
- **Color Scheme**: Dark blue tones (#1a2332, #2c3e50, #34495e) for dark mode
- **Responsive Grid**: Adapts to different screen sizes
- **Smooth Transitions**: All theme and interaction changes are animated

## Data Integrity
- All displayed metrics use real API data
- Unavailable data (air quality, visibility, moon times) is clearly marked as "N/A"
- Temperature interpolation uses actual morning/day/evening/night values from API
- Pressure displayed in both inches and hPa from API readings

## Recent Changes (November 2, 2025)
- Implemented complete weather application with dark/light mode
- Fixed security issue: Enabled SSL certificate verification in API proxy
- Fixed data integrity: Removed Math.random() fabricated data, now using real API values with linear interpolation
- Fixed placeholder data: Air quality, visibility, and moon data now show "N/A" when unavailable
- Fixed pressure display: Now shows actual hPa values from API instead of placeholders
- Fixed city switching: Updated API to use city names (city=riga,latvia) instead of city IDs for proper multi-city support
- Added Cēsis to the city list (6 cities now available)

## User Preferences
- Default theme: Dark mode
- Default city: Rīga
- Default units: Celsius and Kilometers

## Future Enhancements (Optional)
- Grey out N/A metric cards for clearer UX
- Implement API response caching to reduce load
- Add automated smoke tests for API schema changes
- Add weather alerts and warnings
- Implement geolocation-based automatic city detection
- Add favorite cities list with local storage
- Create detailed weather charts for trends
