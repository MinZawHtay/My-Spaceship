/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface OrbitConfig {
  id: 'LEO' | 'MEO' | 'GSO' | 'DEEP';
  name: string;
  altitude: string;
  speed: string;
  period: string;
  inclination: string;
  description: string;
}

export interface PartnerConfig {
  id: string;
  name: string;
  sector: string;
  missions: number;
  payloadMass: string;
  iconName: 'Zap' | 'Cpu' | 'Database' | 'Radio' | 'Gauge' | 'Globe';
}

export interface LaunchChecklistItem {
  id: string;
  label: string;
  status: 'pending' | 'ready' | 'error';
  category: 'Propulsion' | 'Avionics' | 'Life Support' | 'Payload';
}
