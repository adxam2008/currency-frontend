'use client';

import { TrendingUp } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 text-white shadow-2xl animate-slide-down">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between">
          <div className="animate-fade-in">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-white/10 p-3 rounded-xl backdrop-blur-sm animate-bounce-in">
                <TrendingUp className="w-8 h-8" />
              </div>
              <h1 className="text-4xl font-bold tracking-tight">
                Currency Exchange
              </h1>
            </div>
            <p className="text-blue-100 ml-14 text-lg">
              Real-time exchange rates for Uzbekistan
            </p>
          </div>
          
          <div className="hidden md:flex items-center gap-4">
            <div className="text-right animate-pulse-slow">
              <p className="text-sm text-blue-200">Live Rates</p>
              <p className="text-2xl font-bold">💱</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}