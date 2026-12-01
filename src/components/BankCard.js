import { StyleSheet, View } from 'react-native';
import { Button, Card, Chip, IconButton, Text, useTheme } from 'react-native-paper';

// name, code e fullName podem vir nulos na API
export function bankTitle(bank) {
  return bank.name || bank.fullName || 'Instituição sem nome informado';
}

export default function BankCard({ bank, isFavorite, onToggleFavorite, onPress }) {
  const { colors } = useTheme();
  const title = bankTitle(bank);
  const showFullName = bank.fullName && bank.fullName !== title;

  return (
    <Card style={styles.card}>
      <Card.Content>
        <Text variant="titleMedium" style={{ color: colors.primary }}>
          {title}
        </Text>
        {showFullName ? (
          <Text variant="bodySmall" style={styles.full}>
            {bank.fullName}
          </Text>
        ) : null}
        <View style={styles.row}>
          <Chip compact>Código: {bank.code ?? '—'}</Chip>
          <Chip compact>ISPB: {bank.ispb}</Chip>
        </View>
      </Card.Content>
      <Card.Actions>
        <IconButton
          icon={isFavorite ? 'heart' : 'heart-outline'}
          iconColor={isFavorite ? colors.error : colors.primary}
          accessibilityLabel={isFavorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
          onPress={onToggleFavorite}
        />
        <Button mode="contained-tonal" icon="information-outline" onPress={onPress}>
          Detalhes
        </Button>
      </Card.Actions>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { marginHorizontal: 16, marginBottom: 12 },
  full: { marginTop: 4, color: '#5c6b80' },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 10 },
});
