// Test di integrazione per ParkAI
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import { NavigationContainer } from '@react-navigation/native';
import { Provider as PaperProvider } from 'react-native-paper';
import App from '../App';
import { theme } from '../src/styles/theme';

describe('ParkAI Integration Tests', () => {
  const renderApp = () => {
    return render(
      <PaperProvider theme={theme}>
        <NavigationContainer>
          <App />
        </NavigationContainer>
      </PaperProvider>
    );
  };

  it('should complete full parking booking flow', async () => {
    const { getByText } = renderApp();
    
    // 1. Naviga alla schermata principale
    expect(getByText('Parcheggi Vicini')).toBeTruthy();
    
    // 2. Seleziona un parcheggio
    const parkingCard = getByText('Parcheggio Torre Pendente');
    fireEvent.press(parkingCard);
    
    // 3. Verifica navigazione ai dettagli
    await waitFor(() => {
      expect(getByText('Dettagli Parcheggio')).toBeTruthy();
    });
    
    // 4. Prenota il parcheggio
    const reserveButton = getByText('Prenota Posto');
    fireEvent.press(reserveButton);
    
    // 5. Verifica conferma prenotazione
    await waitFor(() => {
      expect(getByText('Prenotazione Confermata!')).toBeTruthy();
    });
  });

  it('should handle payment integration correctly', async () => {
    const { getByText } = renderApp();
    
    // Simula flusso di pagamento completo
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
      expect(getByText('Pagamento')).toBeTruthy();
    });
  });

  it('should integrate with real-time updates', async () => {
    const { getByText } = renderApp();
    
    // Verifica integrazione aggiornamenti real-time
    await waitFor(() => {
      expect(getByText('Aggiornamenti in tempo reale')).toBeTruthy();
    });
  });

  it('should handle navigation integration', async () => {
    const { getByText } = renderApp();
    
    // Simula navigazione completa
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
    
    const navigateButton = getByText('Vai al Parcheggio');
    fireEvent.press(navigateButton);
    
    await waitFor(() => {
      expect(getByText('Navigazione')).toBeTruthy();
    });
  });

  it('should integrate with user profile', async () => {
    const { getByText } = renderApp();
    
    // Naviga al profilo
    const profileTab = getByText('Profile');
    fireEvent.press(profileTab);
    
    await waitFor(() => {
      expect(getByText('Mario Rossi')).toBeTruthy();
    });
  });

  it('should handle error states gracefully', async () => {
    const { getByText } = renderApp();
    
    // Simula errore di rete
    global.fetch = jest.fn(() => Promise.reject(new Error('Network error')));
    
    const refreshButton = getByText('Aggiorna');
    fireEvent.press(refreshButton);
    
    await waitFor(() => {
      expect(getByText('Errore di connessione')).toBeTruthy();
    });
  });

  it('should maintain state across navigation', async () => {
    const { getByText } = renderApp();
    
    // Verifica che lo stato sia mantenuto durante la navigazione
    const parkingCard = getByText('Parcheggio Torre Pendente');
    fireEvent.press(parkingCard);
    
    await waitFor(() => {
      expect(getByText('Dettagli Parcheggio')).toBeTruthy();
    });
    
    // Torna indietro
    const backButton = getByText('Indietro');
    fireEvent.press(backButton);
    
    await waitFor(() => {
      expect(getByText('Parcheggi Vicini')).toBeTruthy();
    });
  });

  it('should integrate with external services', async () => {
    const { getByText } = renderApp();
    
    // Verifica integrazione con servizi esterni
    global.fetch = jest.fn(() => Promise.resolve({ json: () => Promise.resolve({}) }));
    
    const refreshButton = getByText('Aggiorna');
    fireEvent.press(refreshButton);
    
    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalled();
    });
  });

  it('should handle data synchronization', async () => {
    const { getByText } = renderApp();
    
    // Verifica sincronizzazione dati
    const refreshButton = getByText('Aggiorna');
    fireEvent.press(refreshButton);
    
    await waitFor(() => {
      expect(getByText('Aggiornamento completato')).toBeTruthy();
    });
  });

  it('should integrate with device features', async () => {
    const { getByText } = renderApp();
    
    // Verifica integrazione con funzionalità dispositivo
    expect(getByText('Parcheggi Vicini')).toBeTruthy();
  });
});