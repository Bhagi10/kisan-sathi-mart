import { API_CONFIG } from '../config/api';
import { MarketPrice } from '../types';

export async function getMandiPrices(state: string, commodity?: string): Promise<MarketPrice[]> {
  try {
    let url = `${API_CONFIG.MANDI_API_URL}?api-key=${API_CONFIG.MANDI_API_KEY}&format=json&limit=100`;
    
    if (state) {
      url += `&filters[State]=${encodeURIComponent(state)}`;
    }
    
    if (commodity) {
      url += `&filters[Commodity]=${encodeURIComponent(commodity)}`;
    }

    // Debug: Log the constructed URL
    console.log('Mandi API URL:', url);

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error('Failed to fetch mandi prices');
    }

    const data = await response.json();
    
    // Map and sort by Arrival_Date descending
    const mapped = data.records.map((record: any) => ({
      id: record.Commodity_Code || `${record.Commodity}-${record.Market}-${record.Arrival_Date}`,
      cropName: record.Commodity,
      price: parseFloat(record.Modal_Price),
      unit: 'quintal', // The API does not provide unit, so we use a default
      region: `${record.Market}, ${record.District}, ${record.State}`,
      date: record.Arrival_Date ? new Date(record.Arrival_Date.split('/').reverse().join('-')) : new Date(),
      msp: undefined, // Not available in this dataset
      minPrice: record.Min_Price ? parseFloat(record.Min_Price) : undefined,
      maxPrice: record.Max_Price ? parseFloat(record.Max_Price) : undefined,
      variety: record.Variety,
      grade: record.Grade
    }));
    mapped.sort((a, b) => b.date.getTime() - a.date.getTime());
    return mapped;
  } catch (error) {
    console.error('Error fetching mandi prices:', error);
    throw error;
  }
}

export async function getMSPPrices(): Promise<MarketPrice[]> {
  try {
    const response = await fetch(
      `${API_CONFIG.MANDI_API_URL}?api-key=${API_CONFIG.MANDI_API_KEY}&format=json&filters[is_msp]=true`
    );

    if (!response.ok) {
      throw new Error('Failed to fetch MSP prices');
    }

    const data = await response.json();
    
    return data.records.map((record: any) => ({
      id: record.id,
      cropName: record.commodity,
      price: parseFloat(record.modal_price),
      unit: record.unit,
      region: `${record.district}, ${record.state}`,
      date: new Date(record.arrival_date),
      msp: parseFloat(record.msp),
    }));
  } catch (error) {
    console.error('Error fetching MSP prices:', error);
    throw error;
  }
} 