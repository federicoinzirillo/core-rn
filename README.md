# Core RN - React Native Template

![React Native](https://img.shields.io/badge/React%20Native-0.81-blue.svg)
![Expo SDK](https://img.shields.io/badge/Expo%20SDK-54-black.svg)
![React](https://img.shields.io/badge/React-19.1-61DAFB.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6.svg)
![License](https://img.shields.io/badge/License-MIT-green.svg)

Un template React Native moderno costruito con le migliori tecnologie e pratiche del settore. Ottimizzato per performance, developer experience e scalabilità.

## ✨ Caratteristiche Principali

- 🚀 **React Native 0.81.4** con **New Architecture** abilitata
- ⚛️ **React 19.1** - Ultima versione con React Compiler sperimentale
- 📱 **Expo SDK 54** - Workflow moderno e semplificato
- 🧭 **Expo Router** - File-based routing per navigation nativa
- 🎨 **NativeWind 4.2** - Tailwind CSS per React Native
- 🎯 **TypeScript 5.9** - Type safety completa
- 🔄 **TanStack Query 5** - Data fetching, caching e synchronization intelligente
- 🧠 **Zustand 5** - State management minimalista e performante
- 📝 **React Hook Form + Zod** - Gestione forms type-safe
- ✨ **Reanimated 4** - Animazioni native ad alte performance
- 🛠️ **Biome 2.2** - Linting e formatting next-gen
- 🎣 **Husky + lint-staged** - Git hooks per qualità del codice

## 🏗️ Architettura del Progetto

```
core-rn/
├── 📱 app/                    # Expo Router (file-based routing)
│   ├── (tabs)/               # Tab navigation
│   │   ├── _layout.tsx       # Tab layout
│   │   ├── index.tsx         # Home screen
│   │   └── explore.tsx       # Explore screen
│   ├── _layout.tsx           # Root layout
│   ├── modal.tsx             # Modal screens
│   └── +not-found.tsx        # 404 handling
├── 🧩 components/            # Componenti riutilizzabili
│   ├── ui/                   # UI primitives
│   └── forms/                # Form components
├── 🎣 hooks/                 # Custom hooks
├── 📚 lib/                   # Utilities e configurazioni
│   ├── store.ts              # Zustand store
│   ├── api.ts                # API client
│   └── validations.ts        # Zod schemas
├── 🎨 constants/             # Costanti (theme, colors, etc.)
├── 🖼️ assets/               # Assets statici
├── 📄 global.css             # Stili globali TailwindCSS
└── ⚙️ Config files           # Configurazioni varie
```

## 🚀 Quick Start

### Prerequisiti
- Node.js 18+ 
- npm o yarn
- Expo CLI (`npm install -g @expo/cli`)

### Installazione
```bash
# Clona il repository
git clone https://github.com/USERNAME/core-rn.git
cd core-rn

# Installa le dipendenze
npm install

# Avvia il development server
npm start
```

### Sviluppo
```bash
# Avvia su iOS Simulator
npm run ios

# Avvia su Android Emulator  
npm run android

# Avvia su web browser
npm run web

# Type checking
npm run type-check

# Linting e formatting
npm run lint
npm run lint:fix
```

## 📦 Stack Tecnologico Dettagliato

### Core Framework
- **React Native 0.81.4** - Framework multipiattaforma
- **React 19.1** - Libreria UI con React Compiler
- **Expo SDK 54** - Piattaforma di sviluppo
- **TypeScript 5.9** - Superset tipizzato di JavaScript

### Navigation & Routing
- **Expo Router 6** - File-based routing system
- **React Navigation Elements** - Componenti navigation

### Styling & UI
- **NativeWind 4.2** - Tailwind CSS per React Native
- **Expo Vector Icons** - Set di icone completo
- **Expo Symbols** - SF Symbols per iOS

### State Management & Data
- **Zustand 5.0** - State management leggero
- **TanStack Query 5.89** - Server state management
- **React Hook Form 7.63** - Gestione form performante
- **Zod 3.25** - Schema validation

### Animations & Gestures
- **Reanimated 4.1** - Animazioni native
- **Gesture Handler 2.28** - Gestione gesture native

### Development Tools
- **Biome 2.2** - Linter e formatter all-in-one
- **Husky 9.1** - Git hooks
- **lint-staged 16.1** - Lint su file staged

### Performance & Quality
- **Expo Dev Client** - Custom development builds
- **New Architecture enabled** - Performance ottimizzate
- **React Compiler experimental** - Ottimizzazioni automatiche

## 🎨 Styling con NativeWind

Il progetto usa **NativeWind 4**, che porta Tailwind CSS su React Native:

```tsx
// Esempio di componente
export function Button({ title, onPress }: ButtonProps) {
  return (
    <Pressable 
      className="bg-blue-500 px-6 py-3 rounded-lg active:bg-blue-600"
      onPress={onPress}
    >
      <Text className="text-white font-semibold text-center">
        {title}
      </Text>
    </Pressable>
  );
}
```

### Dark Mode Support
```tsx
// Supporto automatico dark mode
<View className="bg-white dark:bg-gray-900">
  <Text className="text-gray-900 dark:text-white">
    Hello World
  </Text>
</View>
```

## 🧠 State Management con Zustand

Store globale semplice e type-safe:

```typescript
// lib/store.ts
export const useAppStore = create<AppState>()((set) => ({
  user: null,
  theme: 'system',
  setUser: (user) => set({ user, isAuthenticated: !!user }),
  setTheme: (theme) => set({ theme }),
}));

// Utilizzo nei componenti
const { user, setUser } = useAppStore();
```

## 📡 Data Fetching con TanStack Query

```typescript
// Custom hook per API calls
export function useUsers() {
  return useQuery({
    queryKey: ['users'],
    queryFn: () => apiClient.get('/users'),
    staleTime: 5 * 60 * 1000, // 5 minuti
  });
}

// Utilizzo
const { data: users, isLoading, error } = useUsers();
```

## 📝 Forms con React Hook Form + Zod

```typescript
// Schema validation
const loginSchema = z.object({
  email: z.string().email('Email non valida'),
  password: z.string().min(6, 'Password minimo 6 caratteri'),
});

// Hook del form
const { control, handleSubmit, formState: { errors } } = useForm({
  resolver: zodResolver(loginSchema)
});
```

## 🎯 File-based Routing

```
app/
├── _layout.tsx          # Layout root
├── (tabs)/             # Group di tabs
│   ├── _layout.tsx     # Layout tabs
│   ├── index.tsx       # Tab Home → /
│   └── profile.tsx     # Tab Profile → /profile
├── modal.tsx           # Modal → /modal
└── user/[id].tsx       # Dynamic → /user/123
```

## 📱 Platform Support

- ✅ **iOS** - Simulatore e dispositivi fisici
- ✅ **Android** - Emulatori e dispositivi fisici  
- ✅ **Web** - Browser moderni
- 🔄 **Expo Go** - Per testing rapido

## 🛠️ Scripts Disponibili

```bash
npm start          # Avvia development server
npm run ios        # Avvia su iOS
npm run android    # Avvia su Android  
npm run web        # Avvia su web
npm run lint       # Controlla il codice
npm run lint:fix   # Corregge automaticamente
npm run type-check # Type checking TypeScript
```

## 📚 Struttura Consigliata per Scaling

### Per app piccole-medie:
- Mantieni la struttura attuale
- Usa feature folders in `components/`

### Per app enterprise:
```
src/
├── features/           # Feature-based organization
│   ├── auth/          # Login, register, etc.
│   ├── profile/       # User profile
│   └── dashboard/     # Dashboard feature
├── shared/            # Codice condiviso
│   ├── components/    # UI components
│   ├── hooks/         # Custom hooks
│   ├── utils/         # Utilities
│   └── types/         # Type definitions
└── app/              # Expo Router
```

## 🔧 Configurazione Ambiente

### Environment Variables
```bash
# .env.local
EXPO_PUBLIC_API_URL=https://api.yourapp.com
EXPO_PUBLIC_ENV=development
```

### VS Code Extensions Consigliate
- ES7+ React/Redux/React-Native snippets
- TypeScript Importer
- Tailwind CSS IntelliSense
- Biome (formato e lint)

## 📈 Performance Tips

1. **Usa React.memo** per componenti expensive
2. **Lazy loading** con React.lazy per schermate pesanti  
3. **Ottimizza immagini** con expo-image
4. **Usa FlatList** per liste lunghe
5. **Abilita Hermes** in produzione

## 🚀 Deployment

### Build di produzione:
```bash
# iOS
eas build --platform ios

# Android  
eas build --platform android

# Web
npx expo export --platform web
```

## 🤝 Contributing

1. Fork il progetto
2. Crea il tuo feature branch (`git checkout -b feature/amazing-feature`)
3. Commit le modifiche (`git commit -m 'Add amazing feature'`)
4. Push al branch (`git push origin feature/amazing-feature`)
5. Apri una Pull Request

## 📄 License

Questo progetto è rilasciato sotto licenza MIT. Vedi `LICENSE` file per dettagli.

## 🙏 Ringraziamenti

- [Expo Team](https://expo.dev) per l'incredibile piattaforma
- [NativeWind](https://nativewind.dev) per Tailwind su React Native
- [TanStack](https://tanstack.com) per Query
- Tutta la community React Native

---

**Costruito con ❤️ per lo sviluppo React Native moderno**