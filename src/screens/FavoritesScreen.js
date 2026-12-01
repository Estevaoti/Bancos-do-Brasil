import { View, FlatList, StyleSheet } from 'react-native';
import { useTheme } from 'react-native-paper';
import { useFavorites } from '../context/FavoritesContext';
import AppHeader from '../components/AppHeader';
import BankCard from '../components/BankCard';
import StateMessage from '../components/StateMessage';

export default function FavoritesScreen({ navigation }) {
  const { colors } = useTheme();
  const { favorites, loading, isFavorite, toggleFavorite } = useFavorites();

  const renderBody = () => {
    if (loading) return <StateMessage loading message="Carregando favoritos..." />;
    return (
      <FlatList
        data={favorites}
        keyExtractor={(item) => String(item.ispb)}
        renderItem={({ item }) => (
          <BankCard
            bank={item}
            isFavorite={isFavorite(item.ispb)}
            onToggleFavorite={() => toggleFavorite(item)}
            onPress={() => navigation.navigate('BankDetails', { bank: item })}
          />
        )}
        contentContainerStyle={favorites.length === 0 ? styles.emptyList : styles.list}
        ListEmptyComponent={
          <StateMessage
            title="Nenhum favorito ainda"
            message="Toque no coração de um banco na tela Início para adicioná-lo aqui."
          />
        }
      />
    );
  };

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <AppHeader title="Favoritos" />
      {renderBody()}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  list: { paddingVertical: 16 },
  emptyList: { flexGrow: 1 },
});
