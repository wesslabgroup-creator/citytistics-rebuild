// src/lib/types/index.ts

export interface State {
  id: string; // e.g., 'CA'
  name: string; // e.g., 'California'
  slug: string; // e.g., 'california'
}

export interface City {
  id: string;
  name: string; // e.g., 'Los Angeles'
  slug: string; // e.g., 'los-angeles'
  stateId: string;
  population: number;
  // ... other raw statistics
}

// Represents a single data point, e.g., "Median Income"
export interface Statistic {
  id: string;
  name: string;
  value: number | string;
  unit: 'USD' | 'percentage' | 'capita' | 'index' | null;
  source: string; // URL to the data source for verification
}

// Our proprietary composite scores
export interface CityScores {
  cityId: string;
  digitalNomadScore: number; // 0-100
  youngFamilyScore: number; // 0-100
  retireeScore: number; // 0-100
  overallScore: number; // 0-100
}
