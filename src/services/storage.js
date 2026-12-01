import AsyncStorage from '@react-native-async-storage/async-storage';

const FAVORITES_KEY = 'bancos_favoritos';

// salva só os campos que vêm da API
function pickBankFields(bank) {
  return {
    ispb: bank.ispb,
    name: bank.name ?? null,
    code: bank.code ?? null,
    fullName: bank.fullName ?? null,
  };
}

// busca os favoritos salvos (se der problema no JSON volta lista vazia)
export async function getFavorites() {
  const raw = await AsyncStorage.getItem(FAVORITES_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

// grava a lista inteira
export async function saveFavorites(list) {
  await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(list));
  return list;
}

export async function addFavorite(bank) {
  const list = await getFavorites();
  if (list.some((item) => item.ispb === bank.ispb)) return list;
  return saveFavorites([...list, pickBankFields(bank)]);
}

export async function removeFavorite(ispb) {
  const list = await getFavorites();
  return saveFavorites(list.filter((item) => item.ispb !== ispb));
}
