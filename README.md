# ParkAI - App Mobile per Parcheggi Intelligenti

ParkAI è una piattaforma mobile innovativa che utilizza l'intelligenza artificiale per semplificare la ricerca e la gestione dei parcheggi a Pisa. L'app combina computer vision, geolocalizzazione e pagamenti integrati per offrire un'esperienza utente completa e moderna.

## 🚗 Caratteristiche Principali

### 📍 Mappatura in Tempo Reale
- **Sistema IA**: Analizza flussi video da telecamere per identificare parcheggi liberi
- **Aggiornamenti Live**: Disponibilità posti aggiornata in tempo reale
- **Mappa Interattiva**: Visualizzazione chiara dei parcheggi con stati colorati

### 📱 App Mobile Intuitiva
- **Ricerca Intelligente**: Trova parcheggi vicini con filtri avanzati
- **Prenotazione Istantanea**: Riserva un posto con pochi tap
- **Navigazione Assistita**: Indicazioni precise verso il parcheggio prenotato

### 💳 Pagamento Integrato
- **Multi-metodo**: Carte, PayPal, Apple Pay, Google Pay
- **Sicurezza SSL**: Crittografia end-to-end per i pagamenti
- **Ricevute Digitali**: Conferme automatiche via email

### 🧭 Navigazione Avanzata
- **GPS Precise**: Indicazioni step-by-step
- **Timer Prenotazione**: 15 minuti per raggiungere il parcheggio
- **Integrazione Mappe**: Apertura app navigazione native

## 🛠 Tecnologie Utilizzate

- **React Native**: Framework mobile cross-platform
- **Expo**: Toolchain per sviluppo rapido
- **React Navigation**: Navigazione tra schermate
- **React Native Maps**: Integrazione mappe
- **React Native Paper**: Design system Material Design
- **Expo Location**: Servizi di geolocalizzazione
- **WebSocket**: Aggiornamenti in tempo reale

## 📦 Installazione

### Prerequisiti
- Node.js (versione 16 o superiore)
- npm o yarn
- Expo CLI
- Dispositivo mobile o emulatore

### Setup
```bash
# Clona il repository
git clone https://github.com/your-username/parkai.git
cd parkai

# Installa le dipendenze
npm install

# Avvia l'app
npm start
```

### Sviluppo
```bash
# Avvia su Android
npm run android

# Avvia su iOS
npm run ios

# Avvia su web
npm run web
```

## 🏗 Architettura dell'App

### Struttura Progetto
```
src/
├── screens/           # Schermate principali
│   ├── HomeScreen.js
│   ├── ParkingDetailsScreen.js
│   ├── PaymentScreen.js
│   ├── NavigationGuideScreen.js
│   └── ProfileScreen.js
├── hooks/            # Hook personalizzati
│   └── useRealtimeUpdates.js
├── services/         # Servizi backend
│   └── RealtimeService.js
└── styles/           # Temi e stili
    └── theme.js
```

### Componenti Principali

#### 🏠 HomeScreen
- Mappa interattiva con marker parcheggi
- Ricerca e filtri avanzati
- Lista parcheggi compatta
- Indicatore connessione real-time

#### 📋 ParkingDetailsScreen
- Informazioni dettagliate parcheggio
- Selezione durata sosta
- Prenotazione istantanea
- Servizi disponibili

#### 💳 PaymentScreen
- Metodi di pagamento multipli
- Validazione dati carta
- Sicurezza SSL
- Conferma pagamento

#### 🧭 NavigationGuideScreen
- Navigazione GPS
- Timer prenotazione
- Indicazioni step-by-step
- Conferma arrivo

#### 👤 ProfileScreen
- Gestione profilo utente
- Cronologia prenotazioni
- Impostazioni app
- Statistiche personali

## 🔄 Aggiornamenti in Tempo Reale

### Servizio WebSocket
- Connessione persistente per aggiornamenti live
- Riconnessione automatica
- Gestione errori robusta

### Hook Personalizzati
- `useRealtimeUpdates`: Aggiornamenti generali
- `useParkingMonitor`: Monitoraggio parcheggi specifici
- `usePushNotifications`: Gestione notifiche

### Notifiche Push
- Prenotazioni in scadenza
- Parcheggi disponibili
- Conferme pagamento
- Aggiornamenti critici

## 🎨 Design System

### Tema Material Design
- Colori: Verde primario (#2E7D32), Accent (#4CAF50)
- Tipografia: Roboto font family
- Componenti: React Native Paper
- Icone: Ionicons

### UX Ottimizzata
- Navigazione intuitiva con tab bar
- Feedback visivo per azioni
- Loading states e animazioni
- Gestione errori user-friendly

## 📱 Funzionalità Avanzate

### Geolocalizzazione
- Rilevamento posizione automatico
- Calcolo distanze parcheggi
- Navigazione GPS integrata

### Sicurezza
- Crittografia dati sensibili
- Validazione input robusta
- Gestione permessi granulare

### Performance
- Lazy loading componenti
- Ottimizzazione immagini
- Caching dati locali

## 🚀 Roadmap Futura

### Fase 1 - MVP ✅
- [x] App mobile base
- [x] Mappa parcheggi
- [x] Sistema prenotazioni
- [x] Pagamenti integrati

### Fase 2 - Avanzata 🔄
- [ ] Integrazione AI reale
- [ ] Notifiche push native
- [ ] Sistema rating parcheggi
- [ ] Prenotazioni ricorrenti

### Fase 3 - Enterprise 📋
- [ ] Dashboard amministratore
- [ ] Analytics avanzate
- [ ] Integrazione sensori IoT
- [ ] API pubbliche

## 🤝 Contributi

1. Fork del repository
2. Crea feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit modifiche (`git commit -m 'Add AmazingFeature'`)
4. Push branch (`git push origin feature/AmazingFeature`)
5. Apri Pull Request

## 📄 Licenza

Distribuito sotto licenza MIT. Vedi `LICENSE` per maggiori informazioni.

## 📞 Supporto

- Email: support@parkai.it
- Documentazione: [docs.parkai.it](https://docs.parkai.it)
- Issues: [GitHub Issues](https://github.com/your-username/parkai/issues)

---

**ParkAI** - Rivoluzionando la gestione dei parcheggi con l'Intelligenza Artificiale 🚗✨
