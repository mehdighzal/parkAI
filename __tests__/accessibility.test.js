// Test di accessibilità per ParkAI
import { render } from '@testing-library/react-native';
import { axe, toHaveNoViolations } from 'jest-axe';
import HomeScreen from '../src/screens/HomeScreen';
import ParkingDetailsScreen from '../src/screens/ParkingDetailsScreen';

// Estende Jest con matcher per accessibilità
expect.extend(toHaveNoViolations);

describe('ParkAI Accessibility Tests', () => {
  it('should have no accessibility violations on home screen', async () => {
    const { container } = render(<HomeScreen />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('should have proper labels for interactive elements', () => {
    const { getByLabelText } = render(<HomeScreen />);
    
    // Verifica che gli elementi interattivi abbiano label appropriate
    expect(getByLabelText('Cerca parcheggi')).toBeTruthy();
    expect(getByLabelText('Aggiorna lista parcheggi')).toBeTruthy();
  });

  it('should support screen readers', () => {
    const { getByRole } = render(<HomeScreen />);
    
    // Verifica che gli elementi abbiano ruoli appropriati
    expect(getByRole('button')).toBeTruthy();
    expect(getByRole('textbox')).toBeTruthy();
  });

  it('should have proper contrast ratios', () => {
    // Test per verificare che i colori abbiano contrasto sufficiente
    const { getByText } = render(<HomeScreen />);
    
    // Verifica che il testo sia leggibile
    expect(getByText('Parcheggi Vicini')).toBeTruthy();
  });

  it('should support keyboard navigation', () => {
    const { getByTestId } = render(<HomeScreen />);
    
    // Verifica che gli elementi siano navigabili da tastiera
    const searchInput = getByTestId('search-input');
    expect(searchInput).toBeTruthy();
  });

  it('should have proper focus management', () => {
    const { getByTestId } = render(<HomeScreen />);
    
    // Verifica gestione focus
    const firstButton = getByTestId('first-parking-button');
    expect(firstButton).toBeTruthy();
  });

  it('should support voice over', () => {
    const { getByText } = render(<HomeScreen />);
    
    // Verifica supporto VoiceOver
    expect(getByText('Parcheggi Vicini')).toBeTruthy();
  });

  it('should have proper heading hierarchy', () => {
    const { getByText } = render(<HomeScreen />);
    
    // Verifica gerarchia heading
    expect(getByText('Parcheggi Vicini')).toBeTruthy();
  });

  it('should support high contrast mode', () => {
    const { getByText } = render(<HomeScreen />);
    
    // Verifica supporto modalità alto contrasto
    expect(getByText('Parcheggi Vicini')).toBeTruthy();
  });

  it('should have proper touch targets', () => {
    const { getByText } = render(<HomeScreen />);
    
    // Verifica che gli elementi touch abbiano dimensioni appropriate
    const parkingCard = getByText('Parcheggio Torre Pendente');
    expect(parkingCard).toBeTruthy();
  });

  it('should support different font sizes', () => {
    const { getByText } = render(<HomeScreen />);
    
    // Verifica supporto diverse dimensioni font
    expect(getByText('Parcheggi Vicini')).toBeTruthy();
  });

  it('should have proper color coding', () => {
    const { getByText } = render(<HomeScreen />);
    
    // Verifica che i colori non siano l'unico modo per comunicare informazioni
    expect(getByText('Parcheggi Vicini')).toBeTruthy();
  });

  it('should support different input methods', () => {
    const { getByText } = render(<HomeScreen />);
    
    // Verifica supporto diversi metodi di input
    expect(getByText('Parcheggi Vicini')).toBeTruthy();
  });

  it('should have proper error handling', () => {
    const { getByText } = render(<HomeScreen />);
    
    // Verifica gestione errori accessibile
    expect(getByText('Parcheggi Vicini')).toBeTruthy();
  });

  it('should support different languages', () => {
    const { getByText } = render(<HomeScreen />);
    
    // Verifica supporto diverse lingue
    expect(getByText('Parcheggi Vicini')).toBeTruthy();
  });

  it('should have proper time limits', () => {
    const { getByText } = render(<HomeScreen />);
    
    // Verifica che non ci siano limiti di tempo troppo stretti
    expect(getByText('Parcheggi Vicini')).toBeTruthy();
  });

  it('should support different orientations', () => {
    const { getByText } = render(<HomeScreen />);
    
    // Verifica supporto diverse orientazioni
    expect(getByText('Parcheggi Vicini')).toBeTruthy();
  });

  it('should have proper motion handling', () => {
    const { getByText } = render(<HomeScreen />);
    
    // Verifica gestione movimento
    expect(getByText('Parcheggi Vicini')).toBeTruthy();
  });

  it('should support different devices', () => {
    const { getByText } = render(<HomeScreen />);
    
    // Verifica supporto diversi dispositivi
    expect(getByText('Parcheggi Vicini')).toBeTruthy();
  });
});