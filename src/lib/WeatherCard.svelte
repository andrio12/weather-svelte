<script>
  import { getWeatherIcon } from './weatherService.js';

  export let weather;

  $: iconUrl = weather ? getWeatherIcon(weather.weather[0].icon) : '';
  $: temp = weather ? Math.round(weather.main.temp) : 0;
  $: feelsLike = weather ? Math.round(weather.main.feels_like) : 0;
  $: description = weather ? weather.weather[0].description : '';
  $: humidity = weather ? weather.main.humidity : 0;
  $: windSpeed = weather ? Math.round(weather.wind.speed) : 0;
  $: windDirection = weather ? weather.wind.deg : 0;
  //$: windDirectionText = weather ? getWindDirection(windDirection) : '';
  $: pressure = weather ? weather.main.pressure : 0;
  $: timezoneOffset = weather ? weather.timezone : 0;
  $: formatTime = (unixSeconds) =>
    new Date((unixSeconds + timezoneOffset) * 1000).toLocaleTimeString('is-IS', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'UTC'
    });
  $: city = weather ? weather.name : '';
  $: country = weather ? weather.sys.country : '';
  $: sunriseTime = weather ? formatTime(weather.sys.sunrise) : '';
  $: sunsetTime = weather ? formatTime(weather.sys.sunset) : '';
</script>

{#if weather}
  <div class="weather-card">
    <div class="location">
      <h2>{city}, {country}</h2>
    </div>
    
    <div class="main-weather">
      <div class="temperature">
        <img src={iconUrl} alt={description} class="weather-icon" />
        <div class="temp-value">
          <span class="temp">{temp}°C</span>
          <span class="feels-like">Feels like {feelsLike}°C</span>
        </div>
      </div>
      <p class="description">{description}</p>
    </div>

    <div class="weather-details">
      <div class="detail-item">
        <span class="label">Humidity</span>
        <span class="value">{humidity}%</span>
      </div>
      <div class="detail-item">
        <span class="label">Wind Speed</span>
        <span class="value">{windSpeed} m/s</span>
      </div>
      <div class="detail-item">
        <span class="label">Pressure</span>
        <span class="value">{pressure} hPa</span>
      </div>
      <div class="detail-item">
        <span class="label">Sunrise</span>
        <span class="value">{sunriseTime}</span>
      </div>
      <div class="detail-item">
        <span class="label">Sunset</span>
        <span class="value">{sunsetTime}</span>
      </div>
    </div>
  </div>
{/if}

<style>
  .weather-card {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border-radius: 20px;
    padding: 2rem;
    color: white;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
    margin-bottom: 2rem;
  }

  .location h2 {
    margin: 0 0 1.5rem 0;
    font-size: 1.8rem;
    font-weight: 600;
  }

  .main-weather {
    text-align: center;
    margin-bottom: 2rem;
  }

  .temperature {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 1rem;
    margin-bottom: 1rem;
  }

  .weather-icon {
    width: 100px;
    height: 100px;
  }

  .temp-value {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
  }

  .temp {
    font-size: 4rem;
    font-weight: 700;
    line-height: 1;
  }

  .feels-like {
    font-size: 1rem;
    opacity: 0.9;
    margin-top: 0.5rem;
  }

  .description {
    text-transform: capitalize;
    font-size: 1.2rem;
    margin: 0;
    opacity: 0.95;
  }

  .weather-details {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1rem;
    margin-top: 2rem;
    padding-top: 2rem;
    border-top: 1px solid rgba(255, 255, 255, 0.2);
  }

  .detail-item {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .label {
    font-size: 0.9rem;
    opacity: 0.8;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  .value {
    font-size: 1.3rem;
    font-weight: 600;
  }

  @media (max-width: 768px) {
    .weather-card {
      padding: 1.5rem;
    }

    .temp {
      font-size: 3rem;
    }

    .weather-details {
      grid-template-columns: 1fr;
      gap: 1.5rem;
    }
  }
</style>
