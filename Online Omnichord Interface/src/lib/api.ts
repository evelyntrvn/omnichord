import { auth } from './firebase';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

async function getAuthToken(): Promise<string | null> {
  const user = auth.currentUser;
  if (!user) return null;
  return await user.getIdToken();
}

async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const token = await getAuthToken();
  
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    if (response.status === 401) {
      throw new Error('Unauthorized');
    }
    const error = await response.json().catch(() => ({ error: 'Unknown error' }));
    throw new Error(error.error || 'Request failed');
  }

  return response.json();
}

export interface UserSettings {
  sustain_mode: boolean;
  show_key_labels: boolean;
  power_on: boolean;
  chord_config: ChordConfig | null;
  keyboard_mapping: KeyboardMapping | null;
}

export interface ChordConfig {
  columns: Array<{
    label: string;
    rootNote: string;
    octave: number;
    major: { key: string; notes: number[] };
    minor: { key: string; notes: number[] };
    seventh: { key: string; notes: number[] };
  }>;
}

export interface KeyboardMapping {
  chords: { [chordKey: string]: string };
  sideKeys: { [key: string]: number };
}

export const api = {
  async getSettings(): Promise<UserSettings> {
    return apiRequest<UserSettings>('/api/settings');
  },

  async saveSettings(settings: Partial<UserSettings>): Promise<UserSettings> {
    return apiRequest<UserSettings>('/api/settings', {
      method: 'PUT',
      body: JSON.stringify(settings),
    });
  },

  async manualSave(settings: Partial<UserSettings>): Promise<{ success: boolean; data: UserSettings }> {
    return apiRequest<{ success: boolean; data: UserSettings }>('/api/settings/save', {
      method: 'POST',
      body: JSON.stringify(settings),
    });
  },

  async verifyAuth(): Promise<{ authenticated: boolean; userId: string }> {
    return apiRequest<{ authenticated: boolean; userId: string }>('/api/auth/verify');
  },
};

