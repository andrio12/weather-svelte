// Weather and Air Quality Service
// Uses OpenWeatherMap API
// Get your free API key at: https://openweathermap.org/api

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY || '';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';
const FIVE_DAY_FORECAST_URL = 'https://api.openweathermap.org/data/2.5/forecast';
const AIR_QUALITY_URL = 'https://api.openweathermap.org/data/2.5/air_pollution';

export async function getWeatherByCoords(lat, lon) {
  if (!API_KEY) {
    throw new Error('API key not found. Please set VITE_WEATHER_API_KEY in your .env file');
  }

  try {
    const response = await fetch(
      `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
    );
    
    if (!response.ok) {
      throw new Error(`Weather API error: ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error fetching weather:', error);
    throw error;
  }
}

export async function getWeatherByCity(city) {
  if (!API_KEY) {
    throw new Error('API key not found. Please set VITE_WEATHER_API_KEY in your .env file');
  }

  try {
    const response = await fetch(
      `${BASE_URL}/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
    );
    
    if (!response.ok) {
      throw new Error(`Weather API error: ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error fetching weather:', error);
    throw error;
  }
}

export async function getFiveDayForecast(lat, lon) {
  if (!API_KEY) {
    throw new Error('API key not found. Please set VITE_WEATHER_API_KEY in your .env file');
  }

  try {
    const response = await fetch(
      `${FIVE_DAY_FORECAST_URL}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
    );
    
    if (!response.ok) {
      throw new Error(`Five Day Forecast API error: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error fetching five day forecast:', error);
    throw error;
  }
}

export async function getAirQuality(lat, lon) {
  if (!API_KEY) {
    throw new Error('API key not found. Please set VITE_WEATHER_API_KEY in your .env file');
  }

  try {
    const response = await fetch(
      `${AIR_QUALITY_URL}?lat=${lat}&lon=${lon}&appid=${API_KEY}`
    );
    
    if (!response.ok) {
      throw new Error(`Air Quality API error: ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error fetching air quality:', error);
    throw error;
  }
}

export function getAirQualityIndex(aqi) {
  const levels = {
    1: { label: 'Good', color: '#4ade80', description: 'Air quality is satisfactory' },
    2: { label: 'Fair', color: '#fbbf24', description: 'Air quality is acceptable' },
    3: { label: 'Moderate', color: '#fb923c', description: 'Sensitive people may experience minor issues' },
    4: { label: 'Poor', color: '#f87171', description: 'Everyone may begin to experience health effects' },
    5: { label: 'Very Poor', color: '#dc2626', description: 'Health alert: everyone may experience serious health effects' }
  };
  
  return levels[aqi] || levels[1];
}

export function getWeatherIcon(iconCode) {
  return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
}
