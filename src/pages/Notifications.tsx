import React, { useEffect, useState } from 'react';
import Footer from '@/components/Footer';
import { Card, CardContent, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { X, Bell, TrendingUp, TrendingDown, Info } from 'lucide-react';

interface Notification {
  id: number;
  report: string;
  time: string;
}

function parseMandiNotification(report: string) {
  // Example: "Mandi Price Alert for Wheat in Delhi: Price changed by +6.00% to ₹2000.00."
  const match = report.match(/for (.+) in (.+): Price changed by ([+-]?\d+\.\d+)% to ₹(\d+\.\d+)/);
  if (match) {
    const [, crop, region, percent, price] = match;
    return {
      crop,
      region,
      percent: parseFloat(percent),
      price: parseFloat(price),
    };
  }
  return null;
}

const Notifications = () => {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem('weather_notifications');
    if (stored) {
      setNotifications(JSON.parse(stored));
    }
  }, []);

  const handleDismiss = (id: number) => {
    const updated = notifications.filter((n) => n.id !== id);
    setNotifications(updated);
    localStorage.setItem('weather_notifications', JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen bg-white">
      <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center mb-8">
          <Bell className="h-6 w-6 text-agri-green mr-2" />
          <h1 className="text-2xl font-bold text-gray-900">Weather & Price Notifications</h1>
        </div>
        {notifications.length === 0 ? (
          <Card className="text-center mb-4">
            <CardContent className="py-4">
              <p className="text-gray-600">No notifications yet.</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {notifications.map((n) => {
              const mandi = parseMandiNotification(n.report);
              const isMandi = !!mandi;
              return (
                <Card key={n.id} className={`relative border-l-4 ${isMandi ? (mandi.percent > 0 ? 'border-green-500' : 'border-red-500') : 'border-blue-400'} shadow-sm bg-white`}> 
                  <Button
                    size="icon"
                    variant="ghost"
                    className="absolute top-2 right-2"
                    onClick={() => handleDismiss(n.id)}
                    aria-label="Dismiss notification"
                  >
                    <X className="h-4 w-4 text-gray-400" />
                  </Button>
                  <CardContent className="py-4 flex items-start gap-4">
                    <div className="pt-1">
                      {isMandi ? (
                        mandi.percent > 0 ? (
                          <TrendingUp className="h-6 w-6 text-green-600" />
                        ) : (
                          <TrendingDown className="h-6 w-6 text-red-600" />
                        )
                      ) : (
                        <Info className="h-6 w-6 text-blue-500" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm text-gray-500">{n.time}</span>
                        {isMandi && (
                          <span className={`font-semibold ${mandi.percent > 0 ? 'text-green-600' : 'text-red-600'}`}>{mandi.percent > 0 ? '+' : ''}{mandi.percent.toFixed(2)}%</span>
                        )}
                      </div>
                      <div className="text-gray-800 whitespace-pre-line">
                        {isMandi ? (
                          <>
                            <span className="font-medium">{mandi.crop}</span> in <span className="font-medium">{mandi.region}</span>:<br />
                            Price changed to <span className="font-bold">₹{mandi.price.toFixed(2)}</span>
                          </>
                        ) : (
                          n.report
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default Notifications; 