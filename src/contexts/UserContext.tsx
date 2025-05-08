
import { createContext, useContext, useState, ReactNode } from 'react';

// Define user type
interface User {
  id: string;
  email: string;
  username?: string;
}

// Define context type
interface UserContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (email: string, username: string, password: string) => Promise<boolean>;
  logout: () => void;
}

// Create context with default values
const UserContext = createContext<UserContextType>({
  user: null,
  isLoading: false,
  login: async () => false,
  register: async () => false,
  logout: () => {},
});

// Create provider component
export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(() => {
    // Check localStorage for existing user data on initial load
    const storedUser = localStorage.getItem('user');
    return storedUser ? JSON.parse(storedUser) : null;
  });
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // Login function
  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    try {
      // In a real app, this would be an API call to validate credentials
      // For now we'll simulate it with a delay and simple validation
      await new Promise((resolve) => setTimeout(resolve, 1000));
      
      // Simple email/password validation (this is just for demo purposes)
      if (email && password.length >= 6) {
        const userData = {
          id: crypto.randomUUID(),
          email,
        };
        
        // Store user in state and localStorage
        setUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));
        return true;
      }
      return false;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  // Register function
  const register = async (email: string, username: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    try {
      // In a real app, this would be an API call to create a user
      // For now we'll simulate it with a delay
      await new Promise((resolve) => setTimeout(resolve, 1000));
      
      // Simple validation (this is just for demo purposes)
      if (email && username && password.length >= 6) {
        const userData = {
          id: crypto.randomUUID(),
          email,
          username,
        };
        
        // Store user in state and localStorage
        setUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));
        return true;
      }
      return false;
    } catch (error) {
      console.error('Registration error:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  // Logout function
  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  return (
    <UserContext.Provider value={{ user, isLoading, login, register, logout }}>
      {children}
    </UserContext.Provider>
  );
};

// Create a hook to use the user context
export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
