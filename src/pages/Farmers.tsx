import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_CONFIG } from '@/config/api';

interface Farmer {
  _id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  region: string;
  state: string;
  isVerified: boolean;
}

const Farmers: React.FC = () => {
  const navigate = useNavigate();
  const [farmers, setFarmers] = useState<Farmer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchFarmers();
  }, []);

  const fetchFarmers = async () => {
    try {
      const response = await fetch(`${API_CONFIG.BACKEND_API_URL}/api/farmers`);
      if (!response.ok) {
        throw new Error('Failed to fetch farmers');
      }
      const data = await response.json();
      setFarmers(data);
    } catch (err) {
      setError('Failed to load farmers. Please try again later.');
      console.error('Error fetching farmers:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleViewDetails = (farmerId: string) => {
    navigate(`/farmer/${farmerId}`);
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading farmers...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Farmers</h1>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {farmers.map((farmer) => (
          <div key={farmer._id} className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-2">{farmer.name}</h2>
            <div className="space-y-2 text-gray-600">
              <p><span className="font-medium">Email:</span> {farmer.email}</p>
              <p><span className="font-medium">Phone:</span> {farmer.phone}</p>
              <p><span className="font-medium">Location:</span> {farmer.region}, {farmer.state}</p>
              <p>
                <span className="font-medium">Status:</span>{' '}
                <span className={`px-2 py-1 rounded-full text-sm ${
                  farmer.isVerified ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {farmer.isVerified ? 'Verified' : 'Pending Verification'}
                </span>
              </p>
            </div>
            <button
              onClick={() => handleViewDetails(farmer._id)}
              className="mt-4 bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
            >
              View Details
            </button>
          </div>
        ))}
      </div>

      {farmers.length === 0 && !loading && (
        <div className="text-center py-8">
          <p className="text-gray-600">No farmers found.</p>
        </div>
      )}
    </div>
  );
};

export default Farmers; 