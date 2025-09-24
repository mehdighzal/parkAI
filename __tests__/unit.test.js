// Test di unità per ParkAI
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import HomeScreen from '../src/screens/HomeScreen';
import ParkingDetailsScreen from '../src/screens/ParkingDetailsScreen';
import PaymentScreen from '../src/screens/PaymentScreen';
import NavigationGuideScreen from '../src/screens/NavigationGuideScreen';
import ProfileScreen from '../src/screens/ProfileScreen';

describe('ParkAI Unit Tests', () => {
  describe('HomeScreen', () => {
    it('should render parking list', () => {
      const { getByText } = render(<HomeScreen />);
      
      expect(getByText('Parcheggio Torre Pendente')).toBeTruthy();
      expect(getByText('Parcheggio Stazione Centrale')).toBeTruthy();
    });

    it('should filter parking by search query', async () => {
      const { getByPlaceholderText, queryByText } = render(<HomeScreen />);
      
      const searchInput = getByPlaceholderText('Cerca parcheggi...');
      fireEvent.changeText(searchInput, 'Torre');
      
      await waitFor(() => {
        expect(queryByText('Parcheggio Torre Pendente')).toBeTruthy();
        expect(queryByText('Parcheggio Stazione Centrale')).toBeFalsy();
      });
    });

    it('should show available parking only when filter is applied', async () => {
      const { getByText, queryByText } = render(<HomeScreen />);
      
      const availableFilter = getByText('Disponibili');
      fireEvent.press(availableFilter);
      
      await waitFor(() => {
        expect(queryByText('Parcheggio Torre Pendente')).toBeTruthy();
        expect(queryByText('Parcheggio Lungarno')).toBeFalsy(); // Pieno
      });
    });
  });

  describe('ParkingDetailsScreen', () => {
    const mockParking = {
      id: 1,
      name: 'Parcheggio Torre Pendente',
      address: 'Piazza del Duomo, Pisa',
      coordinates: { latitude: 43.7230, longitude: 10.3966 },
      availableSpots: 12,
      totalSpots: 50,
      pricePerHour: 2.50,
      status: 'available',
      distance: 0.3,
    };

    it('should display parking information', () => {
      const { getByText } = render(
        <ParkingDetailsScreen 
          route={{ params: { parking: mockParking } }} 
          navigation={{ navigate: jest.fn() }} 
        />
      );
      
      expect(getByText('Parcheggio Torre Pendente')).toBeTruthy();
      expect(getByText('Piazza del Duomo, Pisa')).toBeTruthy();
      expect(getByText('12/50 disponibili')).toBeTruthy();
    });

    it('should calculate total price based on duration', async () => {
      const { getByText } = render(
        <ParkingDetailsScreen 
          route={{ params: { parking: mockParking } }} 
          navigation={{ navigate: jest.fn() }} 
        />
      );
      
      const twoHourChip = getByText('2 ore');
      fireEvent.press(twoHourChip);
      
      await waitFor(() => {
        expect(getByText('€5.00')).toBeTruthy();
      });
    });

    it('should handle reservation', async () => {
      const { getByText } = render(
        <ParkingDetailsScreen 
          route={{ params: { parking: mockParking } }} 
          navigation={{ navigate: jest.fn() }} 
        />
      );
      
      const reserveButton = getByText('Prenota Posto');
      fireEvent.press(reserveButton);
      
      await waitFor(() => {
        expect(getByText('Conferma Prenotazione')).toBeTruthy();
      });
    });
  });

  describe('PaymentScreen', () => {
    const mockRoute = {
      params: {
        parking: { name: 'Parcheggio Torre Pendente' },
        duration: 2,
        totalPrice: 5.00,
        reservationCode: 'ABC123',
      },
    };

    it('should display payment summary', () => {
      const { getByText } = render(
        <PaymentScreen 
          route={mockRoute} 
          navigation={{ navigate: jest.fn() }} 
        />
      );
      
      expect(getByText('Parcheggio Torre Pendente')).toBeTruthy();
      expect(getByText('2 ore')).toBeTruthy();
      expect(getByText('€5.00')).toBeTruthy();
    });

    it('should validate card number format', async () => {
      const { getByPlaceholderText } = render(
        <PaymentScreen 
          route={mockRoute} 
          navigation={{ navigate: jest.fn() }} 
        />
      );
      
      const cardInput = getByPlaceholderText('1234 5678 9012 3456');
      fireEvent.changeText(cardInput, '1234567890123456');
      
      await waitFor(() => {
        expect(cardInput.props.value).toBe('1234 5678 9012 3456');
      });
    });

    it('should validate expiry date format', async () => {
      const { getByPlaceholderText } = render(
        <PaymentScreen 
          route={mockRoute} 
          navigation={{ navigate: jest.fn() }} 
        />
      );
      
      const expiryInput = getByPlaceholderText('MM/AA');
      fireEvent.changeText(expiryInput, '1225');
      
      await waitFor(() => {
        expect(expiryInput.props.value).toBe('12/25');
      });
    });
  });

  describe('NavigationGuideScreen', () => {
    const mockRoute = {
      params: {
        parking: { 
          name: 'Parcheggio Torre Pendente',
          coordinates: { latitude: 43.7230, longitude: 10.3966 },
          address: 'Piazza del Duomo, Pisa',
        },
        reservationCode: 'ABC123',
        duration: 2,
      },
    };

    it('should display navigation information', () => {
      const { getByText } = render(
        <NavigationGuideScreen 
          route={mockRoute} 
          navigation={{ navigate: jest.fn() }} 
        />
      );
      
      expect(getByText('Parcheggio Torre Pendente')).toBeTruthy();
      expect(getByText('Codice: ABC123')).toBeTruthy();
      expect(getByText('2 ore')).toBeTruthy();
    });

    it('should show timer countdown', async () => {
      const { getByText } = render(
        <NavigationGuideScreen 
          route={mockRoute} 
          navigation={{ navigate: jest.fn() }} 
        />
      );
      
      // Verifica che il timer sia visibile
      expect(getByText('15:00')).toBeTruthy();
    });
  });

  describe('ProfileScreen', () => {
    it('should display user information', () => {
      const { getByText } = render(
        <ProfileScreen navigation={{ navigate: jest.fn() }} />
      );
      
      expect(getByText('Mario Rossi')).toBeTruthy();
      expect(getByText('mario.rossi@email.com')).toBeTruthy();
    });

    it('should show booking history', () => {
      const { getByText } = render(
        <ProfileScreen navigation={{ navigate: jest.fn() }} />
      );
      
      expect(getByText('Prenotazioni Recenti')).toBeTruthy();
      expect(getByText('Parcheggio Torre Pendente')).toBeTruthy();
    });

    it('should display statistics', () => {
      const { getByText } = render(
        <ProfileScreen navigation={{ navigate: jest.fn() }} />
      );
      
      expect(getByText('47')).toBeTruthy(); // Total bookings
      expect(getByText('€156.80')).toBeTruthy(); // Total saved
    });
  });
});