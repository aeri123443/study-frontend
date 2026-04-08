import { useContext } from 'react';
import { ThemeModeContext } from '@/context/ThemeContext';

export default function useThemeMode() {
  return useContext(ThemeModeContext);
}