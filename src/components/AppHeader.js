import { Appbar, useTheme } from 'react-native-paper';

// cabeçalho usado nas telas (com onBack mostra a seta de voltar)
export default function AppHeader({ title, onBack, children }) {
  const { colors } = useTheme();
  return (
    <Appbar.Header style={{ backgroundColor: colors.primary }}>
      {onBack ? <Appbar.BackAction iconColor="#fff" onPress={onBack} /> : null}
      <Appbar.Content title={title} titleStyle={{ color: '#fff', fontWeight: '700' }} />
      {children}
    </Appbar.Header>
  );
}
