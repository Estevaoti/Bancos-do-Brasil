import { useCallback, useEffect, useRef, useState } from 'react';
import { View, FlatList, RefreshControl, StyleSheet } from 'react-native';
import { Appbar, Text, useTheme } from 'react-native-paper';
import { fetchBanks } from '../services/api';
import { useFavorites } from '../context/FavoritesContext';
import AppHeader from '../components/AppHeader';
import BankCard from '../components/BankCard';
import StateMessage from '../components/StateMessage';

function friendlyError(code) {
  if (code === 'TIMEOUT') return 'A conexão demorou demais. Tente novamente.';
  if (code === 'NETWORK') return 'Não foi possível conectar. Verifique sua internet.';
  if (code.startsWith('HTTP_')) return 'O serviço está indisponível no momento. Tente mais tarde.';
  return 'Recebemos uma resposta inesperada do servidor.';
}

export default function HomeScreen({ navigation }) {
  const { colors } = useTheme();
  const { favorites, isFavorite, toggleFavorite } = useFavorites();
  const [banks, setBanks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const inFlight = useRef(false); // evita buscar duas vezes junto
  const controller = useRef(null);

  const load = useCallback(async (isRefresh = false) => {
    if (inFlight.current) return;
    inFlight.current = true;
    controller.current = new AbortController();
    isRefresh ? setRefreshing(true) : setLoading(true);
    setError(null);

    try {
      setBanks(await fetchBanks(controller.current.signal));
    } catch (e) {
      if (e.message === 'CANCELLED') return;
      setError(friendlyError(e.message));
    } finally {
      inFlight.current = false;
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    load();
    return () => controller.current?.abort();
  }, [load]);

  const renderBody = () => {
    if (loading) return <StateMessage loading message="Carregando bancos..." />;
    if (error && banks.length === 0)
      return <StateMessage title="Ops!" message={error} onRetry={() => load()} />;
    return (
      <FlatList
        data={banks}
        extraData={favorites}
        keyExtractor={(item, index) => `${item.ispb}-${index}`}
        renderItem={({ item }) => (
          <BankCard
            bank={item}
            isFavorite={isFavorite(item.ispb)}
            onToggleFavorite={() => toggleFavorite(item)}
            onPress={() => navigation.navigate('BankDetails', { bank: item })}
          />
        )}
        contentContainerStyle={banks.length === 0 ? styles.emptyList : styles.list}
        ListHeaderComponent={
          error ? (
            <Text variant="bodyMedium" style={[styles.inlineError, { color: colors.error }]}>
              {error}
            </Text>
          ) : null
        }
        ListEmptyComponent={
          <StateMessage title="Nenhum dado disponível" message="A API não retornou nenhum banco." />
        }
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => load(true)} />}
      />
    );
  };

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <AppHeader title="Bancos do Brasil">
        <Appbar.Action
          icon="refresh"
          iconColor="#fff"
          accessibilityLabel="Atualizar"
          onPress={() => load(true)}
          disabled={loading || refreshing}
        />
      </AppHeader>
      {renderBody()}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  list: { paddingVertical: 16 },
  emptyList: { flexGrow: 1 },
  inlineError: { textAlign: 'center', marginHorizontal: 16, marginBottom: 12 },
});
