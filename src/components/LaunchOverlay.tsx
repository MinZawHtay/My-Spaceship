/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle, AlertCircle, RefreshCw, Radio, Wifi, Power } from 'lucide-react';
import { INITIAL_CHECKLIST } from '../data';
import { LaunchChecklistItem } from '../types';

interface LaunchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  defaultOrbitName?: string;
}

export default function LaunchOverlay({ isOpen, onClose, defaultOrbitName = 'Low Earth Orbit (LEO)' }: LaunchOverlayProps) {
  const [checklist, setChecklist] = useState<LaunchChecklistItem[]>(INITIAL_CHECKLIST);
  const [launchStatus, setLaunchStatus] = useState<'idle' | 'counting' | 'boost' | 'orbit'>('idle');
  const [countdown, setCountdown] = useState<number>(5);
  const [telemetry, setTelemetry] = useState({
    altitude: 0,
    velocity: 0,
    fuel: 100,
    gForce: 1.0,
  });

  // Cycle checklist item status
  const toggleChecklist = (id: string) => {
    if (launchStatus !== 'idle') return;
    setChecklist(prev =>
      prev.map(item => {
        if (item.id === id) {
          const nextStatus: 'pending' | 'ready' | 'error' =
            item.status === 'pending' ? 'ready' : item.status === 'ready' ? 'error' : 'pending';
          return { ...item, status: nextStatus };
        }
        return item;
      })
    );
  };

  const autoRepairAll = () => {
    setChecklist(prev => prev.map(item => ({ ...item, status: 'ready' })));
  };

  const isReadyToLaunch = checklist.every(item => item.status === 'ready');

  // Trigger Countdown
  const startCountdown = () => {
    if (!isReadyToLaunch) return;
    setLaunchStatus('counting');
    setCountdown(5);
  };

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (launchStatus === 'counting' && countdown > 0) {
      timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1000);
    } else if (launchStatus === 'counting' && countdown === 0) {
      setLaunchStatus('boost');
    }
    return () => clearTimeout(timer);
  }, [launchStatus, countdown]);

  // Handle telemetry updates during thrust
  useEffect(() => {
    let animationFrameId: number;
    if (launchStatus === 'boost') {
      const startSimulating = () => {
        setTelemetry(prev => {
          const nextAlt = prev.altitude + Math.floor(Math.random() * 12) + 8;
          const nextVel = prev.velocity + Math.floor(Math.random() * 210) + 140;
          const nextFuel = Math.max(0, prev.fuel - 0.95);
          const nextGForce = Number((1.0 + Math.random() * 3.8).toFixed(2));

          if (nextAlt >= 320) {
            setLaunchStatus('orbit');
            return {
              altitude: 400,
              velocity: 27560,
              fuel: Math.floor(nextFuel),
              gForce: 0.0,
            };
          }

          return {
            altitude: nextAlt,
            velocity: nextVel,
            fuel: Number(nextFuel.toFixed(1)),
            gForce: nextGForce,
          };
        });

        animationFrameId = requestAnimationFrame(startSimulating);
      };

      // Throttling updates slightly
      const timer = setTimeout(() => {
        animationFrameId = requestAnimationFrame(startSimulating);
      }, 50);

      return () => {
        clearTimeout(timer);
        cancelAnimationFrame(animationFrameId);
      };
    }
  }, [launchStatus]);

  const resetLaunch = () => {
    setLaunchStatus('idle');
    setCountdown(5);
    setTelemetry({ altitude: 0, velocity: 0, fuel: 100, gForce: 1.0 });
    setChecklist(INITIAL_CHECKLIST);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div id="launch-overlay-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl p-6 md:p-8 bg-zinc-950 border border-zinc-800 rounded-3xl shadow-2xl overflow-hidden"
        >
          {/* Decorative glowing grid background */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(10,10,10,0.4)_1px,transparent_1px),linear-gradient(90deg,rgba(10,10,10,0.4)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none opacity-40"></div>

          {/* Header */}
          <div className="relative z-10 flex items-center justify-between pb-6 border-b border-zinc-800">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="inline-block w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse"></span>
                <span className="text-xs font-mono font-bold tracking-widest text-zinc-500 uppercase">System: Launch Integration Platform</span>
              </div>
              <h2 className="text-2xl font-space font-medium text-white">Advanced Telemetry Center</h2>
            </div>
            <button
              id="close-overlay-btn"
              onClick={onClose}
              className="p-2 text-zinc-400 hover:text-white bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-full transition-all focus:outline-none"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Interactive Launch Control Stages */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6 h-[480px] overflow-y-auto pr-1">

            {/* Stage Left: Checklist or Dynamic Telemetry */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              {launchStatus === 'idle' && (
                <div className="flex flex-col h-full justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-3 text-sm">
                      <span className="font-space text-zinc-400 font-medium">Pre-Launch Checklist Checks</span>
                      <button
                        id="auto-repair-btn"
                        onClick={autoRepairAll}
                        className="text-blue-400 font-mono text-xs hover:underline flex items-center gap-1.5 cursor-pointer"
                      >
                        <RefreshCw className="w-3.5 h-3.5" /> Auto-resolve systems
                      </button>
                    </div>

                    <p className="text-xs text-zinc-500 mb-4 font-sans leading-relaxed">
                      Click checklist points to toggle their simulation readouts. All secondary systems must confirm <span className="text-blue-400 font-semibold font-mono">READY</span> before ignition authorization.
                    </p>

                    <div className="space-y-2 max-h-[280px] overflow-y-auto pr-1">
                      {checklist.map(item => (
                        <div
                          key={item.id}
                          id={`checklist-item-${item.id}`}
                          onClick={() => toggleChecklist(item.id)}
                          className={`flex items-center justify-between p-3 rounded-xl border transition-all cursor-pointer select-none ${
                            item.status === 'ready'
                              ? 'bg-zinc-900/60 border-zinc-800 hover:border-zinc-700'
                              : item.status === 'error'
                              ? 'bg-red-950/20 border-red-900/40 hover:border-red-800'
                              : 'bg-zinc-900/20 border-zinc-900 hover:border-zinc-800'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span className="font-mono text-[10px] text-zinc-500 px-2 py-0.5 bg-zinc-900 border border-zinc-800 rounded">
                              {item.category}
                            </span>
                            <span className="text-xs font-medium text-zinc-300 font-sans">{item.label}</span>
                          </div>

                          <div className="flex items-center gap-2">
                            {item.status === 'ready' && (
                              <span className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-500 bg-emerald-950/30 px-2 py-0.5 rounded border border-emerald-900/40">
                                <CheckCircle className="w-3 h-3" /> READY
                              </span>
                            )}
                            {item.status === 'pending' && (
                              <span className="inline-flex items-center gap-1 text-[11px] font-mono text-blue-400 bg-blue-950/20 px-2 py-0.5 rounded border border-blue-900/30">
                                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-ping"></span> HOLD
                              </span>
                            )}
                            {item.status === 'error' && (
                              <span className="inline-flex items-center gap-1 text-[11px] font-mono text-red-500 bg-red-950/30 px-2 py-0.5 rounded border border-red-900/40">
                                <AlertCircle className="w-3 h-3 animate-pulse" /> ERROR
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-zinc-900">
                    <div className="bg-zinc-900/40 border border-zinc-800 p-3 rounded-2xl flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Radio className="w-4 h-4 text-blue-400 animate-pulse" />
                        <span className="text-xs font-mono text-zinc-400">Target Trajectory Vector Lock:</span>
                      </div>
                      <span className="text-xs font-mono font-medium text-white">{defaultOrbitName}</span>
                    </div>
                  </div>
                </div>
              )}

              {launchStatus === 'counting' && (
                <div className="flex flex-col items-center justify-center h-full text-center py-6">
                  <motion.div
                    key={countdown}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1.1, opacity: 1 }}
                    className="font-space text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-blue-400 to-blue-600 select-none pb-4"
                  >
                    T-{countdown}
                  </motion.div>
                  <p className="text-sm font-mono text-zinc-400 tracking-wider animate-pulse uppercase">
                    Ignition Sequence Active. Deploying Gimbals.
                  </p>
                  <div className="w-64 h-1 bg-zinc-900 rounded-full mt-6 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '100%' }}
                      transition={{ duration: 5, ease: 'linear' }}
                      className="h-full bg-gradient-to-r from-blue-500 to-cyan-400"
                    />
                  </div>
                </div>
              )}

              {launchStatus === 'boost' && (
                <div className="flex flex-col h-full justify-between">
                  <div className="space-y-6">
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-xs font-mono text-zinc-400 uppercase">First Stage Ascending thrust</span>
                        <span className="text-xs font-mono text-blue-400 animate-pulse font-semibold">MAX Q METRICS REACHED</span>
                      </div>
                      <div className="h-2 bg-zinc-900 rounded-full overflow-hidden border border-zinc-800">
                        <div className="h-full bg-gradient-to-r from-blue-600 to-cyan-400 rounded-full animate-pulse" style={{ width: '92%' }}></div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-zinc-900/50 border border-zinc-800/80 rounded-2xl">
                        <div className="text-zinc-500 text-[11px] font-mono uppercase mb-1">Current Altitude</div>
                        <div className="text-3xl font-space font-medium text-white font-mono">
                          {telemetry.altitude} <span className="text-sm text-zinc-500">km</span>
                        </div>
                        <div className="text-[10px] text-blue-400 font-mono mt-1">▲ CLIMBING SPEEDSTABLE</div>
                      </div>

                      <div className="p-4 bg-zinc-900/50 border border-zinc-800/80 rounded-2xl">
                        <div className="text-zinc-500 text-[11px] font-mono uppercase mb-1">Absolute Velocity</div>
                        <div className="text-3xl font-space font-medium text-white font-mono">
                          {telemetry.velocity.toLocaleString()} <span className="text-sm text-zinc-500">km/h</span>
                        </div>
                        <div className="text-[10px] text-blue-400 font-mono mt-1">▲ +350 KM/S/S</div>
                      </div>

                      <div className="p-4 bg-zinc-900/50 border border-zinc-800/80 rounded-2xl">
                        <div className="text-zinc-500 text-[11px] font-mono uppercase mb-1">G-Force Coefficient</div>
                        <div className="text-3xl font-space font-medium text-white font-mono">
                          {telemetry.gForce} <span className="text-sm text-zinc-500">G</span>
                        </div>
                        <div className="text-[10px] text-blue-400 font-mono mt-1">◆ CONSTANT MASS SHED</div>
                      </div>

                      <div className="p-4 bg-zinc-900/50 border border-zinc-800/80 rounded-2xl col-span-1">
                        <div className="text-zinc-500 text-[11px] font-mono uppercase mb-1">LOX Propellant Burn</div>
                        <div className="text-3xl font-space font-medium text-white font-mono">
                          {telemetry.fuel}%
                        </div>
                        <div className="text-[10px] text-rose-500 font-mono mt-1">▼ BURNING FUEL EXPEDIENTLY</div>
                      </div>
                    </div>
                  </div>

                  <div className="relative border-t border-zinc-900 pt-4 flex items-center justify-between bg-zinc-950">
                    <div className="flex gap-1.5 items-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-ping"></div>
                      <span className="text-[10px] font-mono text-zinc-400">STAGE 1 DISPERSAL AT 320 KM</span>
                    </div>
                    {/* Simulated visual soundwaves / engine noise */}
                    <div className="flex items-end gap-0.5 h-6">
                      {Array.from({ length: 16 }).map((_, i) => {
                        const randomHeight = Math.floor(Math.random() * 20) + 4;
                        return (
                          <div
                            key={i}
                            className="w-1 bg-gradient-to-t from-blue-600 to-cyan-400 rounded-t"
                            style={{ height: `${randomHeight}px` }}
                          />
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {launchStatus === 'orbit' && (
                <div className="flex flex-col h-full justify-between">
                  <div className="text-center py-4 bg-zinc-900/30 border border-zinc-800/60 p-6 rounded-2xl">
                    <motion.div
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="inline-flex items-center justify-center p-3 rounded-full bg-blue-950/55 text-blue-400 border border-blue-900/60 mb-4"
                    >
                      <Wifi className="w-8 h-8 animate-pulse" />
                    </motion.div>
                    <h3 className="text-xl font-space font-semibold text-white mb-2">INTEGRATION SUCCESSFUL</h3>
                    <p className="text-xs text-zinc-400 font-sans max-w-md mx-auto leading-relaxed">
                      All system modules have successfully entered stable orbital vectors. Rocket separation is complete, solar array structures deployed, and telecommunication links lock.
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div className="p-3 bg-zinc-900/40 border border-zinc-800 rounded-xl text-center">
                      <div className="text-[9px] font-mono text-zinc-500 uppercase">Apoapsis</div>
                      <div className="text-sm font-semibold font-mono text-white mt-1">402.1 km</div>
                    </div>
                    <div className="p-3 bg-zinc-900/40 border border-zinc-800 rounded-xl text-center">
                      <div className="text-[9px] font-mono text-zinc-500 uppercase">Velocity</div>
                      <div className="text-sm font-semibold font-mono text-white mt-1">27,560 km/h</div>
                    </div>
                    <div className="p-3 bg-zinc-900/40 border border-zinc-800 rounded-xl text-center">
                      <div className="text-[9px] font-mono text-zinc-500 uppercase">Link Quality</div>
                      <div className="text-sm font-semibold font-mono text-blue-400 mt-1">99.84%</div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-zinc-900 flex justify-center">
                    <button
                      id="reset-simulation-btn"
                      onClick={resetLaunch}
                      className="px-6 py-2.5 rounded-full font-space text-xs font-semibold tracking-wider text-black bg-white hover:bg-zinc-200 transition-all font-mono"
                    >
                      RESET SIMULATION
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Stage Right: Core Command Status Summary */}
            <div className="lg:col-span-5 bg-zinc-900/40 border border-zinc-800/80 rounded-2xl p-4 md:p-6 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono font-semibold text-zinc-500 uppercase tracking-widest block mb-2">
                  Spacecraft Avionics Core
                </span>
                <div className="p-3 bg-black border border-zinc-900 rounded-xl mb-4">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-zinc-500 font-mono">Engine Type:</span>
                    <span className="text-white font-semibold font-mono">RAPTOR-X9 CLOSED-LOOP</span>
                  </div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-zinc-500 font-mono">System Temp:</span>
                    <span className={`font-mono ${launchStatus === 'boost' ? 'text-rose-400' : 'text-blue-400'}`}>
                      {launchStatus === 'boost' ? '1,840°K' : '294.1°K'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-zinc-500 font-mono">Primary Battery:</span>
                    <span className="text-blue-400 font-semibold font-mono">100% ONLINE</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs font-space font-semibold text-zinc-400 uppercase tracking-wide">Launch Authorization Rules</h4>
                  <ul className="text-xs text-zinc-500 space-y-2 leading-relaxed">
                    <li className="flex items-start gap-2">
                      <span className="text-blue-400 mt-0.5">•</span>
                      <span>Must configure telemetry locks properly to designated orbit coordinates.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-400 mt-0.5">•</span>
                      <span>Pressure and temperature parameters of cryo propellants must pass structural bounds.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-400 mt-0.5">•</span>
                      <span>Final clearance is checked upon ignition authorization button press.</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="pt-6 border-t border-zinc-900 mt-4">
                {launchStatus === 'idle' ? (
                  <button
                    id="trigger-ignition-btn"
                    disabled={!isReadyToLaunch}
                    onClick={startCountdown}
                    className={`w-full py-4 rounded-xl font-space font-semibold tracking-wider text-xs transition-all relative overflow-hidden flex items-center justify-center gap-2 ${
                      isReadyToLaunch
                        ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/20 active:translate-y-0.5 cursor-pointer'
                        : 'bg-zinc-800 text-zinc-500 cursor-not-allowed border border-zinc-700/50'
                    }`}
                  >
                    <Power className="w-4 h-4" />
                    {isReadyToLaunch ? 'INITIATE LAUNCH SEQUENCE' : 'SYSTEMS CHECK REQUIRED'}
                  </button>
                ) : (
                  <div className="p-4 bg-zinc-900/60 border border-zinc-800 rounded-xl text-center">
                    <span className="text-xs font-mono text-zinc-400 capitalize block">Current Status</span>
                    <span className={`text-sm font-semibold font-mono block mt-1 uppercase tracking-wider ${
                      launchStatus === 'counting' ? 'text-blue-400' : launchStatus === 'boost' ? 'text-blue-500 animate-pulse' : 'text-blue-400'
                    }`}>
                      {launchStatus === 'counting' ? 'COUNTING DOWN' : launchStatus === 'boost' ? 'THRUST FLIGHT ASCENT' : 'VEHICLE EN ROUTE'}
                    </span>
                  </div>
                )}
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
