import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { Snackbar, useTheme } from 'react-native-paper';
import { getFavorites, addFavorite, removeFavorite } from '../services/storage';

const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const theme = useTheme();
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [snack, setSnack] = useState({ visible: false, text: '', error: false });
  const busy = useRef(false); // não deixa gravar duas vezes ao mesmo tempo

  const notify = useCallback((text, error = false) => {
    setSnack({ visible: true, text, error });
  }, []);

  // carrega os favoritos quando o app abre
  useEffect(() => {
    (async () => {
      try {
        setFavorites(await getFavorites());
      } catch {
        notify('Não foi possível ler os favoritos salvos.', true);
      } finally {
        setLoading(false);
      }
    })();
  }, [notify]);

  const ids = useMemo(() => new Set(favorites.map((item) => item.ispb)), [favorites]);
  const isFavorite = useCallback((ispb) => ids.has(ispb), [ids]);

  const toggleFavorite = useCallback(
    async (bank) => {
      if (busy.current) return;
      busy.current = true;
      const exists = ids.has(bank.ispb);
      try {
        const updated = exists ? await removeFavorite(bank.ispb) : await addFavorite(bank);
        setFavorites(updated);
        notify(exists ? 'Banco removido dos favoritos.' : 'Banco adicionado aos favoritos.');
      } catch {
        notify('Não foi possível salvar a alteração. Tente novamente.', true);
      } finally {
        busy.current = false;
      }
    },
    [ids, notify]
  );

  const value = useMemo(
    () => ({ favorites, loading, isFavorite, toggleFavorite }),
    [favorites, loading, isFavorite, toggleFavorite]
  );

  return (
    <FavoritesContext.Provider value={value}>
      {children}
      <Snackbar
        visible={snack.visible}
        onDismiss={() => setSnack((s) => ({ ...s, visible: false }))}
        duration={2500}
        style={{ backgroundColor: snack.error ? theme.colors.error : theme.colors.success }}
        wrapperStyle={{ bottom: 64 }}
      >
        {snack.text}
      </Snackbar>
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) throw new Error('useFavorites deve ser usado dentro de FavoritesProvider');
  return context;
}
