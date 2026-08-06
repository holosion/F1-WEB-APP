export type Season = number;

export type SessionType = 'FP1' | 'FP2' | 'FP3' | 'Sprint' | 'Qualifying' | 'Race';

export interface Driver {
  id: string;
  code: string; // e.g. 'VER', 'NOR', 'LEC', 'HAM'
  number: number;
  firstName: string;
  lastName: string;
  teamId: string;
  teamName: string;
  teamColor: string;
  country: string;
  countryFlag: string;
  photoUrl: string;
  helmetUrl: string;
  bio: string;
  stats: {
    worldTitles: number;
    wins: number;
    podiums: number;
    poles: number;
    fastestLaps: number;
    careerPoints: number;
    avgFinish: number;
    dnfCount: number;
  };
  skills: {
    braking: number;
    highSpeedCorners: number;
    lowSpeedCorners: number;
    tyreManagement: number;
    racecraft: number;
    wetWeather: number;
  };
}

export interface Constructor {
  id: string;
  name: string;
  fullTeamName: string;
  teamColor: string;
  secondaryColor: string;
  baseLocation: string;
  teamPrincipal: string;
  chassis: string;
  powerUnit: string;
  firstEntryYear: number;
  worldChampionships: number;
  raceWins: number;
  podiums: number;
  polePositions: number;
  driverIds: string[];
  carSpecs: {
    weightKg: number;
    maxRpm: number;
    topSpeedKmh: number;
    downforceKg: number;
    '0To100KmhSec': number;
  };
  description: string;
}

export interface Corner {
  number: number;
  name: string;
  avgSpeedKmh: number;
  entrySpeedKmh: number;
  exitSpeedKmh: number;
  brakingPointMeters: number;
  recommendedGear: number;
  throttlePercentage: number;
  drsZone: boolean;
  sector: number;
  x: number;
  y: number;
  z: number;
}

export interface Circuit {
  id: string;
  name: string;
  location: string;
  country: string;
  flag: string;
  lengthKm: number;
  lapsCount: number;
  raceDistanceKm: number;
  lapRecord: {
    time: string;
    driver: string;
    year: number;
  };
  cornersCount: number;
  drsZonesCount: number;
  elevationChangeMeters: number;
  corners: Corner[];
  coordinates: {
    lat: number;
    lng: number;
  };
  trackPoints: Array<{ x: number; y: number; z: number; speed: number }>;
}

export interface GrandPrix {
  id: string;
  season: Season;
  round: number;
  name: string;
  circuitId: string;
  circuitName: string;
  country: string;
  city: string;
  date: string;
  sprintWeekend: boolean;
  winnerDriverId?: string;
  winnerDriverName?: string;
  winnerTeamName?: string;
  status: 'COMPLETED' | 'UPCOMING' | 'LIVE';
}

export interface LapData {
  driverCode: string;
  driverNumber: number;
  lapNumber: number;
  lapTime: string;
  lapTimeSeconds: number;
  sector1: number;
  sector2: number;
  sector3: number;
  compound: 'SOFT' | 'MEDIUM' | 'HARD' | 'INTERMEDIATE' | 'WET';
  tyreAgeLaps: number;
  stint: number;
  isPersonalBest: boolean;
  isOverallFastest: boolean;
  speedTrapKmh: number;
  position: number;
}

export interface TelemetryPoint {
  distanceMeters: number;
  timeSeconds: number;
  speedKmh: number;
  throttle: number; // 0 - 100
  brake: number; // 0 - 100
  rpm: number;
  gear: number;
  drs: boolean;
  brakePressureBar: number;
  timeDeltaToRef: number; // +/- seconds
  x: number;
  y: number;
  z: number;
}

export interface TelemetryComparison {
  driver1: {
    code: string;
    name: string;
    teamColor: string;
    lapTime: string;
    points: TelemetryPoint[];
  };
  driver2: {
    code: string;
    name: string;
    teamColor: string;
    lapTime: string;
    points: TelemetryPoint[];
  };
  circuitName: string;
  sessionName: string;
}

export interface PitStop {
  stopNumber: number;
  driverCode: string;
  driverName: string;
  teamName: string;
  lap: number;
  durationSeconds: number;
  totalPitLaneTimeSeconds: number;
}

export interface RaceWeather {
  airTempC: number;
  trackTempC: number;
  humidityPercent: number;
  windSpeedKmh: number;
  windDirectionDegree: number;
  rainfallProbability: number;
  condition: 'SUNNY' | 'PARTLY_CLOUDY' | 'OVERCAST' | 'LIGHT_RAIN' | 'HEAVY_RAIN';
}

export interface AIInsight {
  id: string;
  category: 'SECTOR_ADVANTAGE' | 'TYRE_DEGRADATION' | 'CORNERING' | 'BRAKING' | 'TOP_SPEED' | 'OVERALL';
  headline: string;
  detail: string;
  metrics: {
    primaryGainSec?: number;
    speedDeltaKmh?: number;
    confidenceScore: number; // 0 - 100
  };
  driverCodes: string[];
}

export interface StandingsDriver {
  position: number;
  driver: Driver;
  points: number;
  wins: number;
  podiums: number;
}

export interface StandingsConstructor {
  position: number;
  constructor: Constructor;
  points: number;
  wins: number;
  podiums: number;
}

export interface SearchResults {
  drivers: Driver[];
  constructors: Constructor[];
  circuits: Circuit[];
  races: GrandPrix[];
}
