import React, { useState, useEffect } from 'react';
import { WifiOff } from 'lucide-react';

const OfflineBanner = () => {
  const [isOffline, setIsOffline] = useState(!navigator.onLine);

  useEffect(() => {
    const handleOffline = () => setIsOffline(true);
    const handleOnline = () => setIsOffline(false);
    
    window.addEventListener('offline', handleOffline);
    window.addEventListener('online', handleOnline);
    
    return () => {
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('online', handleOnline);
    };
  }, []);

  if (!isOffline) return null;

  return (
    <div className="fixed top-0 left-0 right-0 bg-rose-600 text-white text-center py-2 px-4 z-[300] flex items-center justify-center space-x-2 text-sm font-bold animate-in slide-in-from-top-2 duration-300">
      <WifiOff size={16} />
      <span>You're offline. Some features may not work.</span>
    </div>
  );
};

export default OfflineBanner;
