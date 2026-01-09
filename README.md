# Blog App - React Native com Expo

Um aplicativo móvel para um blog educacional onde alunos e professores podem interagir com posts. Professores têm permissões adicionais para criar, editar e excluir posts, além de gerenciar usuários (alunos e professores). O app inclui autenticação JWT, navegação dinâmica e funcionalidades de CRUD completas.

## Funcionalidades

- **Autenticação**: Login e registro de usuários (alunos ou professores) com validação de token JWT e expiração automática.
- **Gerenciamento de Posts**:
  - Listagem com busca debounced, scroll infinito e pull-to-refresh.
  - Criação, edição e exclusão de posts (apenas professores).
  - Detalhes de posts com navegação dinâmica.
- **Gerenciamento de Usuários**:
  - Listagem filtrada por role (alunos/professores) no front-end.
  - Edição de email e senha (sem alteração de role).
  - Exclusão de usuários (apenas professores).
- **Navegação**: Tabs para Home e Explorar, com proteção de rotas baseada em autenticação e role.
- **UX/UI**: Design responsivo, safe area para dispositivos com notch, animações, acessibilidade e validação de formulários.

## Tecnologias Usadas

- **React Native**: Framework para desenvolvimento mobile.
- **Expo**: Plataforma para build e deploy, com Expo Router para navegação.
- **Zustand**: Gerenciamento de estado global (autenticação).
- **React Hook Form + Yup**: Validação de formulários.
- **Expo Vector Icons**: Ícones para UI.
- **React Native Safe Area Context**: Ajustes para safe area.
- **TypeScript**: Tipagem estática.

## Pré-requisitos

- **Node.js** (versão 18 ou superior).
- **Expo CLI**: Instale globalmente com `npm install -g @expo/cli`.
- **Backend**: Um servidor rodando em `http://localhost:3010` com endpoints para posts e usuários (ver seção API Endpoints).
- **Dispositivo ou Emulador**: iOS Simulator, Android Emulator ou dispositivo físico.

## Instalação e Configuração

Instale as dependências:

Copy code
`npm install`

## Como Rodar

Inicie o backend: Certifique-se de que o servidor esteja rodando em http://localhost:3010.

Execute o app:

`npx expo start`

Escolha um dispositivo/emulador ou use o QR code para abrir no Expo Go.

Build para produção (opcional):

`expo build:android` # Para Android
`expo build:ios` # Para iOS

## Estrutura do Projeto

```
├── app/
│   ├── _layout.tsx              # Layout raiz com AuthProvider
│   ├── login.tsx                # Tela de login
│   ├── register.tsx             # Tela de registro
│   └── (tabs)/
│       ├── _layout.tsx          # Layout das tabs
│       ├── index.tsx            # Home (lista de posts)
│       ├── post/
│       │   ├── [id].tsx         # Detalhes do post
│       │   ├── edit.tsx         # Edição de post
│       │   └── create.tsx       # Criação de post
│       └── users/
│           ├── _layout.tsx      # Proteção para professores
│           ├── students.tsx     # Gerenciamento de alunos
│           └── professors.tsx   # Gerenciamento de professores
├── components/ui/
│   ├── Button/
│   ├── ButtonIcon/
│   └── Input/
├── stores/
│   └── AuthStore.ts             # Store de autenticação
├── assets/
│   └── images/                  # Imagens (logo, etc.)
├── .env                         # Variáveis de ambiente
├── babel.config.js              # Configuração do Babel
├── package.json                 # Dependências
└── README.md                    # Este arquivo
```

## Rotas

- /: Redireciona para /login se não autenticado.
- /login: Tela de login.
- /register: Tela de registro.
- /(tabs)/: Grupo de tabs (Home e Explorar).
- /(tabs)/index: Home com lista de posts.
- /(tabs)/post/[id]: Detalhes de um post específico.
- /(tabs)/post/edit: Edição de post (passa ID via params).
- /(tabs)/post/create: Criação de post (professores).
- /(tabs)/users/students: Gerenciamento de alunos (professores).
- /(tabs)/users/professors: Gerenciamento de professores (professores).

## API Endpoints

O app consome os seguintes endpoints do backend (assumindo EXPO_BACKEND_URL=http://localhost:3010):

### Autenticação:

- POST /auth/login: Login (retorna access_token).
- POST /auth/register: Registro (envia email, password, role).

### Posts:

- GET /posts/search?q={query}&page={page}&limit={limit}: Busca posts paginados.
- GET /posts/{id}: Detalhes de um post.
- POST /posts: Criar post (envia title, author, content).
- PUT /posts/{id}: Editar post (envia title, author, content).
- DELETE /posts/{id}: Excluir post.

### Usuários:

- GET /users: Lista todos os usuários (filtrado no front por role).
- PUT /users/{userId}: Editar usuário (envia email, password; role não editável).
- DELETE /users/{userId}: Excluir usuário.

## Pontos Importantes

#### Proteção de Rotas:

Rotas de gerenciamento (posts e usuários) são acessíveis apenas para usuários autenticados com role "professor". O app redireciona automaticamente para login se necessário.
Filtragem de Usuários: Como o endpoint /users não suporta filtro por role, a filtragem é feita no front-end após buscar todos os usuários.

#### Debounce na Busca:

A busca de posts aguarda 500ms após a última digitação para evitar chamadas excessivas à API.

##### Refresh Automático:

A Home recarrega dados ao focar; detalhes recarregam após edição.

##### Compatibilidade:

Funciona em iOS e Android. Teste em dispositivos reais para melhor experiência.

##### Segurança:

Tokens JWT são armazenados localmente e verificados em cada requisição.

##### Erros:

Tratamento de erros com Alert nativo; validação de formulários com Yup.
Performance: Scroll infinito, lazy loading e otimização de re-renders.

---

Feito com ❤️ no Tech Challenge.
