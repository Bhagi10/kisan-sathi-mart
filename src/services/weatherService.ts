import { API_CONFIG } from '../config/api';
import { WeatherAlert } from '../types';

export interface WeatherData {
  temperature: number;
  humidity: number;
  windSpeed: number;
  description: string;
  icon: string;
  alerts: WeatherAlert[];
  pressure: number;
  precip: number;
  visibility: number;
  cloudcover: number;
  feelslike: number;
  uv_index: number;
}

export async function getWeatherData(latitude: number, longitude: number): Promise<WeatherData> {
  try {
    console.log('Fetching weather data for coordinates:', latitude, longitude);
    const response = await fetch(
      `${API_CONFIG.WEATHER_API_URL}/current?access_key=${API_CONFIG.WEATHER_API_KEY}&query=${latitude},${longitude}&units=m`
    );

    if (!response.ok) {
      const errorData = await response.json();
      console.error('Weather API Error:', errorData);
      throw new Error(`Failed to fetch weather data: ${errorData.error?.info || response.statusText}`);
    }

    const data = await response.json();
    console.log('Weather API Response:', data);

    if (!data.current) {
      throw new Error('Invalid weather data received');
    }

    // Check for weather alerts
    const alerts: WeatherAlert[] = [];
    if (data.current.weather_descriptions[0].toLowerCase().includes('rain')) {
      alerts.push({
        id: 'rain-alert',
        type: 'FLOOD',
        severity: 'MEDIUM',
        message: 'Rainfall expected. Take necessary precautions.',
        region: data.location.name,
        validFrom: new Date(),
        validTo: new Date(Date.now() + 24 * 60 * 60 * 1000),
      });
    }

    return {
      temperature: data.current.temperature,
      humidity: data.current.humidity,
      windSpeed: data.current.wind_speed,
      description: data.current.weather_descriptions[0],
      icon: data.current.weather_icons[0],
      pressure: data.current.pressure,
      precip: data.current.precip,
      visibility: data.current.visibility,
      cloudcover: data.current.cloudcover,
      feelslike: data.current.feelslike,
      uv_index: data.current.uv_index,
      alerts,
    };
  } catch (error) {
    console.error('Error fetching weather data:', error);
    throw error;
  }
}

export async function getWeatherAlerts(latitude: number, longitude: number): Promise<WeatherAlert[]> {
  try {
    console.log('Fetching weather alerts for coordinates:', latitude, longitude);
    const response = await fetch(
      `${API_CONFIG.WEATHER_API_URL}/forecast?access_key=${API_CONFIG.WEATHER_API_KEY}&query=${latitude},${longitude}&forecast_days=1&hourly=1`
    );

    if (!response.ok) {
      const errorData = await response.json();
      console.error('Weather Alerts API Error:', errorData);
      throw new Error(`Failed to fetch weather alerts: ${errorData.error?.info || response.statusText}`);
    }

    const data = await response.json();
    console.log('Weather Alerts API Response:', data);
    
    // Process forecast data to generate alerts
    const alerts: WeatherAlert[] = [];
    
    // Check for extreme temperatures
    const maxTemp = Math.max(...data.forecast[0].hourly.map((h: any) => h.temperature));
    const minTemp = Math.min(...data.forecast[0].hourly.map((h: any) => h.temperature));
    
    if (maxTemp > 35) {
      alerts.push({
        id: 'heat-alert',
        type: 'DROUGHT',
        severity: 'HIGH',
        message: 'High temperatures expected. Take precautions against heat stress.',
        region: data.location.name,
        validFrom: new Date(),
        validTo: new Date(Date.now() + 24 * 60 * 60 * 1000),
      });
    }
    
    if (minTemp < 5) {
      alerts.push({
        id: 'frost-alert',
        type: 'FROST',
        severity: 'MEDIUM',
        message: 'Low temperatures expected. Protect crops from frost.',
        region: data.location.name,
        validFrom: new Date(),
        validTo: new Date(Date.now() + 24 * 60 * 60 * 1000),
      });
    }

    return alerts;
  } catch (error) {
    console.error('Error fetching weather alerts:', error);
    return [];
  }
}

export async function getCoordinatesFromLocation(location: string): Promise<{ lat: number; lon: number }> {
  const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(location)}`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Failed to fetch coordinates for location');
  }
  const data = await response.json();
  if (!data || data.length === 0) {
    throw new Error('Location not found');
  }
  return { lat: parseFloat(data[0].lat), lon: parseFloat(data[0].lon) };
} 