// Wait for complete local system loading structure
document.addEventListener('DOMContentLoaded', () => {
    
    // Core Elements Initialization
    const searchBtn = document.getElementById('searchBtn');
    const locationInput = document.getElementById('location');
    const weatherInfo = document.getElementById('weatherInfo');
    const loadingDiv = document.getElementById('loading');
    const errorMsg = document.getElementById('errorMsg');
    
    // Auth Key provided by user
    const API_KEY = '99cfd033867d481bb86172858252706';

    // Core Secure Fetch Functionality Mechanism
    async function fetchWeather(query) {
        
        // Setup visual UI Suspense Sequence
        weatherInfo.classList.add('hidden');
        errorMsg.classList.add('hidden');
        loadingDiv.classList.remove('hidden');

        try {
            // Note: Upgraded strictly to HTTPS schema for reliable secure processing over live environments preventing CORS and Mixed Content blocking
            const response = await fetch(`https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${query}&aqi=yes`);
            
            if (!response.ok) {
                throw new Error("Location matrix invalid");
            }
            
            const data = await response.json();
            updateUI(data);
            
        } catch (error) {
            loadingDiv.classList.add('hidden');
            errorMsg.classList.remove('hidden');
            // Flash body back to neutral on error
            document.body.className = '';
        }
    }

    // Dynamic High-Fidelity DOM Injector
    function updateUI(data) {
        // Extract localized data
        const { name, region, country } = data.location;
        const { temp_c, condition, feelslike_c, humidity, wind_kph, is_day } = data.current;
        // Verify AQI capability availability
        const aqiRaw = data.current.air_quality ? data.current.air_quality["us-epa-index"] : null;

        // Smart Conditional Aesthetic Mapping Algorithm
        const code = condition.code;
        let bgClass = is_day ? 'day-sunny' : 'night-clear';
        
        // Map codes 1003-1009 to Cloudy environments
        if (code >= 1003 && code <= 1009) {
            bgClass = is_day ? 'day-cloudy' : 'night-cloudy';
        } else if (code >= 1063) { // Map dense precipitation elements to rainy
            bgClass = is_day ? 'day-rainy' : 'night-cloudy'; 
        }
        
        // Inject class mapping directly to the body window causing recursive CSS updates spanning the whole UI
        document.body.className = bgClass;

        // Formulate readable AQI string outputs based on EPA thresholds
        let aqiStatus = "Safe";
        let aqiColor = "inherit";
        if (aqiRaw) {
            if (aqiRaw == 2) { aqiStatus = "Moderate"; }
            else if (aqiRaw == 3) { aqiStatus = "Sensitive ⚠️"; aqiColor = "#f59e0b"; }
            else if (aqiRaw >= 4) { aqiStatus = "Unhealthy 🛑"; aqiColor = "#ef4444"; }
        }

        const aqiRender = aqiRaw ? `<span class="val" style="color: ${aqiColor}">${aqiRaw} - ${aqiStatus}</span>` : `<span class="val">No Sensor</span>`;

        // Inject high definition DOM node struct mapped to data targets
        weatherInfo.innerHTML = `
            <div class="location-name">${name}</div>
            <div class="location-region">${region ? region + ', ' : ''}${country}</div>
            
            <div class="temp-main">
                <img src="${condition.icon.replace('64x64', '128x128')}" alt="weather physical icon" class="temp-icon">
                ${Math.round(temp_c)}°<span style="font-size:2.5rem; margin-top:15px; font-weight:600;">C</span>
            </div>
            
            <div class="condition">${condition.text}</div>
            
            <div class="stats-grid">
                <div class="stat-box">
                    <span class="label">Feels Like</span>
                    <span class="val">${Math.round(feelslike_c)}°C</span>
                </div>
                <div class="stat-box">
                    <span class="label">Humidity</span>
                    <span class="val">${humidity}%</span>
                </div>
                <div class="stat-box">
                    <span class="label">Wind Force</span>
                    <span class="val">${Math.round(wind_kph)} km/h</span>
                </div>
                <div class="stat-box">
                    <span class="label">EPA Air Quality</span>
                    ${aqiRender}
                </div>
            </div>
        `;

        // Execute visual switchover payload
        loadingDiv.classList.add('hidden');
        weatherInfo.classList.remove('hidden');
    }

    // Interactive Trigger Bindings
    searchBtn.addEventListener('click', () => {
        const query = locationInput.value.trim();
        if(query !== '') { fetchWeather(query); }
    });

    locationInput.addEventListener('keypress', (e) => {
        if(e.key === 'Enter') {
            const query = locationInput.value.trim();
            if(query !== '') { fetchWeather(query); }
        }
    });

    // Sub-routine: Automatic Geolocation Data Fetch on First Paint Sequence
    // This removes the blank empty screen previously rendering when users opened the page!
    if (navigator.geolocation) {
        loadingDiv.classList.remove('hidden');
        navigator.geolocation.getCurrentPosition(
            position => {
                const navQuery = `${position.coords.latitude},${position.coords.longitude}`;
                fetchWeather(navQuery);
            },
            error => {
                // GeoBlocked - Default to a universal fallback hub city
                fetchWeather("New Delhi");
            }
        );
    } else {
        // Obsolete Browser Fallback
        fetchWeather("New Delhi");
    }
});