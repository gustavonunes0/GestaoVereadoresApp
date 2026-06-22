# Gestão Vereadores App

Aplicativo mobile para gestão de vereadores, construído com Expo + React Native + TypeScript.

## Stack

- **Expo SDK 52** com **expo-router** (file-based routing)
- **TanStack Query** — estado de servidor
- **Zustand** — estado global de cliente
- **Zod** — validação de schemas
- **React Hook Form** — formulários
- **Axios** — HTTP client
- **expo-secure-store** — tokens seguros

## Estrutura

```
src/
├── app/           # Rotas (expo-router)
├── features/      # Domínios (auth, etc.)
├── components/    # Design system
├── lib/           # Infra (API, storage)
├── store/         # Zustand stores
├── config/        # Env e constantes
├── styles/        # Tema e tokens
└── hooks/         # Hooks globais
```

## Começando

```bash
# Instalar dependências
npm install

# Copiar variáveis de ambiente
cp .env.example .env

# Iniciar o app
npm start
```

## Scripts

| Comando        | Descrição              |
|----------------|------------------------|
| `npm start`    | Inicia o Expo          |
| `npm run lint` | Executa ESLint         |
| `npm run typecheck` | Verifica tipos    |
| `npm test`     | Executa testes         |

## Variáveis de ambiente

| Variável               | Descrição        | Padrão                      |
|------------------------|------------------|-----------------------------|
| `EXPO_PUBLIC_API_URL`  | URL base da API  | `http://localhost:3000/api` |
