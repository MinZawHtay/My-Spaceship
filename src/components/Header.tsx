/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Menu, X, Orbit, Search, Compass, Grid } from 'lucide-react';

interface HeaderProps {
  onOpenLaunch: () => void;
  onNavigateSection: (sectionId: string) => void;
}

export default function Header({ onOpenLaunch, onNavigateSection }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState('');

  // Update clock in real-time
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.getUTCHours().toString().padStart(2, '0') + ':' + 
                     now.getUTCMinutes().toString().padStart(2, '0') + ':' + 
                     now.getUTCSeconds().toString().padStart(2, '0') + ' UTC');
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const navItems = [
    { label: 'Home', id: 'home' },
    { label: 'Services', id: 'services' },
    { label: 'Works', id: 'works' },
    { label: 'About', id: 'about' },
    { label: 'Contact', id: 'contact' },
  ];

  return (
    <header className="absolute top-0 left-0 w-full z-40 bg-transparent px-6 py-6 md:px-12 md:py-8 border-none selection:bg-blue-500 selection:text-white">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Left Side: Radiating Spacecraft Starburst Emblem (Logo on left) */}
        <div className="flex items-center select-none cursor-pointer" onClick={() => onNavigateSection('home')}>
          <div className="relative flex items-center justify-center w-10 h-10 group">
            {/* Spinning outward radiating spokes */}
            <svg viewBox="0 0 100 100" className="w-9 h-9 text-white opacity-95 group-hover:scale-105 transition-transform duration-500 animate-[spin_50s_linear_infinite]">
              {Array.from({ length: 20 }).map((_, i) => {
                const angle = (i * 360) / 20;
                return (
                  <line
                    key={i}
                    x1={50 + 20 * Math.cos((angle * Math.PI) / 180)}
                    y1={50 + 20 * Math.sin((angle * Math.PI) / 180)}
                    x2={50 + 38 * Math.cos((angle * Math.PI) / 180)}
                    y2={50 + 38 * Math.sin((angle * Math.PI) / 180)}
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    className="opacity-90 group-hover:stroke-blue-400 transition-colors"
                  />
                );
              })}
            </svg>
            {/* Inner circling dotted ring */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <svg viewBox="0 0 100 100" className="w-5 h-5 text-blue-500/80 animate-[spin_10s_linear_infinite_reverse]">
                <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="6,8" />
              </svg>
            </div>
            {/* Center Core dot */}
            <div className="absolute w-2 h-2 rounded-full bg-white group-hover:bg-blue-400 shadow-md transition-colors"></div>
          </div>
        </div>

        {/* Center: Desktop Nav Menu (options in the middle) */}
        <nav className="hidden lg:flex items-center space-x-2">
          {navItems.map(item => (
            <button
              key={item.id}
              id={`nav-link-${item.id}`}
              onClick={() => onNavigateSection(item.id)}
              className="text-[11px] font-sans tracking-widest uppercase text-zinc-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/10 backdrop-blur-sm px-4 py-2 rounded-full transition-all duration-200 focus:outline-none cursor-pointer font-semibold relative group"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right Side: Navigation menu controls (All 3 helper icons removed, pure blue Launch Control only) */}
        <div className="flex items-center space-x-3 md:space-x-4">
          {/* Launch Control trigger */}
          <button
            id="launch-control-header-btn"
            onClick={onOpenLaunch}
            className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white text-[11px] font-mono font-bold tracking-widest uppercase rounded-full shadow-lg shadow-blue-500/10 hover:shadow-blue-500/20 active:translate-y-0.5 transition-all cursor-pointer"
          >
            Launch Control
          </button>

          {/* Mobile menu trigger for left hand side when screen is small (placed on the right on mobile) */}
          <div className="lg:hidden">
            <button
              id="mobile-nav-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-900/60 rounded-full transition-all focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div id="mobile-nav-drawer" className="absolute top-20 left-0 w-full bg-black/95 border-b border-zinc-800 p-6 flex flex-col space-y-4 lg:hidden backdrop-blur-md animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="grid grid-cols-2 gap-4">
            {navItems.map(item => (
              <button
                key={item.id}
                id={`nav-link-mobile-${item.id}`}
                onClick={() => {
                  onNavigateSection(item.id);
                  setMobileMenuOpen(false);
                }}
                className="p-3 text-left bg-zinc-950 border border-zinc-900 hover:border-zinc-800 rounded-xl text-xs font-sans tracking-widest uppercase text-zinc-300 hover:text-white transition-all focus:outline-none"
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="pt-4 border-t border-zinc-900 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
              <span className="text-[11px] font-mono text-zinc-400">TELEMETRY LINK SECURE</span>
            </div>
            <div className="px-3 py-1.5 bg-zinc-900 border border-zinc-800 rounded-lg text-center font-mono text-xs text-zinc-300">
              System Time: {currentTime}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
