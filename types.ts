export interface LevelData {
  id: string;
  word: string; // The word to type (e.g., "TATA")
  label: string; // Display label (usually same as word)
  imageUrl: string;
}

export interface KeyStatus {
  char: string;
  status: 'default' | 'active' | 'success' | 'error';
}

export interface UserProfile {
  id: string;
  name: string;
  themeColor: string; // Tailwind color name part (e.g. 'pink', 'purple')
  levels: LevelData[];
  avatarEmoji: string; 
}