import { API_CONFIG } from '../config/api';

export async function registerUser(data: {
  email: string;
  phone: string;
  password: string;
  role: string;
}) {
  // Choose endpoint based on role
  let endpoint = '/api/buyers';
  if (data.role === 'seller') endpoint = '/api/sellers';
  if (data.role === 'farmer') endpoint = '/api/farmers';

  const response = await fetch(`${API_CONFIG.BACKEND_API_URL}${endpoint}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    throw new Error('Failed to register user');
  }
  return response.json();
}

export async function getSellers() {
  const response = await fetch(`${API_CONFIG.BACKEND_API_URL}/sellers`);
  if (!response.ok) {
    throw new Error('Failed to fetch sellers');
  }
  return response.json();
} 