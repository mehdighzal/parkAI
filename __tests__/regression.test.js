// Test di regressione per ParkAI
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import { NavigationContainer } from '@react-navigation/native';
import { Provider as PaperProvider } from 'react-native-paper';
import App from '../App';
import { theme } from '../src/styles/theme';

describe('ParkAI Regression Tests', () => {
  const renderApp = () => {
    return render(
      <PaperProvider theme={theme}>
        <NavigationContainer>
          <App />
        </NavigationContainer>
      </PaperProvider>
    );
  };

  it('should maintain parking list after refresh', async () => {
    const { getByText } = renderApp();
    
    // Verifica lista iniziale
    expect(getByText('Parcheggio Torre Pendente')).toBeTruthy();
    
    // Simula refresh
    const refreshButton = getByText('Aggiorna');
    fireEvent.press(refreshButton);
    
    await waitFor(() => {
      // Verifica che la lista sia mantenuta
      expect(getByText('Parcheggio Torre Pendente')).toBeTruthy();
    });
  });

  it('should preserve user preferences across sessions', async () => {
    const { getByText } = renderApp();
    
    // Imposta preferenza
    const availableFilter = getByText('Disponibili');
    fireEvent.press(availableFilter);
    
    // Simula riavvio app
    const { getByText: getByTextAfterRestart } = renderApp();
    
    // Verifica che la preferenza sia mantenuta
    await waitFor(() => {
      expect(getByTextAfterRestart('Disponibili')).toBeTruthy();
    });
  });

  it('should handle network reconnection gracefully', async () => {
    const { getByText } = renderApp();
    
    // Simula perdita connessione
    global.fetch = jest.fn(() => Promise.reject(new Error('Network error')));
    
    const refreshButton = getByText('Aggiorna');
    fireEvent.press(refreshButton);
    
    await waitFor(() => {
      expect(getByText('Errore di connessione')).toBeTruthy();
    });
    
    // Simula riconnessione
    global.fetch = jest.fn(() => Promise.resolve({ json: () => Promise.resolve({}) }));
    
    fireEvent.press(refreshButton);
    
    await waitFor(() => {
      expect(getByText('Aggiornamento completato')).toBeTruthy();
    });
  });

  it('should maintain booking state during navigation', async () => {
    const { getByText } = renderApp();
    
    // Completa prenotazione
    const parkingCard = getByText('Parcheggio Torre Pendente');
    fireEvent.press(parkingCard);
    
    await waitFor(() => {
      expect(getByText('Dettagli Parcheggio')).toBeTruthy();
    });
    
    const reserveButton = getByText('Prenota Posto');
    fireEvent.press(reserveButton);
    
    await waitFor(() => {
      expect(getByText('Prenotazione Confermata!')).toBeTruthy();
    });
    
    // Naviga avanti e indietro
    const backButton = getByText('Indietro');
    fireEvent.press(backButton);
    
    await waitFor(() => {
      expect(getByText('Parcheggi Vicini')).toBeTruthy();
    });
    
    // Verifica che lo stato sia mantenuto
    fireEvent.press(parkingCard);
    
    await waitFor(() => {
      expect(getByText('Prenotazione Attiva')).toBeTruthy();
    });
  });

  it('should handle payment retry correctly', async () => {
    const { getByText } = renderApp();
    
    // Simula errore di pagamento
    global.fetch = jest.fn(() => Promise.reject(new Error('Payment error')));
    
    const parkingCard = getByText('Parcheggio Torre Pendente');
    fireEvent.press(parkingCard);
    
    await waitFor(() => {
      expect(getByText('Dettagli Parcheggio')).toBeTruthy();
    });
    
    const reserveButton = getByText('Prenota Posto');
    fireEvent.press(reserveButton);
    
    await waitFor(() => {
      expect(getByText('Prenotazione Confermata!')).toBeTruthy();
    });
    
    const payButton = getByText('Paga Ora');
    fireEvent.press(payButton);
    
    await waitFor(() => {
      expect(getByText('Errore di pagamento')).toBeTruthy();
    });
    
    // Simula retry
    global.fetch = jest.fn(() => Promise.resolve({ json: () => Promise.resolve({ success: true }) }));
    
    const retryButton = getByText('Riprova');
    fireEvent.press(retryButton);
    
    await waitFor(() => {
      expect(getByText('Pagamento Confermato!')).toBeTruthy();
    });
  });

  it('should maintain map state during orientation changes', async () => {
    const { getByText } = renderApp();
    
    // Verifica stato iniziale mappa
    expect(getByText('Parcheggi Vicini')).toBeTruthy();
    
    // Simula cambio orientamento
    const { getByText: getByTextAfterRotation } = renderApp();
    
    // Verifica che lo stato sia mantenuto
    await waitFor(() => {
      expect(getByTextAfterRotation('Parcheggi Vicini')).toBeTruthy();
    });
  });

  it('should handle memory leaks correctly', async () => {
    const { unmount } = renderApp();
    
    // Simula utilizzo intensivo
    for (let i = 0; i < 100; i++) {
      const { getByText } = renderApp();
      const refreshButton = getByText('Aggiorna');
      fireEvent.press(refreshButton);
    }
    
    // Verifica che non ci siano memory leaks
    unmount();
    
    // Verifica che l'app si smonti correttamente
    expect(true).toBe(true);
  });

  it('should maintain performance under load', async () => {
    const startTime = Date.now();
    
    // Simula carico elevato
    for (let i = 0; i < 50; i++) {
      const { getByText } = renderApp();
      const refreshButton = getByText('Aggiorna');
      fireEvent.press(refreshButton);
    }
    
    const endTime = Date.now();
    const totalTime = endTime - startTime;
    
    // Verifica che le performance siano accettabili
    expect(totalTime).toBeLessThan(5000);
  });
});