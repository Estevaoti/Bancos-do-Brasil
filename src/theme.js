import { MD3LightTheme } from 'react-native-paper';

// cores do app
const theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#12366b',
    onPrimary: '#ffffff',
    primaryContainer: '#dbe6f7',
    onPrimaryContainer: '#0b2447',
    secondaryContainer: '#e6eefb',
    onSecondaryContainer: '#12366b',
    background: '#f2f5fa',
    surface: '#ffffff',
    success: '#2e7d32',
    elevation: {
      ...MD3LightTheme.colors.elevation,
      level1: '#ffffff',
      level2: '#ffffff',
    },
  },
};

export default theme;
