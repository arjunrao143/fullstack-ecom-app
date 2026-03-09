import { createSlice } from '@reduxjs/toolkit';

const defaultSettings = {
  theme: 'light',           // 'light' | 'dark' | 'system'
  language: 'en',
  currency: 'INR',
  notifications: {
    email: true,
    sms: false,
    push: true,
    orderUpdates: true,
    promotions: false,
    newsletter: false,
  },
  privacy: {
    showProfile: true,
    shareUsageData: false,
  },
};

const loadSettings = () => {
  try {
    const saved = localStorage.getItem('appSettings');
    return saved ? { ...defaultSettings, ...JSON.parse(saved) } : defaultSettings;
  } catch {
    return defaultSettings;
  }
};

const saveSettings = (settings) => {
  try {
    localStorage.setItem('appSettings', JSON.stringify(settings));
  } catch {}
};

const settingsSlice = createSlice({
  name: 'settings',
  initialState: loadSettings(),
  reducers: {
    setTheme: (state, action) => {
      state.theme = action.payload;
      saveSettings(state);
    },
    setLanguage: (state, action) => {
      state.language = action.payload;
      saveSettings(state);
    },
    setCurrency: (state, action) => {
      state.currency = action.payload;
      saveSettings(state);
    },
    toggleNotification: (state, action) => {
      const key = action.payload;
      state.notifications[key] = !state.notifications[key];
      saveSettings(state);
    },
    togglePrivacy: (state, action) => {
      const key = action.payload;
      state.privacy[key] = !state.privacy[key];
      saveSettings(state);
    },
    resetSettings: () => {
      saveSettings(defaultSettings);
      return defaultSettings;
    },
  },
});

export const {
  setTheme,
  setLanguage,
  setCurrency,
  toggleNotification,
  togglePrivacy,
  resetSettings,
} = settingsSlice.actions;

export default settingsSlice.reducer;

export const selectSettings = (state) => state.settings;
export const selectTheme = (state) => state.settings.theme;
