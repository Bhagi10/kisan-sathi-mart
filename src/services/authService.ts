import { API_CONFIG } from '../config/api';
import type { User } from '../types/auth';

export const signIn = async (email: string, password: string, role: string): Promise<User> => {
  try {
    const response = await fetch(`${API_CONFIG.BACKEND_API_URL}/api/auth/signin`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password, role }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Sign in failed');
    }

    const userData = await response.json();
    console.log('Sign in response:', userData);
    
    // Transform the response to match our User type
    const user: User = {
      id: userData._id,
      email: userData.email,
      username: userData.username || userData.email.split('@')[0],
      role: userData.role,
      isAuthenticated: true,
    };

    return user;
  } catch (error) {
    console.error('Sign in error:', error);
    throw error;
  }
}; 