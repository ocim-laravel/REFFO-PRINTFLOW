import React, { createContext, useContext } from 'react';
import type { UiSettings } from '../../types';

const defaultSettings: UiSettings = {
  id: 1,
  modal_close_on_backdrop: false,
  updated_at: null,
  updated_by: null,
};

const UiSettingsContext = createContext<UiSettings>(defaultSettings);

export const UiSettingsProvider: React.FC<{ settings?: UiSettings | null; children: React.ReactNode }> = ({
  settings,
  children,
}) => <UiSettingsContext.Provider value={settings ?? defaultSettings}>{children}</UiSettingsContext.Provider>;

export function useUiSettings(): UiSettings {
  return useContext(UiSettingsContext);
}
