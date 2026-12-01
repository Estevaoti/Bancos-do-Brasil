import { View, StyleSheet } from 'react-native';
import { ActivityIndicator, Button, Text, useTheme } from 'react-native-paper';

// carregando, erro e lista vazia
export default function StateMessage({ loading, title, message, onRetry }) {
  const { colors } = useTheme();
  return (
    <View style={styles.container}>
      {loading ? <ActivityIndicator size="large" color={colors.primary} /> : null}
      {title ? (
        <Text variant="titleMedium" style={styles.title}>
          {title}
        </Text>
      ) : null}
      {message ? (
        <Text variant="bodyMedium" style={styles.message}>
          {message}
        </Text>
      ) : null}
      {onRetry ? (
        <Button mode="contained" onPress={onRetry} style={styles.button}>
          Tentar novamente
        </Button>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  title: { marginTop: 12, textAlign: 'center' },
  message: { marginTop: 6, textAlign: 'center', color: '#5c6b80' },
  button: { marginTop: 16 },
});
