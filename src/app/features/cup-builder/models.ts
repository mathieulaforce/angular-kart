export const difficulties = ['Easy', 'Medium', 'Hard', 'Expert'] as const;
export type Difficulty = (typeof difficulties)[number];

export const locationTypes = [
  'Grassland',
  'Mountain',
  'Lava',
  'Space',
  'Urban',
  'Tropical',
  'Haunted',
  'Desert',
  'Garden',
] as const;
export type LocationType = (typeof locationTypes)[number];

export const timeOfDays = ['Morning', 'Day', 'Afternoon', 'Sunset', 'Night'] as const;
export type TimeOfDay = (typeof timeOfDays)[number];

export interface Race {
  id: string;
  name: string;
  difficulty: Difficulty;
  location: string;
  locationType: LocationType;

  laps: number;
  timeOfDay: TimeOfDay;
  powerups: string[];
}

export interface RaceFilterOptions {
  location: LocationType | null | undefined;
  difficulty: Difficulty | null | undefined;
}
