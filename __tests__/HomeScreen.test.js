// Esempio di test per HomeScreen
import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import HomeScreen from '../src/screens/HomeScreen';

// Mock per navigation
const mockNavigation = {
  navigate: jest.fn(),
  goBack: jest.fn(),
};

// Mock per route
const mockRoute = {
  params: {},
};

describe('HomeScreen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders correctly', () => {
    const { getByText } = render(
      <HomeScreen navigation={mockNavigation} route={mockRoute} />
    );
    
    expect(getByText('Parcheggi Vicini')).toBeTruthy();
  });

  it('shows parking list', () => {
    const { getByText } = render(
      <HomeScreen navigation={mockNavigation} route={mockRoute} />
    );
    
    expect(getByText('Parcheggio Torre Pendente')).toBeTruthy();
    expect(getByText('Parcheggio Stazione Centrale')).toBeTruthy();
  });

  it('filters parking by search query', async () => {
    const { getByPlaceholderText, queryByText } = render(
      <HomeScreen navigation={mockNavigation} route={mockRoute} />
    );
    
    const searchInput = getByPlaceholderText('Cerca parcheggi...');
    fireEvent.changeText(searchInput, 'Torre');
    
    await waitFor(() => {
      expect(queryByText('Parcheggio Torre Pendente')).toBeTruthy();
      expect(queryByText('Parcheggio Stazione Centrale')).toBeFalsy();
    });
  });

  it('navigates to parking details when parking is pressed', () => {
    const { getByText } = render(
      <HomeScreen navigation={mockNavigation} route={mockRoute} />
    );
    
    const parkingCard = getByText('Parcheggio Torre Pendente');
    fireEvent.press(parkingCard);
    
    expect(mockNavigation.navigate).toHaveBeenCalledWith('ParkingDetails', {
      parking: expect.objectContaining({
        name: 'Parcheggio Torre Pendente',
      }),
    });
  });
});
