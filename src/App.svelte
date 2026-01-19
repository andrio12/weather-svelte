<script>
  import { onMount } from 'svelte';
  import WeatherCard from './lib/WeatherCard.svelte';
  import AirQualityCard from './lib/AirQualityCard.svelte';
  import ForecastCard from './lib/ForeCastCard.svelte';
  import { getWeatherByCoords, getWeatherByCity, getAirQuality, getFiveDayForecast } from './lib/weatherService.js';

  let weather = null;
  let airQuality = null;
  let forecast = null;
  let loading = false;
  let error = null;
  let searchCity = '';
  let currentLocation = null;

  async function fetchWeatherData(lat, lon) {
    loading = true;
    error = null;
    
    try {
      const [weatherData, airQualityData, forecastData] = await Promise.all([
        getWeatherByCoords(lat, lon),
        getAirQuality(lat, lon),
        getFiveDayForecast(lat, lon)
      ]);
      
      weather = weatherData;
      airQuality = airQualityData;
      forecast = forecastData;
      currentLocation = { lat, lon };
    } catch (err) {
      error = err.message || 'Failed to fetch weather data';
      console.error('Error:', err);
    } finally {
      loading = false;
    }
  }

  async function getCurrentLocation() {
    if (!navigator.geolocation) {
      error = 'Geolocation is not supported by your browser';
      return;
    }

    loading = true;
    error = null;

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        await fetchWeatherData(position.coords.latitude, position.coords.longitude);
      },
      (err) => {
        error = 'Unable to retrieve your location. Please search for a city instead.';
        loading = false;
        console.error('Geolocation error:', err);
      }
    );
  }

  async function searchByCity() {
    if (!searchCity.trim()) return;

    loading = true;
    error = null;

    try {
      const weatherData = await getWeatherByCity(searchCity.trim());
      weather = weatherData;
      
      // Fetch air quality using the coordinates from weather data
      const airQualityData = await getAirQuality(weatherData.coord.lat, weatherData.coord.lon);
      airQuality = airQualityData;

      // Fetch forecast using the coordinates from weather data
      const forecastData = await getFiveDayForecast(weatherData.coord.lat, weatherData.coord.lon);
      forecast = forecastData;

      currentLocation = { lat: weatherData.coord.lat, lon: weatherData.coord.lon };
      
      searchCity = '';
    } catch (err) {
      error = err.message || 'City not found. Please try again.';
      weather = null;
      airQuality = null;
    } finally {
      loading = false;
    }
  }

  function handleKeyPress(event) {
    if (event.key === 'Enter') {
      searchByCity();
    }
  }

  onMount(() => {
    // Try to get location on mount
    getCurrentLocation();
  });
</script>

<main>
  <div class="container">
    <header>
      <h1>🌤️ Weather & Air Quality</h1>
      <p class="subtitle">Get real-time weather and air quality information</p>
    </header>

    <div class="controls">
      <div class="search-box">
        <input
          type="text"
          placeholder="Search for a city..."
          bind:value={searchCity}
          on:keypress={handleKeyPress}
          disabled={loading}
        />
        <button on:click={searchByCity} disabled={loading || !searchCity.trim()}>
          Search
        </button>
      </div>
      <button class="location-btn" on:click={getCurrentLocation} disabled={loading}>
        📍 Use My Location
      </button>
    </div>

    {#if error}
      <div class="error-message">
        <p>⚠️ {error}</p>
      </div>
    {/if}

    {#if loading}
      <div class="loading">
        <div class="spinner"></div>
        <p>Loading weather data...</p>
      </div>
    {/if}

    {#if weather && !loading}
      <WeatherCard {weather} />
    {/if}
    
    {#if airQuality && !loading}
      <AirQualityCard {airQuality} />
    {/if}

    {#if forecast && !loading}
      <ForecastCard {forecast} />
    {/if}

    {#if !weather && !loading && !error}
      <div class="welcome-message">
        <p>👆 Use the search box or click "Use My Location" to get started!</p>
      </div>
    {/if}
  </div>
</main>

<style>
  :global(body) {
    margin: 0;
    padding: 0;
    min-height: 100vh;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
  }

  main {
    min-height: 100vh;
    padding: 2rem 1rem;
  }

  .container {
    max-width: 800px;
    margin: 0 auto;
  }

  header {
    text-align: center;
    color: white;
    margin-bottom: 2rem;
  }

  header h1 {
    font-size: 2.5rem;
    margin: 0 0 0.5rem 0;
    font-weight: 700;
    text-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
  }

  .subtitle {
    font-size: 1.1rem;
    opacity: 0.95;
    margin: 0;
  }

  .controls {
    display: flex;
    gap: 1rem;
    margin-bottom: 2rem;
    flex-wrap: wrap;
  }

  .search-box {
    display: flex;
    flex: 1;
    min-width: 250px;
    gap: 0.5rem;
  }

  .search-box input {
    flex: 1;
    padding: 0.75rem 1rem;
    border: none;
    border-radius: 10px;
    font-size: 1rem;
    outline: none;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  }

  .search-box input:focus {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }

  .search-box input:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  button {
    padding: 0.75rem 1.5rem;
    border: none;
    border-radius: 10px;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    background: white;
    color: #667eea;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    transition: all 0.2s;
  }

  button:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);
  }

  button:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }

  .location-btn {
    white-space: nowrap;
  }

  .error-message {
    background: #fee2e2;
    color: #991b1b;
    padding: 1.5rem;
    border-radius: 10px;
    margin-bottom: 2rem;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  }

  .error-message p {
    margin: 0 0 0.5rem 0;
  }

  .loading {
    text-align: center;
    color: white;
    padding: 3rem;
  }

  .spinner {
    width: 50px;
    height: 50px;
    border: 4px solid rgba(255, 255, 255, 0.3);
    border-top-color: white;
    border-radius: 50%;
    animation: spin 1s linear infinite;
    margin: 0 auto 1rem;
  }

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }

  .welcome-message {
    text-align: center;
    color: white;
    padding: 3rem;
    font-size: 1.2rem;
    opacity: 0.9;
  }

  @media (max-width: 768px) {
    header h1 {
      font-size: 2rem;
    }

    .controls {
      flex-direction: column;
    }

    .search-box {
      min-width: 100%;
    }

    .location-btn {
      width: 100%;
    }
  }
</style>
