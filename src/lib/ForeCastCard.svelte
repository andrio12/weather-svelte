<script>
  import { getWeatherIcon } from './weatherService.js';

  export let forecast;

 // Get 1 forecast for each day at 12:00 except for today
 $: forecastDays = forecast ? forecast.list.filter(forecast => forecast.dt_txt.split(' ')[1] === '12:00:00').slice(0, 5) : [];
 $: weekDaysNames = forecastDays.map(day => new Date(day.dt_txt).toLocaleDateString('is-IS', { weekday: 'short' }));
 console.log(weekDaysNames);

  
</script>
{#if forecastDays}
  <div class="forecast-card">
    <h3>Forecast for the next 5 days</h3>
    <div class="forecast-grid">
      {#each forecastDays as forecast, index}
        <div class="forecast-item">
          <h4>{weekDaysNames[index]}</h4>
          <img src={getWeatherIcon(forecast.weather[0].icon)} alt={forecast.weather[0].description} />
          <p>{Math.round(forecast.main.temp)}°C</p>
          <p>{forecast.weather[0].description}</p>
        </div>
      {/each}
    </div>
  </div>
{/if}


<style>
  .forecast-card {
    background: white;
    border-radius: 20px;
    padding: 2rem;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
    color: #333;
  }
  .forecast-card h3 {
    margin: 0 0 1.5rem 0;
    font-size: 1.5rem;
    color: #333;
  }
</style>