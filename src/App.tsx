import React, { useState, useEffect } from 'react';
import LoginPage from './components/LoginPage';
import Dashboard from './components/Dashboard';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    try {
      const storedSession = localStorage.getItem('securebank_session');
      if (storedSession) {
        const sessionData = JSON.parse(storedSession);
        const sessionAge = Date.now() - sessionData.timestamp;

        if (sessionData.role && sessionAge < 24 * 60 * 60 * 1000) {
          setUserRole(sessionData.role);
          setIsLoggedIn(true);
        } else {
          localStorage.removeItem('securebank_session');
        }
      }
    } catch {
      localStorage.removeItem('securebank_session');
    }
    setIsLoading(false);
  };

  const handleLogin = (role: string) => {
    localStorage.setItem(
      'securebank_session',
      JSON.stringify({ role, timestamp: Date.now() })
    );
    setUserRole(role);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('securebank_session');
    setIsLoggedIn(false);
    setUserRole('');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 via-blue-800 to-green-800">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
          <p className="text-white">Loading SecureBank AI...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-green-800 flex items-center justify-center">
      {isLoggedIn ? (
        <Dashboard userRole={userRole} onLogout={handleLogout} />
      ) : (
        <LoginPage onLogin={handleLogin} />
      )}
    </div>
  );
}