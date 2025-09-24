// Servizio per aggiornamenti in tempo reale dei parcheggi
class RealtimeParkingService {
  constructor() {
    this.listeners = new Map();
    this.isConnected = false;
    this.reconnectAttempts = 0;
    this.maxReconnectAttempts = 5;
    this.reconnectDelay = 1000;
  }

  // Simula connessione WebSocket
  connect() {
    console.log('Connessione al servizio di aggiornamenti in tempo reale...');
    
    // Simula connessione WebSocket
    this.isConnected = true;
    this.startMockUpdates();
    
    return Promise.resolve();
  }

  disconnect() {
    console.log('Disconnessione dal servizio di aggiornamenti...');
    this.isConnected = false;
    this.listeners.clear();
  }

  // Registra listener per aggiornamenti
  subscribe(listenerId, callback) {
    this.listeners.set(listenerId, callback);
    console.log(`Listener registrato: ${listenerId}`);
  }

  // Rimuove listener
  unsubscribe(listenerId) {
    this.listeners.delete(listenerId);
    console.log(`Listener rimosso: ${listenerId}`);
  }

  // Simula aggiornamenti in tempo reale
  startMockUpdates() {
    if (!this.isConnected) return;

    // Simula aggiornamenti ogni 30 secondi
    this.updateInterval = setInterval(() => {
      this.broadcastMockUpdate();
    }, 30000);

    // Simula aggiornamenti immediati per eventi critici
    this.criticalUpdateInterval = setInterval(() => {
      if (Math.random() < 0.1) { // 10% di probabilità
        this.broadcastCriticalUpdate();
      }
    }, 10000);
  }

  // Broadcast aggiornamento mock
  broadcastMockUpdate() {
    const mockUpdate = {
      type: 'parking_update',
      timestamp: new Date().toISOString(),
      data: this.generateMockParkingData(),
    };

    this.broadcastToListeners(mockUpdate);
  }

  // Broadcast aggiornamento critico (parcheggio pieno/libero)
  broadcastCriticalUpdate() {
    const criticalUpdate = {
      type: 'critical_update',
      timestamp: new Date().toISOString(),
      data: this.generateCriticalUpdate(),
    };

    this.broadcastToListeners(criticalUpdate);
  }

  // Genera dati mock per parcheggi
  generateMockParkingData() {
    const parkingIds = [1, 2, 3, 4];
    const updates = [];

    parkingIds.forEach(id => {
      if (Math.random() < 0.3) { // 30% di probabilità di aggiornamento per parcheggio
        updates.push({
          parkingId: id,
          availableSpots: Math.floor(Math.random() * 50) + 1,
          status: Math.random() > 0.1 ? 'available' : 'full',
          lastUpdated: new Date().toISOString(),
        });
      }
    });

    return updates;
  }

  // Genera aggiornamento critico
  generateCriticalUpdate() {
    const parkingId = Math.floor(Math.random() * 4) + 1;
    const status = Math.random() > 0.5 ? 'full' : 'available';
    
    return {
      parkingId,
      status,
      availableSpots: status === 'full' ? 0 : Math.floor(Math.random() * 20) + 1,
      message: status === 'full' 
        ? 'Parcheggio pieno!' 
        : 'Posti disponibili!',
      timestamp: new Date().toISOString(),
    };
  }

  // Invia aggiornamento a tutti i listener
  broadcastToListeners(update) {
    this.listeners.forEach((callback, listenerId) => {
      try {
        callback(update);
      } catch (error) {
        console.error(`Errore nel listener ${listenerId}:`, error);
      }
    });
  }

  // Simula notifica push
  sendPushNotification(title, body, data = {}) {
    const notification = {
      title,
      body,
      data,
      timestamp: new Date().toISOString(),
    };

    // In una app reale, qui si integrerebbe con Expo Notifications
    console.log('Notifica push:', notification);
    
    // Simula invio notifica
    this.broadcastToListeners({
      type: 'push_notification',
      data: notification,
    });
  }

  // Simula notifica di prenotazione scaduta
  notifyReservationExpiring(reservationCode, minutesLeft) {
    this.sendPushNotification(
      'Prenotazione in scadenza',
      `La tua prenotazione ${reservationCode} scade tra ${minutesLeft} minuti`,
      {
        reservationCode,
        minutesLeft,
        type: 'reservation_expiring',
      }
    );
  }

  // Simula notifica di parcheggio trovato
  notifyParkingFound(parkingName, distance) {
    this.sendPushNotification(
      'Parcheggio disponibile!',
      `${parkingName} ha posti liberi (${distance} km da te)`,
      {
        parkingName,
        distance,
        type: 'parking_found',
      }
    );
  }

  // Simula notifica di pagamento
  notifyPaymentConfirmation(amount, parkingName) {
    this.sendPushNotification(
      'Pagamento confermato',
      `Pagamento di €${amount} per ${parkingName} elaborato con successo`,
      {
        amount,
        parkingName,
        type: 'payment_confirmation',
      }
    );
  }

  // Ottieni stato connessione
  getConnectionStatus() {
    return {
      connected: this.isConnected,
      listenersCount: this.listeners.size,
      reconnectAttempts: this.reconnectAttempts,
    };
  }

  // Simula riconnessione automatica
  reconnect() {
    if (this.reconnectAttempts >= this.maxReconnectAttempts) {
      console.error('Numero massimo di tentativi di riconnessione raggiunto');
      return;
    }

    this.reconnectAttempts++;
    console.log(`Tentativo di riconnessione ${this.reconnectAttempts}/${this.maxReconnectAttempts}`);

    setTimeout(() => {
      this.connect().then(() => {
        this.reconnectAttempts = 0;
        console.log('Riconnessione riuscita');
      }).catch(() => {
        this.reconnect();
      });
    }, this.reconnectDelay * this.reconnectAttempts);
  }
}

// Istanza singleton del servizio
const realtimeService = new RealtimeParkingService();

export default realtimeService;
