import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { getWeatherData, getWeatherAlerts, WeatherData } from '../../services/weatherService';
import { AlertCircle, Cloud, Droplets, Eye, Gauge, Sun, Thermometer, Wind } from 'lucide-react';

export function WeatherCard() {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchWeatherData() {
      try {
        // For demo purposes, using Delhi coordinates
        // In production, get user's location from their profile or browser
        const delhiLat = 28.6139;
        const delhiLon = 77.2090;
        
        console.log('Starting to fetch weather data...');
        const [weather, alerts] = await Promise.all([
          getWeatherData(delhiLat, delhiLon),
          getWeatherAlerts(delhiLat, delhiLon)
        ]);

        console.log('Weather data received:', weather);
        console.log('Weather alerts received:', alerts);

        setWeatherData({
          ...weather,
          alerts: [...weather.alerts, ...alerts]
        });
      } catch (err) {
        console.error('Error in WeatherCard:', err);
        setError(err instanceof Error ? err.message : 'Failed to fetch weather data');
      } finally {
        setLoading(false);
      }
    }

    fetchWeatherData();
  }, []);

  if (loading) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="animate-pulse">
            <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (error || !weatherData) {
    return (
      <Card>
        <CardContent className="p-6">
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>
              {error || 'Failed to load weather data'}
              <br />
              Please check the browser console for more details.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Current Weather</CardTitle>
        <CardDescription>
          {weatherData.description}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center space-x-2">
            <Thermometer className="h-5 w-5 text-gray-500" />
            <div>
              <p className="text-2xl font-bold">{weatherData.temperature}°C</p>
              <p className="text-sm text-gray-500">Temperature</p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Droplets className="h-5 w-5 text-gray-500" />
            <div>
              <p className="text-2xl font-bold">{weatherData.humidity}%</p>
              <p className="text-sm text-gray-500">Humidity</p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Wind className="h-5 w-5 text-gray-500" />
            <div>
              <p className="text-2xl font-bold">{weatherData.windSpeed} km/h</p>
              <p className="text-sm text-gray-500">Wind Speed</p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Gauge className="h-5 w-5 text-gray-500" />
            <div>
              <p className="text-2xl font-bold">{weatherData.pressure} mb</p>
              <p className="text-sm text-gray-500">Pressure</p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Cloud className="h-5 w-5 text-gray-500" />
            <div>
              <p className="text-2xl font-bold">{weatherData.cloudcover}%</p>
              <p className="text-sm text-gray-500">Cloud Cover</p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Eye className="h-5 w-5 text-gray-500" />
            <div>
              <p className="text-2xl font-bold">{weatherData.visibility} km</p>
              <p className="text-sm text-gray-500">Visibility</p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Sun className="h-5 w-5 text-gray-500" />
            <div>
              <p className="text-2xl font-bold">{weatherData.uv_index}</p>
              <p className="text-sm text-gray-500">UV Index</p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Thermometer className="h-5 w-5 text-gray-500" />
            <div>
              <p className="text-2xl font-bold">{weatherData.feelslike}°C</p>
              <p className="text-sm text-gray-500">Feels Like</p>
            </div>
          </div>
        </div>

        {weatherData.alerts.length > 0 && (
          <div className="mt-4">
            <h3 className="font-semibold mb-2">Weather Alerts</h3>
            {weatherData.alerts.map((alert) => (
              <Alert key={alert.id} className="mb-2">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>{alert.type}</AlertTitle>
                <AlertDescription>{alert.message}</AlertDescription>
              </Alert>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
} 