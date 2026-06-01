/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Map, Sparkles, Orbit, Compass, Check, AlertCircle } from 'lucide-react';
import { ORBIT_PRESETS } from '../data';
import { OrbitConfig, PartnerConfig } from '../types';

interface TelemetryCardsProps {
  onSelectOrbit: (orbit: OrbitConfig) => void;
  selectedOrbit: OrbitConfig;
  hoveredPartner: PartnerConfig | null;
}

export default function TelemetryCards({ onSelectOrbit, selectedOrbit, hoveredPartner }: TelemetryCardsProps) {
  return (
    <div id="telemetry-panel" className="lg:col-span-5 flex flex-col justify-between py-4 lg:py-6 relative z-10 selection:bg-blue-600 selection:text-white space-y-6">
      
      {/* Small Sidebar metadata category from the image */}
      <div className="flex justify-between items-center text-[10px] font-mono tracking-widest text-zinc-500 uppercase font-semibold">
        <span>ASTRONAUTICAL CORE</span>
        <div className="flex gap-3">
          <span className="hover:text-white transition-colors duration-200">MISSIONS</span>
          <span>/</span>
          <span className="hover:text-white transition-colors duration-200">ORBITAL</span>
          <span>/</span>
          <span className="hover:text-white transition-colors duration-200">DEEP SPACE</span>
          <span>/</span>
          <span className="hover:text-white transition-colors duration-200">LUNAR</span>
        </div>
      </div>

      {/* Card 3: Interactive Visualizer & Orbital Coordinates (Middle/Main focus) */}
      <div id="orbital-simulator-card" className="bg-zinc-950/60 border border-zinc-900 p-5 rounded-3xl relative h-[280px] flex flex-col justify-between overflow-hidden">
        {/* Absolute Background Orbit SVG Ring Indicator */}
        <div className="absolute right-[-44px] top-[-10px] w-56 h-56 pointer-events-none select-none opacity-40">
          <svg viewBox="0 0 100 100" className="w-full h-full text-zinc-900">
            {/* Earth representation */}
            <circle cx="50" cy="50" r="16" fill="#000" stroke="#222" strokeWidth="1" />
            
            {/* LEO Ring */}
            <circle
              cx="50"
              cy="50"
              r="28"
              fill="none"
              stroke={selectedOrbit.id === 'LEO' ? '#2563eb' : '#222'}
              strokeWidth={selectedOrbit.id === 'LEO' ? '1.5' : '1'}
              strokeDasharray={selectedOrbit.id === 'LEO' ? '2,2' : '4,4'}
              className="transition-all duration-300"
            />
            {/* LEO Satellite Dot */}
            <circle cx="50" cy="22" r="2.5" fill={selectedOrbit.id === 'LEO' ? '#60a5fa' : '#333'} />

            {/* MEO Ring */}
            <circle
              cx="50"
              cy="50"
              r="38"
              fill="none"
              stroke={selectedOrbit.id === 'MEO' ? '#2563eb' : '#222'}
              strokeWidth={selectedOrbit.id === 'MEO' ? '1.5' : '1'}
              strokeDasharray={selectedOrbit.id === 'MEO' ? '2,2' : '4,4'}
              className="transition-all duration-300"
            />
            {/* MEO Satellite Dot */}
            <circle cx="50" cy="12" r="2.5" fill={selectedOrbit.id === 'MEO' ? '#60a5fa' : '#333'} />

            {/* GSO Ring */}
            <circle
              cx="50"
              cy="50"
              r="46"
              fill="none"
              stroke={selectedOrbit.id === 'GSO' ? '#2563eb' : '#111'}
              strokeWidth={selectedOrbit.id === 'GSO' ? '1.5' : '1'}
              strokeDasharray={selectedOrbit.id === 'GSO' ? '1,1' : '4,4'}
              className="transition-all duration-300"
            />
            {/* GSO Satellite Dot */}
            <circle cx="50" cy="4" r="2" fill={selectedOrbit.id === 'GSO' ? '#60a5fa' : '#222'} />
          </svg>
        </div>

        {/* Content of Orbital Coordinates Selector */}
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] font-mono tracking-wider font-bold text-zinc-500 uppercase flex items-center gap-1.5">
              <Orbit className="w-3.5 h-3.5 text-blue-400" /> Trajectory Preset Telemetry
            </span>
            <div className="flex space-x-1.5">
              {ORBIT_PRESETS.map(preset => (
                <button
                   key={preset.id}
                   id={`preset-btn-${preset.id}`}
                   onClick={() => onSelectOrbit(preset)}
                   className={`px-2 py-0.5 rounded text-[9px] font-mono font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                    selectedOrbit.id === preset.id
                      ? 'bg-blue-600 text-white font-extrabold shadow-sm shadow-blue-500/20'
                      : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-805'
                  }`}
                >
                  {preset.id}
                </button>
              ))}
            </div>
          </div>

          <h3 className="text-base font-space font-medium text-white mb-1.5">
            {selectedOrbit.name}
          </h3>
          <p className="text-xs text-zinc-400 font-sans max-w-[280px] leading-relaxed">
            {selectedOrbit.description}
          </p>
        </div>

        {/* Technical Coordinate Stats layout matching the references */}
        <div className="relative z-10 border-t border-zinc-900 pt-3">
          <div className="grid grid-cols-4 gap-1">
            <div>
              <span className="text-[9px] font-mono text-zinc-500 uppercase block">Altitude</span>
              <span className="text-xs font-mono font-medium text-white mt-0.5">{selectedOrbit.altitude}</span>
            </div>
            <div>
              <span className="text-[9px] font-mono text-zinc-500 uppercase block">Orbital speed</span>
              <span className="text-xs font-mono font-medium text-white mt-0.5">{selectedOrbit.speed}</span>
            </div>
            <div>
              <span className="text-[9px] font-mono text-zinc-500 uppercase block">Rotation Period</span>
              <span className="text-xs font-mono font-medium text-white mt-0.5">{selectedOrbit.period}</span>
            </div>
            <div>
              <span className="text-[9px] font-mono text-zinc-500 uppercase block">Inclination</span>
              <span className="text-xs font-mono font-medium text-blue-400 mt-0.5">{selectedOrbit.inclination}</span>
            </div>
          </div>
        </div>

        {/* Hover Partner Stats Indicator Panel (Dynamically overlaying simulator card when hovered) */}
        <AnimatePresence>
          {hoveredPartner && (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="absolute inset-0 z-20 bg-black/95 p-5 rounded-3xl flex flex-col justify-between border border-blue-500/30"
            >
              <div>
                <span className="text-[10px] font-mono text-blue-400 tracking-wider font-semibold">CLIENT TELEMETRY UNLOCKED:</span>
                <h4 className="text-lg font-space font-medium text-white uppercase tracking-tight mt-1">{hoveredPartner.name}</h4>
                <p className="text-xs text-zinc-400 mt-2 font-sans">
                  Assigned Launch Segment Vector: <span className="font-mono text-white font-semibold">9024-X4A</span>
                </p>
                <div className="grid grid-cols-2 gap-4 mt-4">
                  <div className="bg-zinc-900/50 p-2.5 rounded-xl border border-zinc-900 text-left">
                    <span className="text-[9px] font-mono text-zinc-500 uppercase">Mass Lodged</span>
                    <span className="text-xs font-mono font-medium text-white block mt-0.5">{hoveredPartner.payloadMass}</span>
                  </div>
                  <div className="bg-zinc-900/50 p-2.5 rounded-xl border border-zinc-900 text-left">
                    <span className="text-[9px] font-mono text-zinc-500 uppercase">Total Launches</span>
                    <span className="text-xs font-mono font-medium text-white block mt-0.5">{hoveredPartner.missions} missions</span>
                  </div>
                </div>
              </div>
              <div className="text-[9px] font-mono text-zinc-500 hover:text-zinc-400 select-none pb-1">
                Release hover to resume standard trajectory visualization.
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Stats Cards Section (Positioned slightly lower) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* Card 1: 400+ Stats Widget */}
        <div id="stats-card-deployed" className="bg-white/5 backdrop-blur-sm border border-white/5 hover:border-white/10 hover:bg-white/10 px-4 py-3 rounded-2xl transition-all duration-300 relative group flex flex-col justify-between h-[82px] overflow-hidden">
          <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-blue-500/20 to-blue-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div className="flex justify-between items-center">
            <div className="text-3xl font-space font-semibold text-white tracking-tight">400+</div>
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>
          </div>

          <div className="flex items-center justify-between pt-1 border-t border-white/5 mt-1">
            <span className="text-[8px] font-mono text-zinc-500">UPTIME: 99.98%</span>
            <span className="text-[9px] hover:text-blue-400 text-zinc-400 font-mono transition-colors cursor-pointer flex items-center gap-1">
              Ref logs →
            </span>
          </div>
        </div>

        {/* Card 2: 230+ Spaceflight Tests Widget */}
        <div id="stats-card-tests" className="bg-white/5 backdrop-blur-sm border border-white/5 hover:border-white/10 hover:bg-white/10 px-4 py-3 rounded-2xl transition-all duration-300 relative group flex flex-col justify-between h-[82px] overflow-hidden">
          <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-blue-500/20 to-cyan-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div className="flex justify-between items-center">
            <div className="text-3xl font-space font-semibold text-white tracking-tight">230+</div>
            <span className="text-[8px] font-mono text-blue-400 font-semibold uppercase bg-blue-950/30 px-1.5 py-0.5 rounded border border-blue-900/40">HOT FIRE</span>
          </div>

          <div className="flex items-center justify-between pt-1 border-t border-white/5 mt-1">
            <span className="text-[8px] font-mono text-zinc-500">THRUST: 540 MN</span>
            <span className="text-[9px] hover:text-blue-400 text-zinc-400 font-mono transition-colors cursor-pointer flex items-center gap-1">
              Specs data →
            </span>
          </div>
        </div>

      </div>

    </div>
  );
}
