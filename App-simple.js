import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Dimensions,
  Alert,
  Text,
  TextInput,
  TouchableOpacity,
} from 'react-native';
// Removed react-native-paper imports - using standard React Native components instead
import { StatusBar } from 'expo-status-bar';

const { width, height } = Dimensions.get('window');

// Dati mock per i parcheggi a Pisa
const mockParkingData = [
  {
    id: 1,
    name: 'Parcheggio Torre Pendente',
    address: 'Piazza del Duomo, Pisa',
    availableSpots: 12,
    totalSpots: 50,
    pricePerHour: 2.50,
    status: 'available',
    distance: 0.3,
  },
  {
    id: 2,
    name: 'Parcheggio Stazione Centrale',
    address: 'Piazza della Stazione, Pisa',
    availableSpots: 8,
    totalSpots: 80,
    pricePerHour: 1.80,
    status: 'available',
    distance: 1.2,
  },
  {
    id: 3,
    name: 'Parcheggio Lungarno',
    address: 'Lungarno Pacinotti, Pisa',
    availableSpots: 0,
    totalSpots: 30,
    pricePerHour: 3.00,
    status: 'full',
    distance: 0.8,
  },
];

const theme = {
  colors: {
    primary: '#2E7D32',
    accent: '#4CAF50',
    background: '#F5F5F5',
    surface: '#FFFFFF',
    text: '#212121',
    placeholder: '#757575',
    success: '#4CAF50',
    error: '#F44336',
    warning: '#FF9800',
  },
};

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');

  const handleParkingPress = (parking) => {
    Alert.alert(
      'Parcheggio Selezionato',
      `${parking.name}\n\nPosti disponibili: ${parking.availableSpots}/${parking.totalSpots}\nPrezzo: €${parking.pricePerHour}/ora\n\nVuoi prenotare questo parcheggio?`,
      [
        { text: 'Annulla', style: 'cancel' },
        { 
          text: 'Prenota', 
          onPress: () => {
            Alert.alert(
              'Prenotazione Confermata!',
              `Il tuo codice di prenotazione è: ${Math.random().toString(36).substr(2, 8).toUpperCase()}\n\nHai 15 minuti per raggiungere il parcheggio.`,
              [{ text: 'OK' }]
            );
          }
        }
      ]
    );
  };

  const filteredParking = mockParkingData.filter(parking => {
    const matchesSearch = parking.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         parking.address.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (selectedFilter === 'available') {
      return matchesSearch && parking.status === 'available';
    }
    return matchesSearch;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'available':
        return theme.colors.success;
      case 'full':
        return theme.colors.error;
      default:
        return theme.colors.primary;
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>ParkAI Pisa</Text>
        <Text style={styles.subtitle}>Trova il parcheggio perfetto</Text>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <TextInput
          placeholder="Cerca parcheggi..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchbar}
        />
        
        <View style={styles.filters}>
          <TouchableOpacity
            onPress={() => setSelectedFilter('all')}
            style={[
              styles.chip,
              selectedFilter === 'all' && styles.chipSelected
            ]}
          >
            <Text style={[
              styles.chipText,
              selectedFilter === 'all' && styles.chipTextSelected
            ]}>
              Tutti
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setSelectedFilter('available')}
            style={[
              styles.chip,
              selectedFilter === 'available' && styles.chipSelected
            ]}
          >
            <Text style={[
              styles.chipText,
              selectedFilter === 'available' && styles.chipTextSelected
            ]}>
              Disponibili
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Parking List */}
      <ScrollView style={styles.listContainer}>
        <Text style={styles.sectionTitle}>Parcheggi Disponibili</Text>
        
        {filteredParking.map((parking) => (
          <TouchableOpacity 
            key={parking.id} 
            style={styles.card}
            onPress={() => handleParkingPress(parking)}
          >
            <View style={styles.cardContent}>
              <View style={styles.cardHeader}>
                <Text style={styles.cardTitle}>{parking.name}</Text>
                <View style={[
                  styles.statusIndicator,
                  { backgroundColor: getStatusColor(parking.status) }
                ]} />
              </View>
              
              <Text style={styles.address}>{parking.address}</Text>
              
              <View style={styles.cardDetails}>
                <Text style={styles.spots}>
                  {parking.availableSpots}/{parking.totalSpots} posti
                </Text>
                <Text style={styles.price}>
                  €{parking.pricePerHour}/ora
                </Text>
                <Text style={styles.distance}>
                  {parking.distance} km
                </Text>
              </View>
              
              <TouchableOpacity
                onPress={() => handleParkingPress(parking)}
                style={[
                  styles.reserveButton,
                  parking.status === 'full' && styles.reserveButtonDisabled
                ]}
                disabled={parking.status === 'full'}
              >
                <Text style={[
                  styles.reserveButtonText,
                  parking.status === 'full' && styles.reserveButtonTextDisabled
                ]}>
                  {parking.status === 'full' ? 'Pieno' : 'Prenota'}
                </Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        ))}
        
        {filteredParking.length === 0 && (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>Nessun parcheggio trovato</Text>
            <Text style={styles.emptySubtitle}>Prova a modificare i filtri di ricerca</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    padding: 20,
    paddingTop: 40,
    elevation: 4,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: theme.colors.primary,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: theme.colors.placeholder,
    textAlign: 'center',
    marginTop: 4,
  },
  searchContainer: {
    padding: 16,
    backgroundColor: theme.colors.surface,
  },
  searchbar: {
    borderWidth: 1,
    borderColor: theme.colors.placeholder,
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    backgroundColor: theme.colors.surface,
    fontSize: 16,
  },
  filters: {
    flexDirection: 'row',
    gap: 8,
  },
  chip: {
    marginRight: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.surface,
  },
  chipSelected: {
    backgroundColor: theme.colors.primary,
  },
  chipText: {
    color: theme.colors.primary,
    fontWeight: '500',
  },
  chipTextSelected: {
    color: 'white',
  },
  listContainer: {
    flex: 1,
    padding: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    color: theme.colors.text,
  },
  card: {
    marginBottom: 12,
    elevation: 2,
    backgroundColor: theme.colors.surface,
    borderRadius: 8,
    padding: 16,
  },
  cardContent: {
    // No additional styles needed
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1,
  },
  statusIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  address: {
    fontSize: 14,
    color: theme.colors.placeholder,
    marginBottom: 12,
  },
  cardDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  spots: {
    fontSize: 14,
    color: theme.colors.success,
    fontWeight: 'bold',
  },
  price: {
    fontSize: 14,
    color: theme.colors.primary,
    fontWeight: 'bold',
  },
  distance: {
    fontSize: 14,
    color: theme.colors.text,
  },
  reserveButton: {
    backgroundColor: theme.colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  reserveButtonDisabled: {
    backgroundColor: theme.colors.placeholder,
  },
  reserveButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  reserveButtonTextDisabled: {
    color: theme.colors.text,
  },
  emptyCard: {
    marginTop: 20,
  },
  emptyTitle: {
    textAlign: 'center',
    color: theme.colors.placeholder,
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  emptySubtitle: {
    textAlign: 'center',
    color: theme.colors.placeholder,
    fontSize: 14,
  },
});
