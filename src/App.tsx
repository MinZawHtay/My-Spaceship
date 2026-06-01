/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Compass, AlertCircle, Terminal, HelpCircle, Check, Sparkles } from 'lucide-react';
import Header from './components/Header';
import MainHero from './components/MainHero';
import TelemetryCards from './components/TelemetryCards';
import LaunchOverlay from './components/LaunchOverlay';
import { ORBIT_PRESETS } from './data';
import { OrbitConfig, PartnerConfig } from './types';

export default function App() {
  const [selectedOrbit, setSelectedOrbit] = useState<OrbitConfig>(ORBIT_PRESETS[0]);
  const [hoveredPartner, setHoveredPartner] = useState<PartnerConfig | null>(null);
  const [launchOverlayOpen, setLaunchOverlayOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Programmatically guarantee muted video autoplay is unblocked and loops reliably
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;
    
    const playVideo = () => {
      video.play().catch(err => {
        console.warn("Autoplay was prevented by browser security profile: ", err);
      });
    };

    playVideo();

    // Interaction fallback: play when user clicks/taps anywhere
    const handleInteraction = () => {
      playVideo();
      document.removeEventListener('click', handleInteraction);
      document.removeEventListener('touchstart', handleInteraction);
    };

    document.addEventListener('click', handleInteraction);
    document.addEventListener('touchstart', handleInteraction);

    return () => {
      document.removeEventListener('click', handleInteraction);
      document.removeEventListener('touchstart', handleInteraction);
    };
  }, []);
  
  // Notification Toast state for navigation routing action
  const [notification, setNotification] = useState<{ message: string; show: boolean }>({
    message: '',
    show: false,
  });

  const showNotification = (msg: string) => {
    setNotification({ message: msg, show: true });
    setTimeout(() => {
      setNotification(prev => ({ ...prev, show: false }));
    }, 4000);
  };

  // Nav routing logic
  const handleNavigate = (sectionId: string) => {
    switch (sectionId) {
      case 'home':
        showNotification('NAV-SYSTEM: Recalibrated telemetry focal vectors to Spacecraft launchpad locus.');
        break;
      case 'services':
        setSelectedOrbit(ORBIT_PRESETS[0]); // Force LEO selection
        showNotification('NAV-SYSTEM: Displaying orbital deployment capabilities. LEO Telemetry locked.');
        break;
      case 'works':
        setSelectedOrbit(ORBIT_PRESETS[1]); // Force MEO selection
        showNotification('NAV-SYSTEM: Loading completed satellite network vectors. MEO Telemetry locked.');
        break;
      case 'about':
        setSelectedOrbit(ORBIT_PRESETS[3]); // Force DEEP space preset
        showNotification('NAV-SYSTEM: Presenting our deep space exploration vectors.');
        break;
      case 'contact':
        showNotification('NAV-SYSTEM: Routing focus to Spacecraft Core team portal.');
        // Briefly scroll to telemetry panel container since contact email is removed
        document.getElementById('telemetry-panel')?.scrollIntoView({ behavior: 'smooth' });
        break;
      default:
        break;
    }
  };

  // CTA Learn More triggers
  const handleExploreTech = () => {
    // Cycle orbit preset to demonstrate interactive capabilities
    const currentIndex = ORBIT_PRESETS.findIndex(item => item.id === selectedOrbit.id);
    const nextIndex = (currentIndex + 1) % ORBIT_PRESETS.length;
    setSelectedOrbit(ORBIT_PRESETS[nextIndex]);
    showNotification(`SYSTEM CHECK: Cycling telemetry simulation. Now showing ${ORBIT_PRESETS[nextIndex].name}.`);
  };

  return (
    <div className="relative min-h-screen w-full bg-black text-zinc-100 font-sans overflow-x-hidden pt-28 lg:pt-36 select-none flex flex-col justify-between selection:bg-blue-600 selection:text-white">
      
      {/* Background Video (Muted, looping, full-screen native HTML5 file stream with bottom-cropping) */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none opacity-90 w-full h-full bg-black">
        <video
          ref={videoRef}
          src="https://res.cloudinary.com/depml2j9c/video/upload/Spaceship_video_1_v05tfq.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          crossOrigin="anonymous"
          className="w-[101vw] h-[106vh] min-h-[106vh] min-w-[101vw] object-cover pointer-events-none scale-[1.06] select-none origin-top"
        >
          <source src="https://res.cloudinary.com/depml2j9c/video/upload/Spaceship_video_1_v05tfq.mp4" type="video/mp4" />
        </video>
        {/* Ambient Dark Overlay for pristine typography readability */}
        <div className="absolute inset-0 bg-black/45 z-[1] pointer-events-none"></div>
      </div>
      
      {/* Structural guidelines helper lines (pure clean layout matching the reference) */}
      <div className="absolute inset-0 z-0 pointer-events-none flex justify-between max-w-7xl mx-auto px-6 md:px-12">
        <div className="w-[1px] h-full bg-zinc-950/40"></div>
        <div className="w-[1px] h-full bg-zinc-950/40 hidden md:block"></div>
        <div className="w-[1px] h-full bg-zinc-950/40 hidden lg:block"></div>
        <div className="w-[1px] h-full bg-zinc-950/40"></div>
      </div>

      {/* Header and top tools navigation bar */}
      <Header
        onOpenLaunch={() => setLaunchOverlayOpen(true)}
        onNavigateSection={handleNavigate}
      />

      {/* Main Layout Area - Grid structure exactly matching the reference representation */}
      <main className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 flex-1 flex flex-col justify-center py-6 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-stretch">
          
          {/* LEFT PANEL: Massive Typography copy & Partners */}
          <MainHero
            onOpenLaunch={() => setLaunchOverlayOpen(true)}
            onExploreTechnology={handleExploreTech}
            onActivePartnerChange={setHoveredPartner}
          />

          {/* RIGHT PANEL: Stats glass-cards & telemetry form widgets */}
          <TelemetryCards
            selectedOrbit={selectedOrbit}
            onSelectOrbit={setSelectedOrbit}
            hoveredPartner={hoveredPartner}
          />

        </div>
      </main>

      {/* Interactive Telemetry Notification Toast */}
      <AnimatePresence>
        {notification.show && (
          <motion.div
            initial={{ opacity: 0, y: 30, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 20, x: '-50%' }}
            className="fixed bottom-6 left-1/2 z-40 px-5 py-3.5 bg-zinc-950 border border-blue-500/30 text-white rounded-2xl flex items-center gap-3 shadow-2xl max-w-sm sm:max-w-md w-[calc(100%-32px)] backdrop-blur-md"
          >
            <div className="p-2 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
              <Terminal className="w-4 h-4 animate-pulse" />
            </div>
            <div>
              <span className="text-[10px] font-mono font-bold text-blue-400 block">SYSTEM CONSOLE</span>
              <p className="text-xs font-mono text-zinc-300 mt-0.5 leading-relaxed">{notification.message}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Launch Control center Overlay sequence */}
      <LaunchOverlay
        isOpen={launchOverlayOpen}
        onClose={() => setLaunchOverlayOpen(false)}
        defaultOrbitName={selectedOrbit.name}
      />

      {/* Bottom Legal footer layout */}
      <footer className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 pb-6 pt-4 flex flex-col sm:flex-row justify-between items-center text-[10px] font-mono text-zinc-600 gap-3 border-t border-zinc-950">
        <div>
          <span>© 2026 SPACE-X9 STUDIOS. ALL VEHICLE PARAMETERS REGISTERED WITH CAL POLY.</span>
        </div>
        <div className="flex gap-4">
          <span className="hover:text-zinc-400 transition-colors cursor-help flex items-center gap-1">
            <HelpCircle className="w-3.5 h-3.5" /> SECURE LAUNCH PROTOCOL v4.12
          </span>
        </div>
      </footer>

    </div>
  );
}
