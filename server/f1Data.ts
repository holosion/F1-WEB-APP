import { Driver, Constructor, Circuit, GrandPrix, LapData, TelemetryPoint, TelemetryComparison, RaceWeather, AIInsight, PitStop, StandingsDriver, StandingsConstructor } from '../src/types.js';

export const DRIVERS: Driver[] = [
  {
    id: 'verstappen',
    code: 'VER',
    number: 1,
    firstName: 'Max',
    lastName: 'Verstappen',
    teamId: 'red_bull',
    teamName: 'Red Bull Racing',
    teamColor: '#3671C6',
    country: 'Netherlands',
    countryFlag: '🇳🇱',
    photoUrl: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=600&q=80',
    helmetUrl: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=300&q=80',
    bio: 'Four-time World Drivers Champion known for surgical consistency, relentless race pace, and unmatched corner exit speed.',
    stats: {
      worldTitles: 4,
      wins: 63,
      podiums: 111,
      poles: 40,
      fastestLaps: 33,
      careerPoints: 3014.5,
      avgFinish: 2.1,
      dnfCount: 12
    },
    skills: {
      braking: 99,
      highSpeedCorners: 98,
      lowSpeedCorners: 96,
      tyreManagement: 97,
      racecraft: 99,
      wetWeather: 98
    }
  },
  {
    id: 'norris',
    code: 'NOR',
    number: 4,
    firstName: 'Lando',
    lastName: 'Norris',
    teamId: 'mclaren',
    teamName: 'McLaren F1 Team',
    teamColor: '#FF8000',
    country: 'United Kingdom',
    countryFlag: '🇬🇧',
    photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    helmetUrl: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=300&q=80',
    bio: 'McLaren team leader with exceptional qualifying single-lap pace, late-braking dexterity, and explosive medium-speed cornering.',
    stats: {
      worldTitles: 0,
      wins: 4,
      podiums: 26,
      poles: 8,
      fastestLaps: 10,
      careerPoints: 1012.0,
      avgFinish: 3.4,
      dnfCount: 8
    },
    skills: {
      braking: 96,
      highSpeedCorners: 97,
      lowSpeedCorners: 94,
      tyreManagement: 92,
      racecraft: 94,
      wetWeather: 95
    }
  },
  {
    id: 'leclerc',
    code: 'LEC',
    number: 16,
    firstName: 'Charles',
    lastName: 'Leclerc',
    teamId: 'ferrari',
    teamName: 'Scuderia Ferrari',
    teamColor: '#E80020',
    country: 'Monaco',
    countryFlag: '🇲🇨',
    photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
    helmetUrl: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=300&q=80',
    bio: 'Qualifying master and home hero of Monaco. Unrivaled turn-in agility and supreme street circuit precision.',
    stats: {
      worldTitles: 0,
      wins: 8,
      podiums: 42,
      poles: 26,
      fastestLaps: 11,
      careerPoints: 1380.0,
      avgFinish: 3.8,
      dnfCount: 15
    },
    skills: {
      braking: 98,
      highSpeedCorners: 95,
      lowSpeedCorners: 98,
      tyreManagement: 90,
      racecraft: 93,
      wetWeather: 92
    }
  },
  {
    id: 'hamilton',
    code: 'HAM',
    number: 44,
    firstName: 'Lewis',
    lastName: 'Hamilton',
    teamId: 'ferrari',
    teamName: 'Scuderia Ferrari',
    teamColor: '#E80020',
    country: 'United Kingdom',
    countryFlag: '🇬🇧',
    photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
    helmetUrl: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=300&q=80',
    bio: 'Seven-time World Champion. Legendary tyre management, wet weather supremacy, and race strategy wizardry.',
    stats: {
      worldTitles: 7,
      wins: 105,
      podiums: 201,
      poles: 104,
      fastestLaps: 67,
      careerPoints: 4839.5,
      avgFinish: 3.1,
      dnfCount: 30
    },
    skills: {
      braking: 97,
      highSpeedCorners: 96,
      lowSpeedCorners: 95,
      tyreManagement: 99,
      racecraft: 99,
      wetWeather: 99
    }
  },
  {
    id: 'piastri',
    code: 'PIA',
    number: 81,
    firstName: 'Oscar',
    lastName: 'Piastri',
    teamId: 'mclaren',
    teamName: 'McLaren F1 Team',
    teamColor: '#FF8000',
    country: 'Australia',
    countryFlag: '🇦🇺',
    photoUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80',
    helmetUrl: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=300&q=80',
    bio: 'Phenomenal young talent with ice-cool composure, ruthless overtaking, and stellar high-speed corner control.',
    stats: {
      worldTitles: 0,
      wins: 2,
      podiums: 10,
      poles: 0,
      fastestLaps: 3,
      careerPoints: 389.0,
      avgFinish: 4.5,
      dnfCount: 3
    },
    skills: {
      braking: 94,
      highSpeedCorners: 96,
      lowSpeedCorners: 92,
      tyreManagement: 91,
      racecraft: 96,
      wetWeather: 91
    }
  },
  {
    id: 'russell',
    code: 'RUS',
    number: 63,
    firstName: 'George',
    lastName: 'Russell',
    teamId: 'mercedes',
    teamName: 'Mercedes-AMG PETRONAS',
    teamColor: '#27F4D2',
    country: 'United Kingdom',
    countryFlag: '🇬🇧',
    photoUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80',
    helmetUrl: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=300&q=80',
    bio: 'Mercedes team leader, relentless qualifier, and methodical technical analyzer with supreme street track precision.',
    stats: {
      worldTitles: 0,
      wins: 3,
      podiums: 15,
      poles: 4,
      fastestLaps: 8,
      careerPoints: 695.0,
      avgFinish: 4.9,
      dnfCount: 11
    },
    skills: {
      braking: 95,
      highSpeedCorners: 94,
      lowSpeedCorners: 94,
      tyreManagement: 92,
      racecraft: 93,
      wetWeather: 94
    }
  },
  {
    id: 'sainz',
    code: 'SAI',
    number: 55,
    firstName: 'Carlos',
    lastName: 'Sainz',
    teamId: 'williams',
    teamName: 'Williams Racing',
    teamColor: '#64C4FF',
    country: 'Spain',
    countryFlag: '🇪🇸',
    photoUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80',
    helmetUrl: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=300&q=80',
    bio: 'The Smooth Operator. Strategic mastermind with brilliant race management, adaptability, and high-stakes composure.',
    stats: {
      worldTitles: 0,
      wins: 4,
      podiums: 25,
      poles: 6,
      fastestLaps: 4,
      careerPoints: 1226.5,
      avgFinish: 5.2,
      dnfCount: 22
    },
    skills: {
      braking: 94,
      highSpeedCorners: 93,
      lowSpeedCorners: 93,
      tyreManagement: 95,
      racecraft: 95,
      wetWeather: 93
    }
  },
  {
    id: 'alonso',
    code: 'ALO',
    number: 14,
    firstName: 'Fernando',
    lastName: 'Alonso',
    teamId: 'aston_martin',
    teamName: 'Aston Martin Aramco',
    teamColor: '#229971',
    country: 'Spain',
    countryFlag: '🇪🇸',
    photoUrl: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=600&q=80',
    helmetUrl: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=300&q=80',
    bio: 'Two-time World Champion and F1 legend. Tactical genius with predatory racecraft, razor-sharp starts, and legendary endurance.',
    stats: {
      worldTitles: 2,
      wins: 32,
      podiums: 106,
      poles: 22,
      fastestLaps: 26,
      careerPoints: 2329.0,
      avgFinish: 5.8,
      dnfCount: 77
    },
    skills: {
      braking: 97,
      highSpeedCorners: 93,
      lowSpeedCorners: 95,
      tyreManagement: 96,
      racecraft: 100,
      wetWeather: 96
    }
  }
];

export const CONSTRUCTORS: Constructor[] = [
  {
    id: 'red_bull',
    name: 'Red Bull Racing',
    fullTeamName: 'Oracle Red Bull Racing',
    teamColor: '#3671C6',
    secondaryColor: '#FF1801',
    baseLocation: 'Milton Keynes, United Kingdom',
    teamPrincipal: 'Christian Horner',
    chassis: 'RB21',
    powerUnit: 'Honda RBPT',
    firstEntryYear: 2005,
    worldChampionships: 6,
    raceWins: 121,
    podiums: 281,
    polePositions: 103,
    driverIds: ['verstappen'],
    carSpecs: {
      weightKg: 798,
      maxRpm: 15000,
      topSpeedKmh: 352.4,
      downforceKg: 1840,
      '0To100KmhSec': 2.3
    },
    description: 'A dominant force in modern F1, famed for aerodynamic efficiency, instant DRS acceleration, and blistering pit stop execution.'
  },
  {
    id: 'mclaren',
    name: 'McLaren',
    fullTeamName: 'McLaren Formula 1 Team',
    teamColor: '#FF8000',
    secondaryColor: '#47C7FC',
    baseLocation: 'Woking, United Kingdom',
    teamPrincipal: 'Andrea Stella',
    chassis: 'MCL39',
    powerUnit: 'Mercedes-AMG',
    firstEntryYear: 1966,
    worldChampionships: 9,
    raceWins: 188,
    podiums: 522,
    polePositions: 164,
    driverIds: ['norris', 'piastri'],
    carSpecs: {
      weightKg: 798,
      maxRpm: 15000,
      topSpeedKmh: 350.8,
      downforceKg: 1890,
      '0To100KmhSec': 2.25
    },
    description: 'Iconic British team experiencing a glorious resurgence with the most balanced high-downforce chassis on the grid.'
  },
  {
    id: 'ferrari',
    name: 'Ferrari',
    fullTeamName: 'Scuderia Ferrari HP',
    teamColor: '#E80020',
    secondaryColor: '#FFF200',
    baseLocation: 'Maranello, Italy',
    teamPrincipal: 'Frédéric Vasseur',
    chassis: 'SF-25',
    powerUnit: 'Ferrari 066/12',
    firstEntryYear: 1950,
    worldChampionships: 16,
    raceWins: 248,
    podiums: 825,
    polePositions: 253,
    driverIds: ['leclerc', 'hamilton'],
    carSpecs: {
      weightKg: 798,
      maxRpm: 15000,
      topSpeedKmh: 354.1,
      downforceKg: 1830,
      '0To100KmhSec': 2.28
    },
    description: 'The oldest, most successful, and most passionate constructor in Formula 1 history with supreme straight-line engine punch.'
  },
  {
    id: 'mercedes',
    name: 'Mercedes-AMG',
    fullTeamName: 'Mercedes-AMG PETRONAS F1 Team',
    teamColor: '#27F4D2',
    secondaryColor: '#000000',
    baseLocation: 'Brackley, United Kingdom',
    teamPrincipal: 'Toto Wolff',
    chassis: 'W16',
    powerUnit: 'Mercedes-AMG F1 M16',
    firstEntryYear: 1954,
    worldChampionships: 8,
    raceWins: 128,
    podiums: 295,
    polePositions: 139,
    driverIds: ['russell'],
    carSpecs: {
      weightKg: 798,
      maxRpm: 15000,
      topSpeedKmh: 351.5,
      downforceKg: 1820,
      '0To100KmhSec': 2.31
    },
    description: 'Eight-time consecutive constructors champions famed for engineering precision, power unit reliability, and low-drag efficiency.'
  },
  {
    id: 'aston_martin',
    name: 'Aston Martin',
    fullTeamName: 'Aston Martin Aramco F1 Team',
    teamColor: '#229971',
    secondaryColor: '#CEDC00',
    baseLocation: 'Silverstone, United Kingdom',
    teamPrincipal: 'Mike Krack',
    chassis: 'AMR25',
    powerUnit: 'Mercedes-AMG',
    firstEntryYear: 1959,
    worldChampionships: 0,
    raceWins: 1,
    podiums: 12,
    polePositions: 1,
    driverIds: ['alonso'],
    carSpecs: {
      weightKg: 798,
      maxRpm: 15000,
      topSpeedKmh: 349.0,
      downforceKg: 1810,
      '0To100KmhSec': 2.34
    },
    description: 'Ambitious luxury British brand operating out of a state-of-the-art campus in Silverstone with Adrian Newey technical leadership.'
  }
];

export const CIRCUITS: Circuit[] = [
  {
    id: 'monaco',
    name: 'Circuit de Monaco',
    location: 'Monte Carlo',
    country: 'Monaco',
    flag: '🇲🇨',
    lengthKm: 3.337,
    lapsCount: 78,
    raceDistanceKm: 260.286,
    lapRecord: {
      time: '1:12.909',
      driver: 'Lewis Hamilton',
      year: 2021
    },
    cornersCount: 19,
    drsZonesCount: 1,
    elevationChangeMeters: 42,
    coordinates: { lat: 43.7347, lng: 7.4206 },
    corners: [
      { number: 1, name: 'Sainte Dévote', avgSpeedKmh: 92, entrySpeedKmh: 285, exitSpeedKmh: 115, brakingPointMeters: 85, recommendedGear: 2, throttlePercentage: 35, drsZone: false, sector: 1, x: 0.1, y: 0.05, z: 0.0 },
      { number: 3, name: 'Massenet', avgSpeedKmh: 145, entrySpeedKmh: 220, exitSpeedKmh: 155, brakingPointMeters: 40, recommendedGear: 4, throttlePercentage: 70, drsZone: false, sector: 1, x: 0.3, y: 0.15, z: 0.02 },
      { number: 4, name: 'Casino Square', avgSpeedKmh: 128, entrySpeedKmh: 170, exitSpeedKmh: 135, brakingPointMeters: 30, recommendedGear: 3, throttlePercentage: 60, drsZone: false, sector: 1, x: 0.45, y: 0.25, z: 0.04 },
      { number: 6, name: 'Grand Hotel Hairpin', avgSpeedKmh: 48, entrySpeedKmh: 110, exitSpeedKmh: 52, brakingPointMeters: 55, recommendedGear: 1, throttlePercentage: 20, drsZone: false, sector: 2, x: 0.6, y: 0.35, z: 0.01 },
      { number: 8, name: 'Portier', avgSpeedKmh: 82, entrySpeedKmh: 125, exitSpeedKmh: 90, brakingPointMeters: 25, recommendedGear: 2, throttlePercentage: 45, drsZone: false, sector: 2, x: 0.75, y: 0.25, z: -0.01 },
      { number: 9, name: 'Tunnel Exit / Chicane', avgSpeedKmh: 290, entrySpeedKmh: 295, exitSpeedKmh: 120, brakingPointMeters: 110, recommendedGear: 2, throttlePercentage: 10, drsZone: false, sector: 2, x: 0.85, y: -0.1, z: -0.03 },
      { number: 12, name: 'Tabac', avgSpeedKmh: 165, entrySpeedKmh: 215, exitSpeedKmh: 175, brakingPointMeters: 20, recommendedGear: 4, throttlePercentage: 80, drsZone: false, sector: 3, x: 0.65, y: -0.3, z: -0.02 },
      { number: 15, name: 'Piscine (Swimming Pool)', avgSpeedKmh: 210, entrySpeedKmh: 245, exitSpeedKmh: 190, brakingPointMeters: 35, recommendedGear: 5, throttlePercentage: 85, drsZone: false, sector: 3, x: 0.4, y: -0.25, z: -0.01 },
      { number: 18, name: 'Rascasse', avgSpeedKmh: 62, entrySpeedKmh: 140, exitSpeedKmh: 68, brakingPointMeters: 45, recommendedGear: 2, throttlePercentage: 30, drsZone: false, sector: 3, x: 0.2, y: -0.15, z: 0.0 }
    ],
    trackPoints: Array.from({ length: 60 }).map((_, i) => {
      const angle = (i / 60) * Math.PI * 2;
      const r = 2.5 + Math.sin(angle * 3) * 0.8 + Math.cos(angle * 2) * 0.4;
      return {
        x: Math.cos(angle) * r,
        y: (Math.sin(angle * 4) * 0.2),
        z: Math.sin(angle) * r,
        speed: 80 + Math.abs(Math.sin(angle * 2)) * 210
      };
    })
  },
  {
    id: 'silverstone',
    name: 'Silverstone Circuit',
    location: 'Silverstone',
    country: 'United Kingdom',
    flag: '🇬🇧',
    lengthKm: 5.891,
    lapsCount: 52,
    raceDistanceKm: 306.198,
    lapRecord: {
      time: '1:27.097',
      driver: 'Max Verstappen',
      year: 2020
    },
    cornersCount: 18,
    drsZonesCount: 2,
    elevationChangeMeters: 11,
    coordinates: { lat: 52.0786, lng: -1.0169 },
    corners: [
      { number: 1, name: 'Abbey', avgSpeedKmh: 290, entrySpeedKmh: 310, exitSpeedKmh: 295, brakingPointMeters: 10, recommendedGear: 7, throttlePercentage: 95, drsZone: true, sector: 1, x: 0.2, y: 0.1, z: 0.0 },
      { number: 3, name: 'Village', avgSpeedKmh: 110, entrySpeedKmh: 260, exitSpeedKmh: 118, brakingPointMeters: 90, recommendedGear: 3, throttlePercentage: 40, drsZone: false, sector: 1, x: 0.35, y: 0.2, z: 0.0 },
      { number: 9, name: 'Copse', avgSpeedKmh: 282, entrySpeedKmh: 305, exitSpeedKmh: 288, brakingPointMeters: 15, recommendedGear: 7, throttlePercentage: 88, drsZone: true, sector: 2, x: 0.7, y: 0.4, z: 0.0 },
      { number: 10, name: 'Maggotts', avgSpeedKmh: 298, entrySpeedKmh: 315, exitSpeedKmh: 300, brakingPointMeters: 0, recommendedGear: 8, throttlePercentage: 100, drsZone: false, sector: 2, x: 0.8, y: 0.2, z: 0.0 },
      { number: 11, name: 'Becketts', avgSpeedKmh: 245, entrySpeedKmh: 290, exitSpeedKmh: 235, brakingPointMeters: 30, recommendedGear: 6, throttlePercentage: 70, drsZone: false, sector: 2, x: 0.85, y: 0.0, z: 0.0 },
      { number: 15, name: 'Stowe', avgSpeedKmh: 215, entrySpeedKmh: 320, exitSpeedKmh: 225, brakingPointMeters: 80, recommendedGear: 5, throttlePercentage: 60, drsZone: false, sector: 3, x: 0.5, y: -0.4, z: 0.0 }
    ],
    trackPoints: Array.from({ length: 60 }).map((_, i) => {
      const angle = (i / 60) * Math.PI * 2;
      const r = 3.2 + Math.cos(angle * 2) * 1.1;
      return {
        x: Math.cos(angle) * r,
        y: Math.sin(angle * 3) * 0.1,
        z: Math.sin(angle) * r,
        speed: 110 + Math.abs(Math.sin(angle * 3)) * 215
      };
    })
  },
  {
    id: 'spa',
    name: 'Circuit de Spa-Francorchamps',
    location: 'Stavelot',
    country: 'Belgium',
    flag: '🇧🇪',
    lengthKm: 7.004,
    lapsCount: 44,
    raceDistanceKm: 308.052,
    lapRecord: {
      time: '1:46.286',
      driver: 'Valtteri Bottas',
      year: 2018
    },
    cornersCount: 19,
    drsZonesCount: 2,
    elevationChangeMeters: 102,
    coordinates: { lat: 50.4372, lng: 5.9714 },
    corners: [
      { number: 1, name: 'La Source', avgSpeedKmh: 75, entrySpeedKmh: 290, exitSpeedKmh: 82, brakingPointMeters: 100, recommendedGear: 1, throttlePercentage: 30, drsZone: true, sector: 1, x: 0.1, y: -0.1, z: 0.0 },
      { number: 3, name: 'Eau Rouge', avgSpeedKmh: 305, entrySpeedKmh: 312, exitSpeedKmh: 308, brakingPointMeters: 0, recommendedGear: 8, throttlePercentage: 100, drsZone: false, sector: 1, x: 0.3, y: 0.4, z: 0.15 },
      { number: 4, name: 'Raidillon', avgSpeedKmh: 300, entrySpeedKmh: 308, exitSpeedKmh: 315, brakingPointMeters: 0, recommendedGear: 8, throttlePercentage: 100, drsZone: true, sector: 1, x: 0.4, y: 0.6, z: 0.35 },
      { number: 7, name: 'Les Combes', avgSpeedKmh: 140, entrySpeedKmh: 335, exitSpeedKmh: 150, brakingPointMeters: 110, recommendedGear: 3, throttlePercentage: 45, drsZone: false, sector: 2, x: 0.7, y: 0.8, z: 0.4 },
      { number: 10, name: 'Pouhon', avgSpeedKmh: 270, entrySpeedKmh: 295, exitSpeedKmh: 265, brakingPointMeters: 25, recommendedGear: 7, throttlePercentage: 85, drsZone: false, sector: 2, x: 0.9, y: 0.2, z: 0.1 },
      { number: 18, name: 'Blanchimont', avgSpeedKmh: 315, entrySpeedKmh: 322, exitSpeedKmh: 318, brakingPointMeters: 0, recommendedGear: 8, throttlePercentage: 100, drsZone: false, sector: 3, x: 0.3, y: -0.5, z: -0.1 }
    ],
    trackPoints: Array.from({ length: 60 }).map((_, i) => {
      const angle = (i / 60) * Math.PI * 2;
      const r = 3.6 + Math.sin(angle * 2) * 1.3;
      return {
        x: Math.cos(angle) * r,
        y: Math.sin(angle) * 0.4,
        z: Math.sin(angle) * r,
        speed: 120 + Math.abs(Math.sin(angle * 2.5)) * 220
      };
    })
  }
];

export const RACES: GrandPrix[] = [
  {
    id: 'monaco_gp_2025',
    season: 2025,
    round: 8,
    name: 'Monaco Grand Prix',
    circuitId: 'monaco',
    circuitName: 'Circuit de Monaco',
    country: 'Monaco',
    city: 'Monte Carlo',
    date: '2025-05-25',
    sprintWeekend: false,
    winnerDriverId: 'norris',
    winnerDriverName: 'Lando Norris',
    winnerTeamName: 'McLaren F1 Team',
    status: 'COMPLETED'
  },
  {
    id: 'british_gp_2025',
    season: 2025,
    round: 12,
    name: 'British Grand Prix',
    circuitId: 'silverstone',
    circuitName: 'Silverstone Circuit',
    country: 'United Kingdom',
    city: 'Silverstone',
    date: '2025-07-06',
    sprintWeekend: true,
    winnerDriverId: 'hamilton',
    winnerDriverName: 'Lewis Hamilton',
    winnerTeamName: 'Scuderia Ferrari',
    status: 'COMPLETED'
  },
  {
    id: 'belgian_gp_2025',
    season: 2025,
    round: 14,
    name: 'Belgian Grand Prix',
    circuitId: 'spa',
    circuitName: 'Circuit de Spa-Francorchamps',
    country: 'Belgium',
    city: 'Stavelot',
    date: '2025-07-27',
    sprintWeekend: true,
    winnerDriverId: 'verstappen',
    winnerDriverName: 'Max Verstappen',
    winnerTeamName: 'Red Bull Racing',
    status: 'COMPLETED'
  }
];

export function generateTelemetryComparison(driver1Code: string = 'VER', driver2Code: string = 'NOR'): TelemetryComparison {
  const d1 = DRIVERS.find(d => d.code === driver1Code) || DRIVERS[0];
  const d2 = DRIVERS.find(d => d.code === driver2Code) || DRIVERS[1];

  const pointsCount = 120;
  const d1Points: TelemetryPoint[] = [];
  const d2Points: TelemetryPoint[] = [];

  for (let i = 0; i < pointsCount; i++) {
    const dist = (i / pointsCount) * 3337; // meters for Monaco lap
    const t = (i / pointsCount);
    
    // Simulating realistic F1 track telemetry profile with corners and straights
    const isCorner1 = t > 0.08 && t < 0.18;
    const isCorner2 = t > 0.32 && t < 0.44;
    const isCorner3 = t > 0.60 && t < 0.72;
    const isCorner4 = t > 0.84 && t < 0.94;
    const isCorner = isCorner1 || isCorner2 || isCorner3 || isCorner4;
    const isDRSStraight = t < 0.08 || (t > 0.46 && t < 0.58);

    // Driver 1 Telemetry (e.g. Verstappen)
    let speed1 = isCorner ? 78 + Math.sin(t * Math.PI * 10) * 35 : 285 + Math.sin(t * Math.PI * 4) * 20;
    let throttle1 = isCorner ? 22 + Math.sin(t * 20) * 15 : 100;
    let brake1 = isCorner ? 85 - Math.abs(Math.sin(t * 15)) * 40 : 0;
    let gear1 = isCorner ? 2 : (isDRSStraight ? 7 : 5);
    let rpm1 = Math.floor(10500 + (speed1 / 320) * 4200);
    let drs1 = isDRSStraight;
    let timeDelta = Math.sin(t * Math.PI * 2) * 0.28 - 0.12;

    // Driver 2 Telemetry (e.g. Norris - slightly higher corner entry, lower straight speed)
    let speed2 = isCorner ? speed1 + (isCorner2 ? 4.2 : -2.1) : speed1 - 3.5;
    let throttle2 = isCorner ? throttle1 + 6 : (throttle1 === 100 ? 100 : throttle1 - 2);
    let brake2 = isCorner ? brake1 + 8 : 0;
    let gear2 = gear1;
    let rpm2 = Math.floor(10300 + (speed2 / 320) * 4300);
    let drs2 = isDRSStraight;

    // 3D coordinates on track curve
    const angle = t * Math.PI * 2;
    const r = 20 + Math.sin(angle * 3) * 6;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle * 4) * 1.5;
    const z = Math.sin(angle) * r;

    d1Points.push({
      distanceMeters: Math.round(dist),
      timeSeconds: parseFloat((t * 72.85).toFixed(3)),
      speedKmh: Math.round(speed1),
      throttle: Math.round(throttle1),
      brake: Math.round(brake1),
      rpm: rpm1,
      gear: gear1,
      drs: drs1,
      brakePressureBar: Math.round(brake1 * 1.2),
      timeDeltaToRef: 0,
      x, y, z
    });

    d2Points.push({
      distanceMeters: Math.round(dist),
      timeSeconds: parseFloat((t * 73.12).toFixed(3)),
      speedKmh: Math.round(speed2),
      throttle: Math.round(throttle2),
      brake: Math.round(brake2),
      rpm: rpm2,
      gear: gear2,
      drs: drs2,
      brakePressureBar: Math.round(brake2 * 1.2),
      timeDeltaToRef: parseFloat(timeDelta.toFixed(3)),
      x, y, z
    });
  }

  return {
    driver1: {
      code: d1.code,
      name: `${d1.firstName} ${d1.lastName}`,
      teamColor: d1.teamColor,
      lapTime: '1:11.284',
      points: d1Points
    },
    driver2: {
      code: d2.code,
      name: `${d2.firstName} ${d2.lastName}`,
      teamColor: d2.teamColor,
      lapTime: '1:11.562',
      points: d2Points
    },
    circuitName: 'Circuit de Monaco',
    sessionName: 'Qualifying Q3'
  };
}

export function generateLaps(raceId: string = 'monaco_gp_2025'): LapData[] {
  const drivers = ['NOR', 'VER', 'LEC', 'PIA', 'HAM', 'RUS', 'SAI', 'ALO'];
  const laps: LapData[] = [];

  drivers.forEach((code, idx) => {
    const driver = DRIVERS.find(d => d.code === code) || DRIVERS[0];
    const baseTimeSec = 72.2 + idx * 0.28;

    for (let l = 1; l <= 15; l++) {
      const degradation = (l / 15) * 0.42;
      const noise = (Math.sin(l * 1.7) * 0.15);
      const totalLapTimeSec = baseTimeSec + degradation + noise;
      const s1 = parseFloat((totalLapTimeSec * 0.28 + (idx === 0 && l === 8 ? -0.12 : 0)).toFixed(3));
      const s2 = parseFloat((totalLapTimeSec * 0.42).toFixed(3));
      const s3 = parseFloat((totalLapTimeSec * 0.30).toFixed(3));

      const mins = Math.floor(totalLapTimeSec / 60);
      const secs = (totalLapTimeSec % 60).toFixed(3);
      const formattedSecs = parseFloat(secs) < 10 ? `0${secs}` : secs;

      laps.push({
        driverCode: code,
        driverNumber: driver.number,
        lapNumber: l,
        lapTime: `${mins}:${formattedSecs}`,
        lapTimeSeconds: parseFloat(totalLapTimeSec.toFixed(3)),
        sector1: s1,
        sector2: s2,
        sector3: s3,
        compound: l < 10 ? 'SOFT' : 'MEDIUM',
        tyreAgeLaps: l,
        stint: l < 10 ? 1 : 2,
        isPersonalBest: l === 8,
        isOverallFastest: code === 'NOR' && l === 8,
        speedTrapKmh: Math.round(288 + Math.sin(l) * 4 - idx * 2),
        position: idx + 1
      });
    }
  });

  return laps;
}

export function generatePitStops(): PitStop[] {
  return [
    { stopNumber: 1, driverCode: 'NOR', driverName: 'Lando Norris', teamName: 'McLaren F1 Team', lap: 18, durationSeconds: 2.15, totalPitLaneTimeSeconds: 21.4 },
    { stopNumber: 1, driverCode: 'VER', driverName: 'Max Verstappen', teamName: 'Red Bull Racing', lap: 19, durationSeconds: 2.05, totalPitLaneTimeSeconds: 21.1 },
    { stopNumber: 1, driverCode: 'LEC', driverName: 'Charles Leclerc', teamName: 'Scuderia Ferrari', lap: 21, durationSeconds: 2.42, totalPitLaneTimeSeconds: 21.8 },
    { stopNumber: 1, driverCode: 'HAM', driverName: 'Lewis Hamilton', teamName: 'Scuderia Ferrari', lap: 20, durationSeconds: 2.22, totalPitLaneTimeSeconds: 21.5 },
    { stopNumber: 1, driverCode: 'PIA', driverName: 'Oscar Piastri', teamName: 'McLaren F1 Team', lap: 18, durationSeconds: 2.30, totalPitLaneTimeSeconds: 21.6 }
  ];
}

export function getAIInsights(): AIInsight[] {
  return [
    {
      id: 'insight-1',
      category: 'SECTOR_ADVANTAGE',
      headline: 'Norris gained +0.28s through Swimming Pool & Rascasse',
      detail: 'McLaren MCL39 displayed 4.2 km/h higher minimum apex speed through Turn 15 with 8% earlier throttle application compared to Verstappen.',
      metrics: { primaryGainSec: 0.28, speedDeltaKmh: 4.2, confidenceScore: 98 },
      driverCodes: ['NOR', 'VER']
    },
    {
      id: 'insight-2',
      category: 'TYRE_DEGRADATION',
      headline: 'Red Bull Soft C5 compound degraded 0.06s/lap faster than Ferrari',
      detail: 'Telemetry indicates rear left thermal degradation on Verstappen car past Lap 12, increasing wheelspin on Sainte Dévote traction zone.',
      metrics: { primaryGainSec: 0.18, confidenceScore: 94 },
      driverCodes: ['VER', 'LEC']
    },
    {
      id: 'insight-3',
      category: 'BRAKING',
      headline: 'Hamilton brake pressure peak exceeded grid average by 12 bar at T1',
      detail: 'Late braking into Sainte Dévote allowed Hamilton to decelerate 6 meters later than Leclerc while maintaining high front turn-in stability.',
      metrics: { speedDeltaKmh: 6.5, confidenceScore: 96 },
      driverCodes: ['HAM', 'LEC']
    }
  ];
}

export function getDriverStandings(): StandingsDriver[] {
  return DRIVERS.map((d, index) => ({
    position: index + 1,
    driver: d,
    points: Math.round(340 - index * 38),
    wins: index === 0 ? 9 : (index === 1 ? 4 : (index === 2 ? 3 : 1)),
    podiums: Math.round(18 - index * 2)
  }));
}

export function getConstructorStandings(): StandingsConstructor[] {
  return CONSTRUCTORS.map((c, index) => ({
    position: index + 1,
    constructor: c,
    points: Math.round(580 - index * 95),
    wins: index === 0 ? 12 : (index === 1 ? 6 : 2),
    podiums: Math.round(28 - index * 5)
  }));
}

export function getWeather(): RaceWeather {
  return {
    airTempC: 24.5,
    trackTempC: 38.2,
    humidityPercent: 54,
    windSpeedKmh: 12.8,
    windDirectionDegree: 210,
    rainfallProbability: 10,
    condition: 'SUNNY'
  };
}
