import React, { useState } from 'react';
import Footer from '@/components/Footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, CloudSun, CloudRain, Sun, Wind, Thermometer, AlertCircle, X } from 'lucide-react';
import { getWeatherData, getWeatherAlerts, getCoordinatesFromLocation } from '../services/weatherService';
import { toast } from 'sonner';

const getWeatherIcon = (description: string) => {
  if (description.toLowerCase().includes('sun')) {
    return <Sun className="h-8 w-8 text-agri-yellow" />;
  } else if (description.toLowerCase().includes('rain')) {
    return <CloudRain className="h-8 w-8 text-blue-500" />;
  } else if (description.toLowerCase().includes('cloud')) {
    return <CloudSun className="h-8 w-8 text-agri-yellow" />;
  } else {
    return <CloudSun className="h-8 w-8 text-agri-yellow" />;
  }
};

const Weather = () => {
  const [location, setLocation] = useState('New Delhi, India');
  const [weather, setWeather] = useState<any>(null);
  const [alerts, setAlerts] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [notifications, setNotifications] = useState<{ id: number; report: string; time: string }[]>([]);

  const fetchWeather = async (loc: string) => {
    setLoading(true);
    setError(null);
    setWeather(null);
    setAlerts([]);
    try {
      // Get coordinates from location string
      const { lat, lon } = await getCoordinatesFromLocation(loc);
      const data = await getWeatherData(lat, lon);
      setWeather(data);
      const alertData = await getWeatherAlerts(lat, lon);
      setAlerts([...data.alerts, ...alertData]);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch weather data');
    } finally {
      setLoading(false);
    }
  };

  // Fetch weather on first load
  React.useEffect(() => {
    fetchWeather(location);
    // eslint-disable-next-line
  }, []);

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    fetchWeather(location);
  };

  // Generate daily weather report and send as notification
  const handleSendReport = async () => {
    if (!weather) {
      toast.error('No weather data available to send report.');
      return;
    }
    setSending(true);
    try {
      let report = `Weather Report for ${location}:\n`;
      report += `Temperature: ${weather.temperature}°C, ${weather.description}.\n`;
      report += `Humidity: ${weather.humidity}%. Wind: ${weather.windSpeed} km/h.`;
      if (alerts.length > 0) {
        report += `\nAlerts: ` + alerts.map(a => a.message).join(' | ');
      }
      toast.success('Daily Weather Report sent!', {
        description: report.replace(/\n/g, ' ')
      });
      const newNotification = {
        id: Date.now(),
        report: report.replace(/\n/g, ' '),
        time: new Date().toLocaleTimeString(),
      };
      setNotifications((prev) => [newNotification, ...prev]);
      // Save to localStorage
      const stored = localStorage.getItem('weather_notifications');
      const arr = stored ? JSON.parse(stored) : [];
      localStorage.setItem('weather_notifications', JSON.stringify([newNotification, ...arr]));
    } catch (err) {
      toast.error('Failed to send weather report.');
    } finally {
      setSending(false);
    }
  };

  const handleDismissNotification = (id: number) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Weather Notification Bar at the very top */}
      {notifications.length > 0 && (
        <div className="w-full bg-blue-50 border-b border-blue-300 py-2 px-4 flex flex-wrap gap-4 items-center z-50 sticky top-0">
          {notifications.map((n) => (
            <div key={n.id} className="relative flex items-center bg-blue-100 border border-blue-400 rounded px-4 py-2 shadow-sm mr-2 mb-2">
              <span className="text-xs text-gray-500 mr-2">{n.time}</span>
              <span className="text-gray-800 text-sm mr-6 whitespace-pre-line">{n.report}</span>
              <button
                onClick={() => handleDismissNotification(n.id)}
                className="absolute top-1 right-1 p-1 text-blue-500 hover:text-blue-700"
                aria-label="Dismiss notification"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Weather Forecast</h1>
            <p className="mt-2 text-gray-600">Get real-time weather updates for your farming needs</p>
          </div>
          <form className="mt-4 md:mt-0 flex w-full md:w-auto" onSubmit={handleUpdate}>
            <div className="relative flex-grow mr-2">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <Input
                type="text"
                placeholder="Enter location..."
                className="pl-10"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>
            <Button className="bg-agri-green hover:bg-agri-green-dark" type="submit" disabled={loading}>
              {loading ? 'Loading...' : 'Update'}
            </Button>
          </form>
        </div>

        {/* Send Daily Weather Report Button */}
        <div className="mb-6 flex justify-end">
          <Button onClick={handleSendReport} disabled={sending || !weather} className="bg-blue-600 hover:bg-blue-700">
            {sending ? 'Sending...' : 'Send Daily Weather Report'}
          </Button>
        </div>

        {/* Current Weather */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Current Weather in {location}</CardTitle>
            <CardDescription>Last updated: {new Date().toLocaleTimeString()}</CardDescription>
          </CardHeader>
          <CardContent>
            {error && (
              <div className="mb-4 text-red-600 flex items-center">
                <AlertCircle className="mr-2" /> {error}
              </div>
            )}
            {weather && (
              <div className="flex flex-col md:flex-row items-center justify-between">
                <div className="flex items-center mb-4 md:mb-0">
                  {getWeatherIcon(weather.description)}
                  <div className="ml-4">
                    <h2 className="text-4xl font-bold">{weather.temperature}°C</h2>
                    <p className="text-gray-600">{weather.description}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center">
                    <Thermometer className="h-5 w-5 mr-2 text-gray-500" />
                    <span>Humidity: {weather.humidity}%</span>
                  </div>
                  <div className="flex items-center">
                    <Wind className="h-5 w-5 mr-2 text-gray-500" />
                    <span>Wind: {weather.windSpeed} km/h</span>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* 7-Day Forecast */}
        <h2 className="text-xl font-semibold mb-4">7-Day Forecast</h2>
        <div className="mb-8">
          <Card className="text-center">
            <CardContent className="py-4">
              <p className="text-gray-600">7-day forecast is not available in the current API plan.</p>
            </CardContent>
          </Card>
        </div>

        {/* Weather Alerts */}
        <div className="mt-8">
          <h2 className="text-xl font-semibold mb-4">Weather Alerts</h2>
          {alerts.length === 0 && (
            <Card className="bg-agri-yellow bg-opacity-10 border border-agri-yellow mb-4">
              <CardContent>
                <p className="text-agri-brown">No weather alerts at this time.</p>
              </CardContent>
            </Card>
          )}
          {alerts.map((alert, idx) => (
            <Card key={idx} className="bg-agri-yellow bg-opacity-10 border border-agri-yellow mb-4">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center">
                  <CloudRain className="h-5 w-5 mr-2 text-agri-brown" />
                  {alert.type} Alert
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-agri-brown">{alert.message}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Weather Notifications Section */}
        <div className="mt-8">
          <h2 className="text-xl font-semibold mb-4">Weather Notifications</h2>
          {notifications.length === 0 ? (
            <Card className="text-center mb-4">
              <CardContent className="py-4">
                <p className="text-gray-600">No weather notifications yet. Click 'Send Daily Weather Report' to generate one.</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {notifications.map((n) => (
                <Card key={n.id} className="relative border-blue-400">
                  <Button
                    size="icon"
                    variant="ghost"
                    className="absolute top-2 right-2"
                    onClick={() => handleDismissNotification(n.id)}
                    aria-label="Dismiss notification"
                  >
                    <X className="h-4 w-4 text-gray-400" />
                  </Button>
                  <CardContent className="py-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-gray-500">{n.time}</span>
                    </div>
                    <div className="text-gray-800 whitespace-pre-line">{n.report}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Farming Recommendations */}
        <div className="mt-8">
          <h2 className="text-xl font-semibold mb-4">Farming Recommendations</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Crop Protection</CardTitle>
              </CardHeader>
              <CardContent>
                <p>With upcoming rain, ensure adequate drainage in fields to prevent waterlogging. 
                Consider applying fungicide to prevent disease spread in humid conditions.</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Irrigation Planning</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Due to expected rainfall, you can skip irrigation for the next 3-4 days. 
                This can save water resources and prevent over-saturation of soil.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Weather;
