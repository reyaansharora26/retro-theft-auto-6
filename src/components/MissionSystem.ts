export interface Mission {
  id: string;
  name: string;
  giver: string;
  description: string;
  type: 'heist' | 'assassination' | 'race' | 'delivery' | 'escort' | 'steal';
  reward: number;
  difficulty: number;
  stages: MissionStage[];
  currentStage: number;
  completed: boolean;
  failed: boolean;
  location: { x: number; z: number };
}

export interface MissionStage {
  id: string;
  objective: string;
  type: 'goto' | 'kill' | 'steal' | 'deliver' | 'survive' | 'race';
  target?: { x: number; z: number };
  targetCount?: number;
  timeLimit?: number;
  radius?: number;
  requiredVehicle?: string;
}

export const MISSIONS: Mission[] = [
  {
    id: 'mission_1',
    name: 'The Financial District Heist',
    giver: 'Marcus "The Fixer"',
    description: 'A downtown Toronto bank in the Financial District is ripe for the taking. Get the getaway car, rob the vault, and escape through the PATH tunnels.',
    type: 'heist',
    reward: 5000,
    difficulty: 3,
    location: { x: 150, z: 150 },
    currentStage: 0,
    completed: false,
    failed: false,
    stages: [
      {
        id: 'stage_1',
        objective: 'Get a fast getaway vehicle',
        type: 'steal',
        target: { x: 120, z: 180 },
        radius: 10,
        requiredVehicle: 'sports'
      },
      {
        id: 'stage_2',
        objective: 'Drive to Bay Street Bank',
        type: 'goto',
        target: { x: 200, z: 200 },
        radius: 15
      },
      {
        id: 'stage_3',
        objective: 'Eliminate the guards (0/3)',
        type: 'kill',
        targetCount: 3,
        target: { x: 200, z: 200 }
      },
      {
        id: 'stage_4',
        objective: 'Escape the TPS! Lose your wanted level',
        type: 'survive',
        timeLimit: 600
      }
    ]
  },
  {
    id: 'mission_2',
    name: 'Gardiner Expressway Night Race',
    giver: 'Street Racer Tony',
    description: 'Prove yourself in an illegal street race along the Gardiner Expressway. Beat the competition and own the streets of Toronto.',
    type: 'race',
    reward: 3000,
    difficulty: 2,
    location: { x: -200, z: 100 },
    currentStage: 0,
    completed: false,
    failed: false,
    stages: [
      {
        id: 'stage_1',
        objective: 'Get in a vehicle',
        type: 'steal',
        target: { x: -200, z: 100 },
        radius: 20
      },
      {
        id: 'stage_2',
        objective: 'Go to the starting line at Lakeshore',
        type: 'goto',
        target: { x: -180, z: 150 },
        radius: 10
      },
      {
        id: 'stage_3',
        objective: 'Checkpoint 1/5',
        type: 'race',
        target: { x: -100, z: 200 },
        radius: 15,
        timeLimit: 900
      }
    ]
  },
  {
    id: 'mission_3',
    name: 'CN Tower Sniper',
    giver: 'Anonymous Client',
    description: 'A high-value target needs to be eliminated near the CN Tower. Clean, professional, no witnesses.',
    type: 'assassination',
    reward: 7500,
    difficulty: 4,
    location: { x: 250, z: -150 },
    currentStage: 0,
    completed: false,
    failed: false,
    stages: [
      {
        id: 'stage_1',
        objective: 'Go to the observation point in Entertainment District',
        type: 'goto',
        target: { x: 280, z: -100 },
        radius: 10
      },
      {
        id: 'stage_2',
        objective: 'Eliminate the target',
        type: 'kill',
        targetCount: 1,
        target: { x: 300, z: -120 }
      },
      {
        id: 'stage_3',
        objective: 'Escape through Union Station',
        type: 'goto',
        target: { x: 200, z: -200 },
        radius: 15
      }
    ]
  },
  {
    id: 'mission_4',
    name: 'Scarborough Cargo Run',
    giver: 'Warehouse Manager',
    description: 'Transport valuable cargo from Scarborough to the Port of Toronto. Watch out for rival gangs trying to intercept.',
    type: 'delivery',
    reward: 2500,
    difficulty: 2,
    location: { x: -300, z: -200 },
    currentStage: 0,
    completed: false,
    failed: false,
    stages: [
      {
        id: 'stage_1',
        objective: 'Get the delivery truck from Scarborough',
        type: 'steal',
        target: { x: -280, z: -180 },
        radius: 15,
        requiredVehicle: 'truck'
      },
      {
        id: 'stage_2',
        objective: 'Deliver to Distillery District',
        type: 'deliver',
        target: { x: -100, z: -250 },
        radius: 20
      },
      {
        id: 'stage_3',
        objective: 'Deliver to Harbourfront',
        type: 'deliver',
        target: { x: 150, z: -300 },
        radius: 20
      },
      {
        id: 'stage_4',
        objective: 'Return to Scarborough warehouse',
        type: 'goto',
        target: { x: -300, z: -200 },
        radius: 20
      }
    ]
  },
  {
    id: 'mission_5',
    name: 'Yorkville VIP Escort',
    giver: 'Security Chief',
    description: 'Protect a wealthy Yorkville client during their journey to Pearson Airport. Eliminate any threats.',
    type: 'escort',
    reward: 4000,
    difficulty: 3,
    location: { x: 100, z: -250 },
    currentStage: 0,
    completed: false,
    failed: false,
    stages: [
      {
        id: 'stage_1',
        objective: 'Get a luxury vehicle for the VIP',
        type: 'steal',
        target: { x: 120, z: -230 },
        radius: 15,
        requiredVehicle: 'suv'
      },
      {
        id: 'stage_2',
        objective: 'Pick up the VIP in Yorkville',
        type: 'goto',
        target: { x: 100, z: -250 },
        radius: 10
      },
      {
        id: 'stage_3',
        objective: 'Protect the VIP and reach Pearson Airport',
        type: 'goto',
        target: { x: -200, z: 300 },
        radius: 20
      }
    ]
  },
  {
    id: 'mission_6',
    name: 'Luxury Car Theft Ring',
    giver: 'Chop Shop Owner - Etobicoke',
    description: 'Steal three specific high-end vehicles from across Toronto for the chop shop. Fast and clean.',
    type: 'steal',
    reward: 6000,
    difficulty: 3,
    location: { x: -150, z: 250 },
    currentStage: 0,
    completed: false,
    failed: false,
    stages: [
      {
        id: 'stage_1',
        objective: 'Steal Sports Car from Rosedale (1/3)',
        type: 'steal',
        target: { x: 180, z: 280 },
        radius: 15,
        requiredVehicle: 'sports'
      },
      {
        id: 'stage_2',
        objective: 'Deliver to Etobicoke chop shop',
        type: 'deliver',
        target: { x: -150, z: 250 },
        radius: 20
      },
      {
        id: 'stage_3',
        objective: 'Steal SUV from North York (2/3)',
        type: 'steal',
        target: { x: -280, z: 150 },
        radius: 15,
        requiredVehicle: 'suv'
      },
      {
        id: 'stage_4',
        objective: 'Deliver to Etobicoke chop shop',
        type: 'deliver',
        target: { x: -150, z: 250 },
        radius: 20
      },
      {
        id: 'stage_5',
        objective: 'Steal Truck from Industrial Port Lands (3/3)',
        type: 'steal',
        target: { x: 220, z: -180 },
        radius: 15,
        requiredVehicle: 'truck'
      },
      {
        id: 'stage_6',
        objective: 'Final delivery to Etobicoke chop shop',
        type: 'deliver',
        target: { x: -150, z: 250 },
        radius: 20
      }
    ]
  },
  {
    id: 'mission_7',
    name: 'Jane & Finch Turf War',
    giver: 'Gang Leader',
    description: 'Rival gangs are moving in on Jane & Finch territory. Send them a message they won\'t forget.',
    type: 'assassination',
    reward: 5500,
    difficulty: 4,
    location: { x: 300, z: 200 },
    currentStage: 0,
    completed: false,
    failed: false,
    stages: [
      {
        id: 'stage_1',
        objective: 'Go to enemy territory in Jane & Finch',
        type: 'goto',
        target: { x: 350, z: 250 },
        radius: 20
      },
      {
        id: 'stage_2',
        objective: 'Eliminate gang members (0/8)',
        type: 'kill',
        targetCount: 8,
        target: { x: 350, z: 250 }
      },
      {
        id: 'stage_3',
        objective: 'Survive the counterattack',
        type: 'survive',
        timeLimit: 450
      }
    ]
  },
  {
    id: 'mission_8',
    name: 'The Kensington Market Package',
    giver: 'Mysterious Stranger',
    description: 'Pick up a package from Kensington Market and deliver it to The Beaches. No questions asked. Time sensitive.',
    type: 'delivery',
    reward: 3500,
    difficulty: 2,
    location: { x: -250, z: -300 },
    currentStage: 0,
    completed: false,
    failed: false,
    stages: [
      {
        id: 'stage_1',
        objective: 'Pick up the package in Kensington Market',
        type: 'goto',
        target: { x: -200, z: -350 },
        radius: 10,
        timeLimit: 900
      },
      {
        id: 'stage_2',
        objective: 'Deliver to The Beaches (Time Sensitive!)',
        type: 'deliver',
        target: { x: 280, z: 320 },
        radius: 15,
        timeLimit: 600
      }
    ]
  }
];

export function getAvailableMissions(): Mission[] {
  return MISSIONS.filter(m => !m.completed && !m.failed);
}

export function getMissionById(id: string): Mission | undefined {
  return MISSIONS.find(m => m.id === id);
}