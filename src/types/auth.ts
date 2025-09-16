export type User = {
  id: string;
  email: string;
  username: string;
  role: 'customer' | 'seller' | 'farmer';
  isAuthenticated: boolean;
};
