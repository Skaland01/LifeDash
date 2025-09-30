// Navigation types
export type RootStackParamList = {
  Home: undefined;
  Profile: undefined;
  Settings: undefined;
};

export type TabParamList = {
  HomeTab: undefined;
  ProfileTab: undefined;
  SettingsTab: undefined;
};

// User types
export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

// App state types
export interface AppState {
  user: User | null;
  isLoading: boolean;
  theme: 'light' | 'dark';
}

// API response types
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

