import mercedesCar from '../../images/merecedes/2026mercedescarright.avif';
import redBullCar from '../../images/redbull racing/2026redbullracingcarright.avif';
import ferrariCar from '../../images/ferrari/2026ferraricarright.png';
import mclarenCar from '../../images/mclaren/2026mclarencarright.avif';
import astonMartinCar from '../../images/aston matin/2026astonmartincarright.avif';
import alpineCar from '../../images/alpine/2026alpinecarright.avif';
import williamsCar from '../../images/williams/2026williamscarright.avif';
import haasCar from '../../images/Hass f1 team/2026haascarright.avif';
import vcarbCar from '../../images/racing bulls/2026racingbullscarright.avif';
import audiCar from '../../images/audi/2026audicarright.avif';

export interface F1TeamItem {
  id: string;
  name: string;
  fullTeamName: string;
  carImage: string;
  teamColor: string;
  accentColor: string;
  baseLocation: string;
  powerUnit: string;
  chassis: string;
  teamPrincipal: string;
  driverNames: string[];
  description: string;
  worldChampionships: number;
  raceWins: number;
  polePositions: number;
}

export const F1_TEAMS: F1TeamItem[] = [
  {
    id: 'mercedes',
    name: 'Mercedes-AMG Petronas',
    fullTeamName: 'Mercedes-AMG PETRONAS Formula One Team',
    carImage: mercedesCar,
    teamColor: '#27F4D2',
    accentColor: '#00A19B',
    baseLocation: 'Brackley, United Kingdom',
    powerUnit: 'Mercedes-AMG High Performance Powertrains',
    chassis: 'W16 E Performance',
    teamPrincipal: 'Toto Wolff',
    driverNames: ['George Russell', 'Kimi Antonelli'],
    description: 'Eight-time Constructors Champions delivering cutting-edge aero efficiency, hybrid powertrain dominance, and relentless silver arrow performance.',
    worldChampionships: 8,
    raceWins: 128,
    polePositions: 139
  },
  {
    id: 'red_bull',
    name: 'Red Bull Racing',
    fullTeamName: 'Oracle Red Bull Racing',
    carImage: redBullCar,
    teamColor: '#3671C6',
    accentColor: '#FCD703',
    baseLocation: 'Milton Keynes, United Kingdom',
    powerUnit: 'Honda RBPT / Ford Powertrains',
    chassis: 'RB21',
    teamPrincipal: 'Christian Horner',
    driverNames: ['Max Verstappen', 'Liam Lawson'],
    description: 'Six-time World Champions renowned for ground-effect aerodynamics, pit-stop perfection, and aggressive high-speed cornering.',
    worldChampionships: 6,
    raceWins: 121,
    polePositions: 103
  },
  {
    id: 'ferrari',
    name: 'Scuderia Ferrari',
    fullTeamName: 'Scuderia Ferrari HP',
    carImage: ferrariCar,
    teamColor: '#E80020',
    accentColor: '#FFEB3B',
    baseLocation: 'Maranello, Italy',
    powerUnit: 'Ferrari 066/12',
    chassis: 'SF-25',
    teamPrincipal: 'Frédéric Vasseur',
    driverNames: ['Charles Leclerc', 'Lewis Hamilton'],
    description: 'The most iconic team in motorsport history with 16 Constructors titles, legendary red liveries, and unrivaled Monza prestige.',
    worldChampionships: 16,
    raceWins: 246,
    polePositions: 252
  },
  {
    id: 'mclaren',
    name: 'McLaren F1 Team',
    fullTeamName: 'McLaren Formula 1 Team',
    carImage: mclarenCar,
    teamColor: '#FF8000',
    accentColor: '#47C7FC',
    baseLocation: 'Woking, United Kingdom',
    powerUnit: 'Mercedes-AMG High Performance Powertrains',
    chassis: 'MCL39',
    teamPrincipal: 'Andrea Stella',
    driverNames: ['Lando Norris', 'Oscar Piastri'],
    description: '2024 World Constructors Champions featuring papaya pride, explosive development pace, and formidable driver synergy.',
    worldChampionships: 9,
    raceWins: 188,
    polePositions: 163
  },
  {
    id: 'aston_martin',
    name: 'Aston Martin Aramco',
    fullTeamName: 'Aston Martin Aramco Formula One Team',
    carImage: astonMartinCar,
    teamColor: '#229971',
    accentColor: '#CEDC00',
    baseLocation: 'Silverstone, United Kingdom',
    powerUnit: 'Mercedes-AMG / Honda (2026)',
    chassis: 'AMR25',
    teamPrincipal: 'Mike Krack',
    driverNames: ['Fernando Alonso', 'Lance Stroll'],
    description: 'British luxury racing heritage equipped with state-of-the-art Silverstone wind tunnel facilities and relentless engineering ambition.',
    worldChampionships: 0,
    raceWins: 1,
    polePositions: 1
  },
  {
    id: 'alpine',
    name: 'Alpine F1 Team',
    fullTeamName: 'BWT Alpine F1 Team',
    carImage: alpineCar,
    teamColor: '#0093CC',
    accentColor: '#FF87B4',
    baseLocation: 'Enstone, UK & Viry-Châtillon, France',
    powerUnit: 'Renault E-Tech / Mercedes',
    chassis: 'A525',
    teamPrincipal: 'Oliver Oakes',
    driverNames: ['Pierre Gasly', 'Jack Doohan'],
    description: 'French motorsport finesse blending Enstone chassis ingenuity with high-speed cornering performance and dynamic livery design.',
    worldChampionships: 2,
    raceWins: 21,
    polePositions: 20
  },
  {
    id: 'williams',
    name: 'Williams Racing',
    fullTeamName: 'Williams Racing',
    carImage: williamsCar,
    teamColor: '#64C4FF',
    accentColor: '#005AFF',
    baseLocation: 'Grove, United Kingdom',
    powerUnit: 'Mercedes-AMG High Performance Powertrains',
    chassis: 'FW47',
    teamPrincipal: 'James Vowles',
    driverNames: ['Alexander Albon', 'Carlos Sainz'],
    description: 'Nine-time Constructors Champions undergoing a bold technical renaissance powered by elite talent and historic racing pedigree.',
    worldChampionships: 9,
    raceWins: 114,
    polePositions: 128
  },
  {
    id: 'haas',
    name: 'Haas F1 Team',
    fullTeamName: 'MoneyGram Haas F1 Team',
    carImage: haasCar,
    teamColor: '#B6BABD',
    accentColor: '#E6002B',
    baseLocation: 'Kannapolis, USA & Banbury, UK',
    powerUnit: 'Ferrari 066/12',
    chassis: 'VF-25',
    teamPrincipal: 'Ayao Komatsu',
    driverNames: ['Esteban Ocon', 'Oliver Bearman'],
    description: 'America’s Formula One entry maximizing agile Ferrari technical partnerships, tactical racecraft, and lean engineering excellence.',
    worldChampionships: 0,
    raceWins: 0,
    polePositions: 1
  },
  {
    id: 'rb',
    name: 'Racing Bulls (VCARB)',
    fullTeamName: 'Visa Cash App RB Formula One Team',
    carImage: vcarbCar,
    teamColor: '#6692FF',
    accentColor: '#1634CB',
    baseLocation: 'Faenza, Italy & Bicester, UK',
    powerUnit: 'Honda RBPT',
    chassis: 'VCARB 02',
    teamPrincipal: 'Laurent Mekies',
    driverNames: ['Yuki Tsunoda', 'Isack Hadjar'],
    description: 'Faenza-based innovator developing tomorrow’s World Champions with agile aerodynamics and Honda-powered technical synergy.',
    worldChampionships: 0,
    raceWins: 2,
    polePositions: 1
  },
  {
    id: 'sauber',
    name: 'Sauber / Stake F1 Team',
    fullTeamName: 'Stake F1 Team Kick Sauber / Audi Factory Team',
    carImage: audiCar,
    teamColor: '#52E252',
    accentColor: '#000000',
    baseLocation: 'Hinwil, Switzerland',
    powerUnit: 'Ferrari / Audi Works (2026)',
    chassis: 'C45',
    teamPrincipal: 'Mattia Binotto',
    driverNames: ['Nico Hülkenberg', 'Gabriel Bortoleto'],
    description: 'Swiss precision engineering transitioning into the official Audi Works F1 factory powerhouse with high-tech aerodynamic development.',
    worldChampionships: 0,
    raceWins: 1,
    polePositions: 1
  }
];
