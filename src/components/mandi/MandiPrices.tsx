import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { getMandiPrices, getMSPPrices, MarketPrice } from '../../services/mandiService';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { toast } from 'sonner';

const INDIAN_STATES = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Andaman and Nicobar Islands",
  "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi",
  "Jammu and Kashmir",
  "Ladakh",
  "Lakshadweep",
  "Puducherry"
];

export function MandiPrices() {
  const [prices, setPrices] = useState<MarketPrice[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [state, setState] = useState(() => localStorage.getItem('user_state') || 'Delhi');
  const [commodity, setCommodity] = useState('');
  const [region, setRegion] = useState(() => localStorage.getItem('user_region') || '');
  const [showProfileForm, setShowProfileForm] = useState(() => !localStorage.getItem('user_state') || !localStorage.getItem('user_region'));

  // Save state/region to localStorage when changed
  useEffect(() => {
    if (state) localStorage.setItem('user_state', state);
  }, [state]);
  useEffect(() => {
    if (region) localStorage.setItem('user_region', region);
  }, [region]);

  // Notification helper
  const addNotification = (message: string) => {
    const newNotification = {
      id: Date.now(),
      report: message,
      time: new Date().toLocaleTimeString(),
    };
    const stored = localStorage.getItem('weather_notifications');
    const arr = stored ? JSON.parse(stored) : [];
    localStorage.setItem('weather_notifications', JSON.stringify([newNotification, ...arr]));
  };

  useEffect(() => {
    async function fetchPrices() {
      try {
        setLoading(true);
        console.log('Fetching mandi prices for:', state, commodity);
        const data = await getMandiPrices(state, commodity);
        console.log('Fetched mandi prices:', data);
        setPrices(data);
        // Compare with previous prices for alerts
        const prevKey = `mandi_prices_${state}_${region}`;
        const prev = localStorage.getItem(prevKey);
        if (prev) {
          const prevPrices: MarketPrice[] = JSON.parse(prev);
          data.forEach((price) => {
            const prevPrice = prevPrices.find(p => p.cropName === price.cropName && p.region === price.region);
            if (prevPrice) {
              const diff = price.price - prevPrice.price;
              const percent = (diff / prevPrice.price) * 100;
              if (Math.abs(percent) >= 5) {
                addNotification(
                  `Mandi Price Alert for ${price.cropName} in ${price.region}: Price changed by ${percent > 0 ? '+' : ''}${percent.toFixed(2)}% to ₹${price.price.toFixed(2)}.`
                );
                toast(
                  `Mandi Price Alert: ${price.cropName} in ${price.region} changed by ${percent > 0 ? '+' : ''}${percent.toFixed(2)}% to ₹${price.price.toFixed(2)}`
                );
              }
            }
          });
        }
        localStorage.setItem(prevKey, JSON.stringify(data));
      } catch (err: any) {
        setError('Failed to fetch mandi prices');
        console.error('Error fetching mandi prices:', err);
        setError(err?.message || 'Failed to fetch mandi prices');
      } finally {
        setLoading(false);
      }
    }
    if (state && region) fetchPrices();
  }, [state, commodity, region]);

  // Profile form for state/region
  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (state && region) {
      setShowProfileForm(false);
      localStorage.setItem('user_state', state);
      localStorage.setItem('user_region', region);
    }
  };

  if (showProfileForm) {
    return (
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Set Your Location</CardTitle>
          <CardDescription>To receive mandi price alerts, please select your state and enter your region (district/city).</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleProfileSubmit} className="flex flex-col gap-4 max-w-md">
            <div>
              <label className="block mb-1 font-medium">State</label>
              <Select value={state} onValueChange={setState}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select state" />
                </SelectTrigger>
                <SelectContent>
                  {INDIAN_STATES.map((s) => (
                    <SelectItem key={s} value={s}>{s}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="block mb-1 font-medium">Region (District/City)</label>
              <Input
                placeholder="Enter your region"
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="w-full"
                required
              />
            </div>
            <button type="submit" className="bg-agri-green text-white px-4 py-2 rounded hover:bg-agri-green-dark">Save</button>
          </form>
        </CardContent>
      </Card>
    );
  }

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

  if (error) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="text-red-500">{error}</div>
          {/* Debug: Show error details if available */}
          <div className="text-xs text-gray-500 mt-2">Check the browser console for more details.</div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Mandi Prices</CardTitle>
        <CardDescription>Current market prices for agricultural commodities</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex gap-4 mb-4">
          <Select value={state} onValueChange={setState}>
            <SelectTrigger className="w-[220px]">
              <SelectValue placeholder="Select state" />
            </SelectTrigger>
            <SelectContent>
              {INDIAN_STATES.map((s) => (
                <SelectItem key={s} value={s}>{s}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Input
            placeholder="Search commodity..."
            value={commodity}
            onChange={(e) => setCommodity(e.target.value)}
            className="w-[200px]"
          />
        </div>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Commodity</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Unit</TableHead>
              <TableHead>Region</TableHead>
              <TableHead>MSP</TableHead>
              <TableHead>Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {prices.map((price) => (
              <TableRow key={price.id || `${price.cropName}-${price.region}`}>
                <TableCell>{price.cropName}</TableCell>
                <TableCell>₹{price.price.toFixed(2)}</TableCell>
                <TableCell>{price.unit}</TableCell>
                <TableCell>{price.region}</TableCell>
                <TableCell>
                  {price.msp ? `₹${price.msp.toFixed(2)}` : '-'}
                </TableCell>
                <TableCell>
                  {new Date(price.date).toLocaleDateString()}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
} 