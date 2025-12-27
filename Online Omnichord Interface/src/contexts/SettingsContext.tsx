import { createContext, useContext, useEffect, useState, ReactNode, useCallback } from 'react';
import { useAuth } from './AuthContext';
import { api, UserSettings, ChordConfig, KeyboardMapping } from '../lib/api';
import { toast } from 'sonner';

interface SettingsContextType {
  settings: UserSettings;
  loading: boolean;
  saving: boolean;
  updateSettings: (updates: Partial<UserSettings>) => void;
  saveSettings: () => Promise<void>;
  resetSettings: () => void;
}

const defaultSettings: UserSettings = {
  sustain_mode: false,
  show_key_labels: true,
  power_on: true,
  chord_config: null,
  keyboard_mapping: null,
};

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

let saveTimeout: NodeJS.Timeout | null = null;
const AUTO_SAVE_DELAY = 2000; // 2 seconds

export function SettingsProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [settings, setSettings] = useState<UserSettings>(defaultSettings);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  // Load settings from backend or localStorage
  const loadSettings = useCallback(async () => {
    if (!user) {
      // Load from localStorage if not logged in
      const stored = localStorage.getItem('omnichord_settings');
      if (stored) {
        try {
          setSettings({ ...defaultSettings, ...JSON.parse(stored) });
        } catch (e) {
          console.error('Error loading settings from localStorage:', e);
        }
      }
      return;
    }

    setLoading(true);
    try {
      const userSettings = await api.getSettings();
      setSettings(userSettings);
      // Also store in localStorage as backup
      localStorage.setItem('omnichord_settings', JSON.stringify(userSettings));
    } catch (error) {
      console.error('Error loading settings:', error);
      // Fallback to localStorage
      const stored = localStorage.getItem('omnichord_settings');
      if (stored) {
        try {
          setSettings({ ...defaultSettings, ...JSON.parse(stored) });
        } catch (e) {
          console.error('Error loading settings from localStorage:', e);
        }
      }
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    loadSettings();
  }, [loadSettings]);

  // Auto-save with debounce
  const updateSettings = useCallback((updates: Partial<UserSettings>) => {
    setSettings((prev) => {
      const newSettings = { ...prev, ...updates };
      // Store in localStorage immediately
      localStorage.setItem('omnichord_settings', JSON.stringify(newSettings));
      return newSettings;
    });

    if (!user) return; // Don't auto-save if not logged in

    // Clear existing timeout
    if (saveTimeout) {
      clearTimeout(saveTimeout);
    }

    // Set new timeout for auto-save
    saveTimeout = setTimeout(async () => {
      setSaving(true);
      try {
        const currentSettings = { ...settings, ...updates };
        await api.saveSettings(currentSettings);
        toast.success('Settings saved');
      } catch (error) {
        console.error('Error auto-saving settings:', error);
        toast.error('Failed to save settings');
      } finally {
        setSaving(false);
      }
    }, AUTO_SAVE_DELAY);
  }, [user, settings]);

  // Manual save
  const saveSettings = useCallback(async () => {
    if (!user) {
      toast.info('Please log in to save settings');
      return;
    }

    setSaving(true);
    try {
      await api.manualSave(settings);
      toast.success('Settings saved');
    } catch (error) {
      console.error('Error saving settings:', error);
      toast.error('Failed to save settings');
      throw error;
    } finally {
      setSaving(false);
    }
  }, [user, settings]);

  // Reset to defaults
  const resetSettings = useCallback(() => {
    setSettings(defaultSettings);
    localStorage.removeItem('omnichord_settings');
    if (user) {
      updateSettings(defaultSettings);
    }
  }, [user, updateSettings]);

  return (
    <SettingsContext.Provider
      value={{
        settings,
        loading,
        saving,
        updateSettings,
        saveSettings,
        resetSettings,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (context === undefined) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
}

