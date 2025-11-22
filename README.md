# Nearby - NLW Pocket Mobile

Projeto desenvolvido durante a **NLW (Next Level Week) Pocket Mobile** da Rocketseat. Um aplicativo mobile que permite encontrar mercados próximos, visualizar cupons disponíveis e explorar estabelecimentos por categoria.

## 📱 Sobre o Projeto

O **Nearby** é um aplicativo React Native que utiliza geolocalização para mostrar mercados próximos ao usuário em um mapa interativo. O app permite:

- 📍 Visualizar mercados próximos em um mapa
- 🏷️ Filtrar mercados por categoria
- 🎫 Visualizar cupons disponíveis em cada estabelecimento
- 📞 Acessar informações de contato e endereço dos mercados
- 📋 Ver regras e detalhes de cada estabelecimento

## 🚀 Tecnologias

### Backend (API)

- **Node.js** com **Express**
- **TypeScript**
- **Prisma ORM** com **SQLite**
- **Zod** para validação de dados

### Mobile

- **React Native** 0.81.5
- **Expo** ~54.0.23
- **Expo Router** ~6.0.14 (File-based routing)
- **TypeScript** 5.9.2
- **React Native Maps** para visualização de mapas
- **Expo Location** para geolocalização
- **Axios** para requisições HTTP

## 📁 Estrutura do Projeto

```
nlw-18-react-native/
├── api/                    # Backend API
│   ├── src/
│   │   ├── controllers/   # Controladores das rotas
│   │   ├── routes/        # Definição de rotas
│   │   ├── middlewares/   # Middlewares (error handling)
│   │   ├── database/      # Configuração do Prisma
│   │   └── utils/         # Utilitários
│   └── prisma/            # Schema e migrações do banco
│
└── mobile/                # Aplicativo Mobile
    └── src/
        ├── app/           # Rotas (Expo Router)
        ├── components/    # Componentes reutilizáveis
        ├── services/      # Serviços (API client)
        ├── styles/        # Estilos e temas
        └── utils/         # Utilitários
```

## 🛠️ Pré-requisitos

- **Node.js** (versão 18 ou superior)
- **pnpm** (gerenciador de pacotes)
- **Expo CLI** (instalado globalmente ou via npx)
- Para desenvolvimento mobile: **Expo Go** instalado no dispositivo ou emulador

## 📦 Instalação

### 1. Clone o repositório

```bash
git clone <url-do-repositorio>
cd nlw-18-react-native
```

### 2. Instale as dependências da API

```bash
cd api
pnpm install
```

### 3. Configure o banco de dados

```bash
# Gerar o cliente Prisma
pnpm db:generate

# Executar as migrações
pnpm db:migrate

# Popular o banco com dados iniciais (opcional)
pnpm db:seed
```

### 4. Instale as dependências do Mobile

```bash
cd ../mobile
pnpm install
```

## 🚀 Executando o Projeto

### Backend (API)

Na pasta `api/`:

```bash
# Iniciar o servidor de desenvolvimento
pnpm start

# O servidor estará rodando em http://localhost:3333
```

### Mobile

Na pasta `mobile/`:

```bash
# Iniciar o servidor de desenvolvimento
pnpm start

# Executar no Android
pnpm android

# Executar no iOS
pnpm ios

# Executar na Web
pnpm web
```

> **Nota:** Certifique-se de que a API está rodando antes de iniciar o app mobile, pois o app faz requisições para `http://localhost:3333`.

## 📚 Scripts Disponíveis

### API (`api/package.json`)

- `pnpm start` - Inicia o servidor em modo watch
- `pnpm db:generate` - Gera o cliente Prisma
- `pnpm db:migrate` - Executa as migrações do banco
- `pnpm db:seed` - Popula o banco com dados iniciais

### Mobile (`mobile/package.json`)

- `pnpm start` - Inicia o servidor Expo
- `pnpm android` - Executa no Android
- `pnpm ios` - Executa no iOS
- `pnpm web` - Executa na Web

## 🗄️ Banco de Dados

O projeto utiliza **SQLite** com **Prisma ORM**. O schema define três entidades principais:

- **Category** - Categorias de mercados
- **Market** - Estabelecimentos comerciais
- **Rules** - Regras de cada mercado

## 🔌 Endpoints da API

- `GET /categories` - Lista todas as categorias
- `GET /markets/category/:categoryId` - Lista mercados por categoria
- `GET /market/:id` - Detalhes de um mercado específico
- `GET /coupons` - Lista cupons disponíveis

## 📱 Funcionalidades do App

1. **Tela Inicial (Welcome)**

   - Apresentação do app
   - Passos de uso
   - Botão para começar

2. **Tela Home**

   - Mapa interativo com localização atual
   - Marcadores dos mercados próximos
   - Filtro por categorias
   - Lista de lugares disponíveis

3. **Detalhes do Mercado**
   - Informações completas do estabelecimento
   - Cupons disponíveis
   - Regras e condições
   - Dados de contato

## 👨‍💻 Autor

**Rodrigo Gonçalves** - [@orodrigogo](https://github.com/orodrigogo)

Projeto desenvolvido durante a NLW Pocket Mobile da Rocketseat.

## 📄 Licença

Este projeto está sob a licença ISC.

---

Desenvolvido com ❤️ durante a NLW Pocket Mobile
