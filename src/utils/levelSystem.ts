// Level data interface for rocket journey levels
export interface LevelData {
  level: number; // Level number (1-6)
  name: string; // Level name
  description: string; // Level description
  minProgress: number; // Minimum progress for this level
  maxProgress: number; // Maximum progress for this level
  backgroundColor: string; // Background gradient for this level
  rocketPosition: [number, number]; // Starting rocket position [x, y]
  targetPosition: [number, number]; // Target rocket position [x, y]
  cameraPosition: [number, number]; // Camera position [x, y]
  environment: string; // Environment type
  duration: number; // Level duration in milliseconds
  effects: string[]; // Visual effects for this level
}

export const levelConfigs: LevelData[] = [
  {
    level: 1,
    name: "Launch Pad",
    description: "Rocket crash and blast off from sandy launch pad",
    minProgress: 1,
    maxProgress: 1666,
    backgroundColor: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    rocketPosition: [50, 80],
    targetPosition: [50, 20],
    cameraPosition: [50, 50],
    environment: "desert",
    duration: 3000,
    effects: ["explosion", "smoke"]
  },
  {
    level: 2,
    name: "Island Escape",
    description: "Escaping the island and reaching for the sky",
    minProgress: 1667,
    maxProgress: 3332,
    backgroundColor: "linear-gradient(135deg, #74b9ff 0%, #0984e3 50%, #00b894 100%)",
    rocketPosition: [20, 60],
    targetPosition: [80, 10],
    cameraPosition: [50, 35],
    environment: "island",
    duration: 4000,
    effects: ["water", "waves"]
  },
  {
    level: 3,
    name: "Earth Escape",
    description: "Achieving Earth escape velocity",
    minProgress: 3333,
    maxProgress: 4998,
    backgroundColor: "linear-gradient(135deg, #1e3c72 0%, #2a5298 50%, #74b9ff 100%)",
    rocketPosition: [50, 70],
    targetPosition: [50, 5],
    cameraPosition: [50, 37.5],
    environment: "space",
    duration: 5000,
    effects: ["stars", "earth", "atmosphere"]
  },
  {
    level: 4,
    name: "Meteor Field",
    description: "Navigating through dangerous meteor field",
    minProgress: 4999,
    maxProgress: 6664,
    backgroundColor: "linear-gradient(135deg, #2d3436 0%, #636e72 50%, #ff7675 100%)",
    rocketPosition: [30, 60],
    targetPosition: [70, 20],
    cameraPosition: [50, 40],
    environment: "asteroid",
    duration: 3000,
    effects: ["meteors", "debris", "fire"]
  },
  {
    level: 5,
    name: "Moon Landing",
    description: "Approaching the moon's surface",
    minProgress: 6665,
    maxProgress: 8330,
    backgroundColor: "linear-gradient(135deg, #2d3436 0%, #636e72 50%, #ddd6fe 100%)",
    rocketPosition: [50, 50],
    targetPosition: [50, 15],
    cameraPosition: [50, 32.5],
    environment: "moon",
    duration: 4000,
    effects: ["craters", "moon_surface", "earth_view"]
  },
  {
    level: 6,
    name: "Deep Space",
    description: "Journey into the unknown depths of space",
    minProgress: 8331,
    maxProgress: 10000,
    backgroundColor: "linear-gradient(135deg, #0c0c0c 0%, #1a1a2e 50%, #16213e 100%)",
    rocketPosition: [40, 40],
    targetPosition: [60, 10],
    cameraPosition: [50, 25],
    environment: "nebula",
    duration: 6000,
    effects: ["nebula", "galaxies", "cosmic_dust"]
  }
];

// Get level data based on progress (1-10000)
export const getLevelData = (progress: number): LevelData => {
  const levelIndex = Math.min(Math.floor((progress - 1) / 1666), 5);
  return levelConfigs[levelIndex];
};

// Get current level number based on progress (1-10000)
export const getCurrentLevel = (progress: number): number => {
  return Math.min(Math.floor((progress - 1) / 1666) + 1, 6);
};
