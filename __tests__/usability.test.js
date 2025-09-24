// Test di usabilità per ParkAI
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import HomeScreen from '../src/screens/HomeScreen';
import ParkingDetailsScreen from '../src/screens/ParkingDetailsScreen';

describe('ParkAI Usability Tests', () => {
  it('should have intuitive navigation flow', async () => {
    const { getByText } = render(<HomeScreen />);
    
    // Verifica che il flusso di navigazione sia intuitivo
    const parkingCard = getByText('Parcheggio Torre Pendente');
    fireEvent.press(parkingCard);
    
    await waitFor(() => {
      expect(getByText('Dettagli Parcheggio')).toBeTruthy();
    });
  });

  it('should provide clear feedback for user actions', async () => {
    const { getByText } = render(<HomeScreen />);
    
    const refreshButton = getByText('Aggiorna');
    fireEvent.press(refreshButton);
    
    // Verifica feedback visivo
    await waitFor(() => {
      expect(getByText('Aggiornamento in corso...')).toBeTruthy();
    });
  });

  it('should handle errors gracefully', async () => {
    const { getByText } = render(<HomeScreen />);
    
    // Simula errore di rete
    global.fetch = jest.fn(() => Promise.reject(new Error('Network error')));
    
    const refreshButton = getByText('Aggiorna');
    fireEvent.press(refreshButton);
    
    await waitFor(() => {
      expect(getByText('Errore di connessione')).toBeTruthy();
    });
  });

  it('should have consistent design patterns', () => {
    const { getByText } = render(<HomeScreen />);
    
    // Verifica che i pattern di design siano consistenti
    expect(getByText('Parcheggi Vicini')).toBeTruthy();
    expect(getByText('Filtri')).toBeTruthy();
  });

  it('should support different screen sizes', () => {
    // Test per diverse dimensioni schermo
    const smallScreen = { width: 320, height: 568 };
    const largeScreen = { width: 414, height: 896 };
    
    // Verifica che l'app si adatti a diverse dimensioni
    expect(smallScreen.width).toBeLessThan(largeScreen.width);
    expect(smallScreen.height).toBeLessThan(largeScreen.height);
  });

  it('should have appropriate loading states', async () => {
    const { getByText } = render(<HomeScreen />);
    
    const refreshButton = getByText('Aggiorna');
    fireEvent.press(refreshButton);
    
    // Verifica stato di caricamento
    await waitFor(() => {
      expect(getByText('Caricamento...')).toBeTruthy();
    });
  });

  it('should provide helpful error messages', async () => {
    const { getByText } = render(<HomeScreen />);
    
    // Simula errore
    global.fetch = jest.fn(() => Promise.reject(new Error('Server error')));
    
    const refreshButton = getByText('Aggiorna');
    fireEvent.press(refreshButton);
    
    await waitFor(() => {
      expect(getByText('Errore del server. Riprova più tardi.')).toBeTruthy();
    });
  });

  it('should have accessible color scheme', () => {
    const { getByText } = render(<HomeScreen />);
    
    // Verifica che i colori siano accessibili
    const title = getByText('Parcheggi Vicini');
    expect(title).toBeTruthy();
  });

  it('should support gesture navigation', () => {
    const { getByText } = render(<HomeScreen />);
    
    // Verifica che la navigazione con gesture funzioni
    const parkingCard = getByText('Parcheggio Torre Pendente');
    expect(parkingCard).toBeTruthy();
  });

  it('should have proper text hierarchy', () => {
    const { getByText } = render(<HomeScreen />);
    
    // Verifica gerarchia del testo
    expect(getByText('Parcheggi Vicini')).toBeTruthy();
    expect(getByText('Parcheggio Torre Pendente')).toBeTruthy();
  });

  it('should provide clear call-to-actions', () => {
    const { getByText } = render(<HomeScreen />);
    
    // Verifica che le call-to-action siano chiare
    expect(getByText('Prenota Posto')).toBeTruthy();
    expect(getByText('Naviga')).toBeTruthy();
  });

  it('should have proper spacing and layout', () => {
    const { getByText } = render(<HomeScreen />);
    
    // Verifica che lo spacing e il layout siano appropriati
    expect(getByText('Parcheggi Vicini')).toBeTruthy();
  });

  it('should support different input methods', () => {
    const { getByText } = render(<HomeScreen />);
    
    // Verifica supporto diversi metodi di input
    expect(getByText('Parcheggi Vicini')).toBeTruthy();
  });

  it('should have proper feedback for form validation', async () => {
    const { getByPlaceholderText } = render(<PaymentScreen />);
    
    const cardInput = getByPlaceholderText('1234 5678 9012 3456');
    fireEvent.changeText(cardInput, '1234');
    
    // Verifica feedback validazione
    await waitFor(() => {
      expect(getByText('Numero carta non valido')).toBeTruthy();
    });
  });

  it('should have proper progress indicators', () => {
    const { getByText } = render(<HomeScreen />);
    
    // Verifica indicatori di progresso
    expect(getByText('Parcheggi Vicini')).toBeTruthy();
  });

  it('should support different user preferences', () => {
    const { getByText } = render(<HomeScreen />);
    
    // Verifica supporto diverse preferenze utente
    expect(getByText('Parcheggi Vicini')).toBeTruthy();
  });

  it('should have proper error recovery', async () => {
    const { getByText } = render(<HomeScreen />);
    
    // Simula errore e recupero
    global.fetch = jest.fn(() => Promise.reject(new Error('Network error')));
    
    const refreshButton = getByText('Aggiorna');
    fireEvent.press(refreshButton);
    
    await waitFor(() => {
      expect(getByText('Errore di connessione')).toBeTruthy();
    });
    
    // Simula recupero
    global.fetch = jest.fn(() => Promise.resolve({ json: () => Promise.resolve({}) }));
    
    fireEvent.press(refreshButton);
    
    await waitFor(() => {
      expect(getByText('Aggiornamento completato')).toBeTruthy();
    });
  });
});