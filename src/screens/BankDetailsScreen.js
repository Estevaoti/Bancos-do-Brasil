import { ScrollView, View, StyleSheet } from 'react-native';
import { Button, Card, Text, useTheme } from 'react-native-paper';
import { useFavorites } from '../context/FavoritesContext';
import AppHeader from '../components/AppHeader';
import { bankTitle } from '../components/BankCard';

function DetailRow({ label, value }) {
  const text = value === null || value === undefined || value === '' ? 'Não informado' : String(value);
  return (
    <View style={styles.row}>
      <Text variant="labelMedium" style={styles.label}>
        {label}
      </Text>
      <Text variant="bodyLarge">{text}</Text>
    </View>
  );
}

export default function BankDetailsScreen({ route, navigation }) {
  const { colors } = useTheme();
  const { bank } = route.params;
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(bank.ispb);

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <AppHeader title="Detalhes do banco" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        <Card>
          <Card.Content>
            <Text variant="headlineSmall" style={{ color: colors.primary, marginBottom: 12 }}>
              {bankTitle(bank)}
            </Text>
            <DetailRow label="Nome da instituição" value={bank.name} />
            <DetailRow label="Nome completo" value={bank.fullName} />
            <DetailRow label="Código" value={bank.code} />
            <DetailRow label="ISPB" value={bank.ispb} />
          </Card.Content>
        </Card>

        <Button
          mode={favorite ? 'outlined' : 'contained'}
          icon={favorite ? 'heart-off' : 'heart'}
          onPress={() => toggleFavorite(bank)}
          style={styles.button}
        >
          {favorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
        </Button>
        <Button mode="text" icon="arrow-left" onPress={() => navigation.goBack()} style={styles.button}>
          Voltar
        </Button>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { padding: 16 },
  row: { marginBottom: 12 },
  label: { color: '#5c6b80', marginBottom: 2 },
  button: { marginTop: 12 },
});
