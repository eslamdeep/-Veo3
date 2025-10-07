
export interface StyleOption {
  value: string;
  label: string;
}

export interface Character {
  id: string;
  name: string;
  description: string;
}

export interface GeneratedPrompts {
    title: string;
    veoPrompt: string;
    imagePrompt: string;
}

export interface HistoryEntry extends GeneratedPrompts {
    id: string; // ISO timestamp string will be used as ID
}

// FIX: Add missing PromptOptions interface for unused CameraStyleSelector component.
export interface PromptOptions {
  movement: string;
  angle: string;
  lighting: string;
  filmingStyle: string;
  dialect: string;
}

// FIX: Add missing SceneSettings interface for unused SceneSettings component.
export interface SceneSettings {
  timeOfDay: string;
  weather: string;
  location: string;
}

export type PresetCharacter = Omit<Character, 'id'>;

export interface InspirationPreset {
  id: string;
  title: string;
  description: string;
  characters: PresetCharacter[];
}
