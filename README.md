Bancos do Brasil

Aplicativo feito com React Native e Expo que mostra a lista de bancos do Brasil usando a BrasilAPI. Dá para ver os detalhes de cada banco e salvar os favoritos no próprio celular.

TECNOLOGIAS

React Native e Expo (JavaScript)
Fetch API
React Navigation (Stack e Bottom Tabs)
React Native Paper
AsyncStorage

API UTILIZADA

BrasilAPI, endpoint de bancos: https://brasilapi.com.br/api/banks/v1
É uma API pública e não precisa de chave.
Campos usados: ispb, name, code e fullName. Alguns bancos vêm sem nome ou sem código, então o app mostra um traço ou "Não informado" nesses casos.

TELAS

Início: busca os bancos na API e mostra em cards com nome, nome completo, código e ISPB. Cada card tem o botão Detalhes e o coração para favoritar. Tem botão de atualizar no cabeçalho, puxar a lista para baixo também atualiza, e aparecem o indicador de carregamento e as mensagens de erro.

Favoritos: lista os bancos que o usuário favoritou. Dá para remover pelo coração ou abrir os detalhes. Se não tiver nenhum, aparece uma mensagem avisando.

Detalhes do banco: mostra nome, nome completo, código e ISPB, com botão para adicionar ou remover dos favoritos e botão para voltar.

NAVEGAÇÃO

As abas de baixo (Início e Favoritos) usam o Bottom Tab Navigator. A tela de Detalhes fica em um Stack Navigator por cima das abas, então abre tanto pelo Início quanto pelos Favoritos e o botão voltar retorna para a tela de onde veio. A lista de bancos é buscada só uma vez, ao abrir o app, e não é buscada de novo ao trocar de tela.

ASYNCSTORAGE

Os favoritos são salvos no AsyncStorage com a chave bancos_favoritos, guardando ispb, name, code e fullName de cada banco. O arquivo src/services/storage.js tem as funções para buscar, adicionar, remover e salvar a lista. Quando o app abre, os favoritos são carregados do aparelho, então continuam salvos mesmo depois de fechar e abrir de novo. Se der erro ao ler ou gravar, o app mostra um aviso na tela.

ESTRUTURA DO PROJETO

App.js: configura o tema e a navegação
src/theme.js: cores do app
src/navigation/AppNavigator.js: abas e stack
src/context/FavoritesContext.js: favoritos compartilhados entre as telas
src/services/api.js: chamada à BrasilAPI
src/services/storage.js: funções do AsyncStorage
src/screens: HomeScreen, FavoritesScreen e BankDetailsScreen
src/components: AppHeader, BankCard e StateMessage

COMO INSTALAR E EXECUTAR

Precisa ter o Node.js instalado e o app Expo Go no celular.

1. Clone o repositório e entre na pasta do projeto.
2. Rode: npm install
3. Rode: npx expo start
4. Escaneie o QR code com o Expo Go (Android) ou com a câmera (iPhone). O celular e o computador precisam estar na mesma rede Wi-Fi. Se não conectar, use: npx expo start --tunnel

Se for criar o projeto do zero, as bibliotecas usadas são instaladas com:

npx expo install @react-navigation/native @react-navigation/native-stack @react-navigation/bottom-tabs react-native-screens react-native-safe-area-context @react-native-async-storage/async-storage
npm install react-native-paper
