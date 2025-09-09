import React, { useEffect, useState } from 'react';
import Logo from './Logo';

interface LoadingScreenProps {
  onLoadingComplete: () => void;
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({ onLoadingComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => onLoadingComplete(), 500);
          return 100;
        }
        return prev + 1.8;
      });
    }, 40);

    return () => clearInterval(interval);
  }, [onLoadingComplete]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-[#0A0E1A] via-[#1A1F2E] to-[#0F1419] overflow-hidden">
      {/* Subtle liquid glass background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 -left-1/4 w-[600px] h-[600px] bg-gradient-to-r from-[#0061D8]/20 to-[#4F9EFF]/20 rounded-full blur-[80px] animate-pulse"></div>
        <div className="absolute bottom-1/3 -right-1/4 w-[700px] h-[700px] bg-gradient-to-l from-[#4F9EFF]/15 to-[#0061D8]/15 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>
      
      {/* Main content */}
      <div className="relative z-10 text-center">
        {/* Logo with elegant liquid glass */}
        <div className="mb-8">
          <div className="relative w-20 h-20 mx-auto">
            {/* Glass container */}
            <div className="absolute inset-0 bg-white/[0.08] backdrop-blur-xl border border-white/[0.12] rounded-2xl shadow-2xl">
              {/* Subtle glass overlays */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.1] via-transparent to-transparent rounded-2xl"></div>
              <div className="absolute inset-0 bg-gradient-to-tl from-[#4F9EFF]/8 via-transparent to-[#0061D8]/8 rounded-2xl"></div>
            </div>
            
            {/* Logo */}
            <div className="relative z-10 w-full h-full flex items-center justify-center">
              <Logo size="lg" className="w-12 h-12 text-white drop-shadow-lg" />
            </div>
          </div>
        </div>
        
        {/* Brand name with subtle gradient */}
        <h1 className="text-3xl font-light bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent mb-8 tracking-wider">
          E-SEARIS
        </h1>
        
        {/* Elegant liquid glass progress bar */}
        <div className="w-80 h-1 bg-white/[0.08] backdrop-blur-sm border border-white/[0.1] rounded-full mx-auto shadow-lg mb-4">
          <div 
            className="relative h-full bg-gradient-to-r from-[#0061D8] to-[#4F9EFF] rounded-full transition-all duration-500 ease-out shadow-lg"
            style={{ 
              width: `${progress}%`,
              boxShadow: '0 0 20px rgba(79, 158, 255, 0.4)'
            }}
          >
            {/* Subtle shimmer */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent rounded-full animate-pulse" style={{ animationDuration: '2s' }}></div>
          </div>
        </div>
        
        {/* Progress percentage - subtle */}
        <div className="text-sm font-light text-white/60 tracking-wider">
          {Math.round(progress)}%
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;