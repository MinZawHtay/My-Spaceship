/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Zap, Cpu, Radio, Database, Gauge, ArrowRight, ShieldCheck, Edit, Check, RefreshCw } from 'lucide-react';
import { PARTNERS_DATA } from '../data';
import { PartnerConfig } from '../types';

interface MainHeroProps {
  onOpenLaunch: () => void;
  onExploreTechnology: () => void;
  onActivePartnerChange: (partner: PartnerConfig | null) => void;
}

export default function MainHero({ onOpenLaunch, onExploreTechnology, onActivePartnerChange }: MainHeroProps) {
  const [headingInput, setHeadingInput] = useState('Building vessels that stand out');
  const [subheadingInput, setSubheadingInput] = useState('Advanced Aerospace Agency');
  const [descInput, setDescInput] = useState(
    "Based in San Francisco, we're an advanced aerospace engineering & orbital mechanics studio passionate about constructing extreme-velocity propulsion, cargo landers, and heavy-payload spacecraft."
  );
  
  const [isEditing, setIsEditing] = useState(false);
  const [hoveredPartner, setHoveredPartner] = useState<string | null>(null);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Zap': return <Zap className="w-3.5 h-3.5 text-blue-500" />;
      case 'Cpu': return <Cpu className="w-3.5 h-3.5 text-cyan-400" />;
      case 'Radio': return <Radio className="w-3.5 h-3.5 text-indigo-400" />;
      case 'Database': return <Database className="w-3.5 h-3.5 text-blue-400" />;
      case 'Gauge': return <Gauge className="w-3.5 h-3.5 text-blue-500" />;
      default: return <ShieldCheck className="w-3.5 h-3.5" />;
    }
  };

  const copyPresets = [
    {
      heading: 'Building vessels that stand out',
      sub: 'Advanced Aerospace Agency',
      desc: "Based in San Francisco, we're an advanced aerospace engineering & orbital mechanics studio passionate about constructing extreme-velocity propulsion, cargo landers, and heavy-payload spacecraft."
    },
    {
      heading: 'Engineering rockets that touch stars',
      sub: 'Deep Space Pioneers',
      desc: 'Formulating critical multi-stage liquid propellant systems, robotic interstellar lunar explorers, and habitat survival nodes for humanity\'s next epoch.'
    },
    {
      heading: 'Designing orbits with ultimate precision',
      sub: 'Precision Celestial Navigation',
      desc: 'Forming hyper-stable Keplerian paths, secure Lagrange point deployments, and orbital payload networks that bridge high-throughput broadband globally.'
    }
  ];

  const applyPreset = (index: number) => {
    setHeadingInput(copyPresets[index].heading);
    setSubheadingInput(copyPresets[index].sub);
    setDescInput(copyPresets[index].desc);
  };

  return (
    <div id="main-hero-panel" className="lg:col-span-7 flex flex-col justify-between py-4 lg:py-6 relative z-10 selection:bg-blue-600 selection:text-white">
      
      {/* Top Tagline with layout dash - Centered vertically in the available viewport space */}
      <div className="flex-1 flex flex-col justify-center space-y-5 lg:space-y-6">
        <div className="flex items-center gap-3">
          <span className="w-8 h-[1px] bg-blue-500"></span>
          <motion.p 
            id="hero-tagline-sub"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xs font-mono font-medium tracking-widest text-white uppercase"
          >
            {subheadingInput}
          </motion.p>
          
          {/* Subtle Live Badge */}
          <span className="flex items-center gap-1.5 px-2 py-0.5 bg-zinc-900 border border-zinc-800 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>
            <span className="text-[9px] font-mono font-bold text-white uppercase tracking-widest">ASTRONAUTICAL DIV</span>
          </span>
        </div>

        {/* Hero Huge Heading */}
        <div className="relative group">
          <AnimatePresence mode="wait">
            <motion.h1
              key={headingInput}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="text-4xl sm:text-5xl md:text-[52px] font-space font-medium tracking-tight text-white leading-[1.12] max-w-2xl select-text"
            >
              {headingInput}
            </motion.h1>
          </AnimatePresence>

          {/* Quick Copy Customizer Trigger */}
          <button
            id="customize-copy-btn"
            onClick={() => setIsEditing(!isEditing)}
            className="absolute -top-3 -right-3 p-1.5 rounded-lg bg-zinc-950/90 border border-zinc-800 hover:border-blue-600 text-zinc-400 hover:text-blue-400 transition-all opacity-0 group-hover:opacity-100 shadow-xl focus:outline-none cursor-pointer"
            title="Edit website copy presets on mock layout"
          >
            {isEditing ? <Check className="w-3.5 h-3.5" /> : <Edit className="w-3.5 h-3.5" />}
          </button>
        </div>

        {/* Dynamic Editor Panel if activated */}
        <AnimatePresence>
          {isEditing && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-zinc-950 border border-zinc-800 p-4 rounded-xl space-y-3 overflow-hidden text-xs max-w-xl"
            >
              <div className="flex justify-between items-center">
                <span className="font-mono text-zinc-400 font-bold uppercase tracking-widest">Layout copy customizer</span>
                <span className="text-[10px] text-zinc-500">Edit directly or load aerospace telemetry:</span>
              </div>
              
              <div className="grid grid-cols-1 gap-2">
                <input
                  type="text"
                  value={headingInput}
                  onChange={e => setHeadingInput(e.target.value)}
                  placeholder="Primary Heading"
                  className="w-full bg-zinc-900 border border-zinc-800 rounded px-2.5 py-1.5 text-white font-sans focus:outline-none focus:border-blue-500"
                />
                <input
                  type="text"
                  value={subheadingInput}
                  onChange={e => setSubheadingInput(e.target.value)}
                  placeholder="Subheading / Branch"
                  className="w-full bg-zinc-900 border border-zinc-800 rounded px-2.5 py-1.5 text-white font-mono focus:outline-none focus:border-blue-500"
                />
                <textarea
                  value={descInput}
                  onChange={e => setDescInput(e.target.value)}
                  placeholder="Description paragraph"
                  rows={2}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded px-2.5 py-1.5 text-white font-sans focus:outline-none focus:border-blue-500 resize-none"
                />
              </div>

              <div className="flex flex-wrap gap-1.5 pt-1.5 border-t border-zinc-900">
                {copyPresets.map((preset, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => applyPreset(idx)}
                    className="px-2 py-1 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-white rounded text-[10px] font-mono uppercase tracking-wide transition-all cursor-pointer"
                  >
                    Preset {idx + 1}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Subtitle / Description Paragraph */}
        <AnimatePresence mode="wait">
          <motion.p
            key={descInput}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-white text-sm md:text-base leading-relaxed max-w-xl font-sans"
          >
            {descInput}
          </motion.p>
        </AnimatePresence>

        {/* Buttons / CTA Section with visual ambient gradient backdrop for high contrast over elements */}
        <div className="flex flex-wrap items-center gap-4 pt-6 relative">
          <div className="absolute -inset-10 bg-gradient-to-r from-blue-600/15 via-cyan-500/10 to-transparent blur-3xl pointer-events-none -z-10 rounded-full" />
          
          <button
            id="initiate-launch-hero-btn"
            onClick={onOpenLaunch}
            className="px-8 py-3.5 bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:from-blue-500 hover:via-blue-400 hover:to-cyan-400 hover:scale-[1.02] text-white text-xs font-mono font-bold tracking-widest uppercase rounded-full shadow-xl shadow-blue-500/25 border border-white/10 hover:shadow-cyan-400/20 active:translate-y-0.5 transition-all cursor-pointer"
          >
            Initiate Launch
          </button>

          <button
            id="explore-technology-hero-btn"
            onClick={onExploreTechnology}
            className="px-8 py-3.5 border border-white/10 hover:border-blue-500/40 hover:bg-white/15 bg-white/5 backdrop-blur-md text-white text-xs font-mono font-bold tracking-widest uppercase rounded-full group flex items-center justify-center gap-2 transition-all active:translate-y-0.5 cursor-pointer shadow-lg hover:shadow-white/5"
          >
            Learn More 
            <ArrowRight className="w-3.5 h-3.5 text-zinc-300 group-hover:text-white group-hover:translate-x-1.5 transition-transform duration-200" />
          </button>
        </div>
      </div>

      {/* Strategic Partners List - Shifted lower to perfectly distribute bottom empty space */}
      <div className="mt-28 lg:mt-36 pt-12 md:pt-16 border-t border-zinc-900/40 relative">
        <p className="text-[10px] font-mono tracking-widest text-white uppercase mb-4 font-bold block">
          Strategic Payload clients:
        </p>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
          {PARTNERS_DATA.map(partner => (
            <div
              key={partner.id}
              id={`partner-item-${partner.id}`}
              onMouseEnter={() => {
                setHoveredPartner(partner.id);
                onActivePartnerChange(partner);
              }}
              onMouseLeave={() => {
                setHoveredPartner(null);
                onActivePartnerChange(null);
              }}
              className="relative group py-2 px-3 border border-zinc-100/5 hover:border-white/10 rounded-xl bg-transparent transition-all cursor-crosshair select-none"
            >
              <div className="flex items-center gap-2 opacity-80 group-hover:opacity-100 transition-opacity">
                {getIcon(partner.iconName)}
                <span className="text-[11px] font-sans font-medium tracking-wider lowercase text-white">
                  {partner.name}
                </span>
              </div>

              {/* Minimal Popover Stats Card on Hover */}
              <AnimatePresence>
                {hoveredPartner === partner.id && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: -60, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute -top-16 left-0 -translate-x-2 z-30 w-52 p-3 bg-zinc-950 border border-zinc-800 rounded-xl shadow-2xl pointer-events-none"
                  >
                    <div className="flex justify-between items-center mb-1 text-[9px] font-mono text-zinc-500 uppercase font-bold">
                      <span>{partner.sector}</span>
                      <span className="text-blue-400 font-extrabold uppercase tracking-wide">ACTIVE</span>
                    </div>
                    <div className="text-[11px] font-sans text-neutral-300">
                      Missions in Orbit: <strong className="font-mono text-white">{partner.missions}</strong>
                    </div>
                    <div className="text-[11px] font-sans text-neutral-400">
                      Delivered mass: <strong className="font-mono text-white">{partner.payloadMass}</strong>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
