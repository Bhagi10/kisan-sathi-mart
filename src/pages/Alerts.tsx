import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Bell, AlertTriangle, CloudRain, Thermometer, CloudSun, Bug } from "lucide-react";

// Mock data for alerts
const mockAlerts = [
  {
    id: 1,
    type: "weather",
    title: "Heavy Rainfall Alert",
    description: "Heavy rainfall expected in your region in the next 48 hours. Consider delaying any planned seeding or fertilizer applications.",
    date: "2025-04-26T08:30:00",
    severity: "high",
    icon: <CloudRain className="h-5 w-5" />,
  },
  {
    id: 2,
    type: "weather",
    title: "High Temperature Warning",
    description: "Temperatures expected to rise above 40°C in the next week. Ensure adequate irrigation for your crops.",
    date: "2025-04-26T10:15:00",
    severity: "medium",
    icon: <Thermometer className="h-5 w-5" />,
  },
  {
    id: 3,
    type: "pest",
    title: "Pest Outbreak Alert",
    description: "Reports of aphid infestations in your district. Inspect your wheat crops carefully and consider preventive measures.",
    date: "2025-04-25T16:45:00",
    severity: "medium",
    icon: <Bug className="h-5 w-5" />,
  },
  {
    id: 4,
    type: "market",
    title: "Price Drop Alert",
    description: "Wheat prices have dropped by 8% in the last week. Consider holding your stock if possible.",
    date: "2025-04-24T14:20:00",
    severity: "low",
    icon: <AlertTriangle className="h-5 w-5" />,
  },
  {
    id: 5,
    type: "seasonal",
    title: "Planting Season Reminder",
    description: "Optimal time for planting winter wheat is approaching. Prepare your fields within the next 2 weeks.",
    date: "2025-04-23T09:10:00",
    severity: "info",
    icon: <CloudSun className="h-5 w-5" />,
  }
];

const getAlertStyle = (severity: string) => {
  switch (severity) {
    case "high":
      return "border-red-500 bg-red-50 text-red-800";
    case "medium":
      return "border-orange-500 bg-orange-50 text-orange-800";
    case "low":
      return "border-yellow-500 bg-yellow-50 text-yellow-800";
    default:
      return "border-blue-500 bg-blue-50 text-blue-800";
  }
};

const Alerts = () => {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("all");
  const [notificationSettings, setNotificationSettings] = useState({
    sms: true,
    email: true,
    push: true,
    weather: true,
    market: true,
    pest: true,
    seasonal: true,
  });

  const filteredAlerts = activeTab === "all" 
    ? mockAlerts 
    : mockAlerts.filter(alert => alert.type === activeTab);

  const handleSaveSettings = () => {
    toast({
      title: "Settings Updated",
      description: "Your notification preferences have been saved.",
    });
  };

  const handleDismissAlert = (id: number) => {
    toast({
      title: "Alert Dismissed",
      description: "The alert has been marked as read and will be archived.",
    });
  };

  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { 
      month: 'short', 
      day: 'numeric', 
      hour: '2-digit', 
      minute: '2-digit' 
    };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  return (
    <div className="min-h-screen bg-white">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Farming Alerts</h1>
            <p className="mt-2 text-gray-600">Stay updated with important information for your farm</p>
          </div>
          <Button className="bg-agri-green hover:bg-agri-green-dark">
            <Bell className="h-4 w-4 mr-2" />
            Configure Notifications
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main alerts section */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader className="border-b">
                <Tabs defaultValue="all" onValueChange={setActiveTab} className="w-full">
                  <TabsList className="grid grid-cols-5 w-full">
                    <TabsTrigger value="all">All</TabsTrigger>
                    <TabsTrigger value="weather">Weather</TabsTrigger>
                    <TabsTrigger value="pest">Pests</TabsTrigger>
                    <TabsTrigger value="market">Market</TabsTrigger>
                    <TabsTrigger value="seasonal">Seasonal</TabsTrigger>
                  </TabsList>
                </Tabs>
              </CardHeader>
              <CardContent className="p-6">
                {filteredAlerts.length === 0 ? (
                  <div className="text-center py-8">
                    <Bell className="mx-auto h-12 w-12 text-gray-400" />
                    <h3 className="mt-2 text-lg font-medium text-gray-900">No alerts</h3>
                    <p className="mt-1 text-sm text-gray-500">You have no active alerts in this category.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {filteredAlerts.map((alert) => (
                      <Alert key={alert.id} className={`${getAlertStyle(alert.severity)} border-l-4`}>
                        <div className="flex justify-between items-start">
                          <div className="flex items-start">
                            <span className="mr-3">{alert.icon}</span>
                            <div>
                              <AlertTitle className="text-base font-semibold">{alert.title}</AlertTitle>
                              <AlertDescription className="text-sm mt-1">
                                {alert.description}
                              </AlertDescription>
                              <p className="text-xs mt-2 opacity-75">{formatDate(alert.date)}</p>
                            </div>
                          </div>
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            onClick={() => handleDismissAlert(alert.id)}
                            className="text-xs"
                          >
                            Dismiss
                          </Button>
                        </div>
                      </Alert>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Notification settings sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Notification Settings</CardTitle>
                <CardDescription>Configure how you want to receive alerts</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="space-y-3">
                    <h4 className="font-medium text-sm text-gray-700">Notification Methods</h4>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="sms" className="flex items-center">
                        <span>SMS Notifications</span>
                      </Label>
                      <Switch 
                        id="sms" 
                        checked={notificationSettings.sms}
                        onCheckedChange={(checked) => 
                          setNotificationSettings({...notificationSettings, sms: checked})
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="email" className="flex items-center">
                        <span>Email Notifications</span>
                      </Label>
                      <Switch 
                        id="email" 
                        checked={notificationSettings.email}
                        onCheckedChange={(checked) => 
                          setNotificationSettings({...notificationSettings, email: checked})
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="push" className="flex items-center">
                        <span>Push Notifications</span>
                      </Label>
                      <Switch 
                        id="push" 
                        checked={notificationSettings.push}
                        onCheckedChange={(checked) => 
                          setNotificationSettings({...notificationSettings, push: checked})
                        }
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <h4 className="font-medium text-sm text-gray-700">Alert Types</h4>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="weather-alerts" className="flex items-center">
                        <span>Weather Alerts</span>
                      </Label>
                      <Switch 
                        id="weather-alerts" 
                        checked={notificationSettings.weather}
                        onCheckedChange={(checked) => 
                          setNotificationSettings({...notificationSettings, weather: checked})
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="market-alerts" className="flex items-center">
                        <span>Market Price Alerts</span>
                      </Label>
                      <Switch 
                        id="market-alerts" 
                        checked={notificationSettings.market}
                        onCheckedChange={(checked) => 
                          setNotificationSettings({...notificationSettings, market: checked})
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="pest-alerts" className="flex items-center">
                        <span>Pest & Disease Alerts</span>
                      </Label>
                      <Switch 
                        id="pest-alerts" 
                        checked={notificationSettings.pest}
                        onCheckedChange={(checked) => 
                          setNotificationSettings({...notificationSettings, pest: checked})
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="seasonal-alerts" className="flex items-center">
                        <span>Seasonal Reminders</span>
                      </Label>
                      <Switch 
                        id="seasonal-alerts" 
                        checked={notificationSettings.seasonal}
                        onCheckedChange={(checked) => 
                          setNotificationSettings({...notificationSettings, seasonal: checked})
                        }
                      />
                    </div>
                  </div>

                  <div className="pt-3">
                    <div className="mb-4">
                      <Label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                        Update Phone Number for SMS
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="Enter phone number"
                      />
                    </div>
                    
                    <Button 
                      onClick={handleSaveSettings} 
                      className="w-full bg-agri-green hover:bg-agri-green-dark"
                    >
                      Save Settings
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Alerts;
