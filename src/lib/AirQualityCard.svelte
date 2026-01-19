<script>
  import { getAirQualityIndex } from './weatherService.js';

  export let airQuality;

  $: aqi = airQuality ? airQuality.list[0].main.aqi : null;
  $: aqiInfo = aqi ? getAirQualityIndex(aqi) : null;
  $: components = airQuality ? airQuality.list[0].components : null;
</script>

{#if airQuality && aqiInfo}
  <div class="air-quality-card" style="--aqi-color: {aqiInfo.color}">
    <h3>Air Quality</h3>
    
    <div class="aqi-display">
      <div class="aqi-circle" style="background: {aqiInfo.color}20; border-color: {aqiInfo.color}">
        <span class="aqi-label">AQI</span>
        <span class="aqi-value">{aqi}</span>
        <span class="aqi-status">{aqiInfo.label}</span>
      </div>
      <p class="aqi-description">{aqiInfo.description}</p>
    </div>

    {#if components}
      <div class="pollutants">
        <h4>Pollutants</h4>
        <div class="pollutant-grid">
          <div class="pollutant-item">
            <span class="pollutant-name">CO</span>
            <span class="pollutant-value">{components.co.toFixed(1)}</span>
            <span class="pollutant-unit">μg/m³</span>
          </div>
          <div class="pollutant-item">
            <span class="pollutant-name">NO₂</span>
            <span class="pollutant-value">{components.no2.toFixed(1)}</span>
            <span class="pollutant-unit">μg/m³</span>
          </div>
          <div class="pollutant-item">
            <span class="pollutant-name">O₃</span>
            <span class="pollutant-value">{components.o3.toFixed(1)}</span>
            <span class="pollutant-unit">μg/m³</span>
          </div>
          <div class="pollutant-item">
            <span class="pollutant-name">PM2.5</span>
            <span class="pollutant-value">{components.pm2_5.toFixed(1)}</span>
            <span class="pollutant-unit">μg/m³</span>
          </div>
          <div class="pollutant-item">
            <span class="pollutant-name">PM10</span>
            <span class="pollutant-value">{components.pm10.toFixed(1)}</span>
            <span class="pollutant-unit">μg/m³</span>
          </div>
          <div class="pollutant-item">
            <span class="pollutant-name">SO₂</span>
            <span class="pollutant-value">{components.so2.toFixed(1)}</span>
            <span class="pollutant-unit">μg/m³</span>
          </div>
        </div>
      </div>
    {/if}
  </div>
{/if}

<style>
  .air-quality-card {
    background: white;
    border-radius: 20px;
    padding: 2rem;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
    color: #333;
    margin-bottom: 2rem;
  }

  .air-quality-card h3 {
    margin: 0 0 1.5rem 0;
    font-size: 1.5rem;
    color: #333;
  }

  .aqi-display {
    text-align: center;
    margin-bottom: 2rem;
  }

  .aqi-circle {
    width: 150px;
    height: 150px;
    border-radius: 50%;
    border: 4px solid;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    margin: 0 auto 1rem;
    background: var(--aqi-color);
  }

  .aqi-label {
    font-size: 0.9rem;
    opacity: 0.8;
    text-transform: uppercase;
    letter-spacing: 1px;
  }

  .aqi-value {
    font-size: 3rem;
    font-weight: 700;
    line-height: 1;
    margin: 0.5rem 0;
  }

  .aqi-status {
    font-size: 1rem;
    font-weight: 600;
  }

  .aqi-description {
    color: #666;
    font-size: 0.95rem;
    margin: 0;
  }

  .pollutants {
    margin-top: 2rem;
    padding-top: 2rem;
    border-top: 1px solid #e5e7eb;
  }

  .pollutants h4 {
    margin: 0 0 1rem 0;
    font-size: 1.1rem;
    color: #333;
  }

  .pollutant-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1rem;
  }

  .pollutant-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 1rem;
    background: #f9fafb;
    border-radius: 10px;
    gap: 0.5rem;
  }

  .pollutant-name {
    font-size: 1.2rem;
    font-weight: 600;
    color: #666;
  }

  .pollutant-value {
    font-size: 1.5rem;
    font-weight: 700;
    color: #333;
  }

  .pollutant-unit {
    font-size: 0.8rem;
    color: #999;
  }

  @media (max-width: 768px) {
    .pollutant-grid {
      grid-template-columns: repeat(2, 1fr);
    }

    .air-quality-card {
      padding: 1.5rem;
    }
  }
</style>
