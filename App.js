import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { PaperProvider } from 'react-native-paper';
import theme from './src/theme';
import { FavoritesProvider } from './src/context/FavoritesContext';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return (
    <SafeAreaProvider>
      <PaperProvider theme={theme}>
        <FavoritesProvider>
          <StatusBar style="light" />
          <AppNavigator />
        </FavoritesProvider>
      </PaperProvider>
    </SafeAreaProvider>
  );
}
