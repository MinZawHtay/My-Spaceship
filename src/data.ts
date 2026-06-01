/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { OrbitConfig, PartnerConfig, LaunchChecklistItem } from './types';

export const ORBIT_PRESETS: OrbitConfig[] = [
  {
    id: 'LEO',
    name: 'Low Earth Orbit (LEO)',
    altitude: '400 km',
    speed: '7.66 km/s',
    period: '92.4 min',
    inclination: '51.64°',
    description: 'Home of the Space Station, suited for high-throughput internet deployment and Earth surveillance.'
  },
  {
    id: 'MEO',
    name: 'Medium Earth Orbit (MEO)',
    altitude: '20,200 km',
    speed: '3.87 km/s',
    period: '11.97 hr',
    inclination: '55.00°',
    description: 'Semi-synchronous stable environment optimized for global navigation satellite constellations.'
  },
  {
    id: 'GSO',
    name: 'Geostationary Orbit (GSO)',
    altitude: '35,786 km',
    speed: '3.07 km/s',
    period: '23.93 hr',
    inclination: '0.00°',
    description: 'Perfect alignment with Earth rotation, perfect for continuous meteorological observation and static comms.'
  },
  {
    id: 'DEEP',
    name: 'Deep Space Trajectory',
    altitude: '384,400+ km',
    speed: '11.20 km/s',
    period: 'N/A (Escape)',
    inclination: 'Variable',
    description: 'Earth-Moon L2 Lagrange points, Mars transfer orbits, and deep solar system exploration paths.'
  }
];

export const PARTNERS_DATA: PartnerConfig[] = [
  {
    id: 'zantic',
    name: 'zantic',
    sector: 'Deep Space Logistics',
    missions: 42,
    payloadMass: '124.6 Metric Tons',
    iconName: 'Zap'
  },
  {
    id: 'bookscale',
    name: 'BookScale',
    sector: 'Avionics Avion',
    missions: 19,
    payloadMass: '58.2 Metric Tons',
    iconName: 'Cpu'
  },
  {
    id: 'playor',
    name: 'Playor',
    sector: 'Broadband Comms',
    missions: 31,
    payloadMass: '94.0 Metric Tons',
    iconName: 'Radio'
  },
  {
    id: 'clover',
    name: 'Clover',
    sector: 'Habitat Life-Support',
    missions: 14,
    payloadMass: '38.5 Metric Tons',
    iconName: 'Database'
  },
  {
    id: 'mercury',
    name: 'Mercury',
    sector: 'Thruster Mechanics',
    missions: 27,
    payloadMass: '82.1 Metric Tons',
    iconName: 'Gauge'
  }
];

export const INITIAL_CHECKLIST: LaunchChecklistItem[] = [
  { id: '1', label: 'Primary Cryo Tank Helium Overpressure', status: 'ready', category: 'Propulsion' },
  { id: '2', label: 'Second Stage LOX Propellant Load', status: 'ready', category: 'Propulsion' },
  { id: '3', label: 'Avionics Hex-redundant Bus Ping Check', status: 'ready', category: 'Avionics' },
  { id: '4', label: 'Attitude Control Cold Gas System Pressure', status: 'pending', category: 'Propulsion' },
  { id: '5', label: 'Telemetry Star-Tracker Vector Lock', status: 'ready', category: 'Avionics' },
  { id: '6', label: 'Inner Cabin Environmental Seal Control', status: 'pending', category: 'Life Support' },
  { id: '7', label: 'Fairing Separation Pyro Bolt Integrity', status: 'ready', category: 'Payload' },
];
