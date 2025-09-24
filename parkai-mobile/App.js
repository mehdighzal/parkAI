import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Dimensions,
  Alert,
  Text,
} from 'react-native';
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
  {
    id: 4,
    name: 'Parcheggio Cittadella',
    address: 'Via Cittadella, Pisa',
    availableSpots: 5,
    totalSpots: 25,
    pricePerHour: 2.00,
    status: 'available',
    distance: 0.5,
  },
];

const theme = {
  colors: {
    primary: '#1976D2',
    accent: '#42A5F5',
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
      <StatusBar style="light" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>🏛️ ParkAI Pisa</Text>
        <Text style={styles.subtitle}>Trova il parcheggio perfetto nella città della Torre Pendente</Text>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Text style={styles.searchPlaceholder}>🔍 Cerca parcheggi...</Text>
        </View>
        
        <View style={styles.filters}>
          <View style={[
            styles.filterBtn,
            selectedFilter === 'all' && styles.filterBtnActive
          ]}>
            <Text style={[
              styles.filterText,
              selectedFilter === 'all' && styles.filterTextActive
            ]}>Tutti</Text>
          </View>
          <View style={[
            styles.filterBtn,
            selectedFilter === 'available' && styles.filterBtnActive
          ]}>
            <Text style={[
              styles.filterText,
              selectedFilter === 'available' && styles.filterTextActive
            ]}>Disponibili</Text>
          </View>
        </View>
      </View>

      {/* Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{mockParkingData.length}</Text>
          <Text style={styles.statLabel}>Parcheggi</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>
            {mockParkingData.reduce((sum, p) => sum + p.availableSpots, 0)}
          </Text>
          <Text style={styles.statLabel}>Posti Liberi</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>
            {(mockParkingData.reduce((sum, p) => sum + p.pricePerHour, 0) / mockParkingData.length).toFixed(1)}
          </Text>
          <Text style={styles.statLabel}>Prezzo Medio €/h</Text>
        </View>
      </View>

      {/* Parking List */}
      <ScrollView style={styles.listContainer}>
        <Text style={styles.sectionTitle}>Parcheggi Disponibili</Text>
        
        {filteredParking.map((parking) => (
          <View key={parking.id} style={styles.parkingCard}>
            <View style={styles.cardHeader}>
              <Text style={styles.parkingName}>{parking.name}</Text>
              <View style={[
                styles.statusIndicator,
                { backgroundColor: getStatusColor(parking.status) }
              ]} />
            </View>
            
            <Text style={styles.parkingAddress}>{parking.address}</Text>
            
            <View style={styles.cardDetails}>
              <View style={styles.detailItem}>
                <Text style={styles.detailValue}>{parking.availableSpots}/{parking.totalSpots}</Text>
                <Text style={styles.detailLabel}>Posti</Text>
              </View>
              <View style={styles.detailItem}>
                <Text style={styles.detailValue}>€{parking.pricePerHour}</Text>
                <Text style={styles.detailLabel}>Prezzo/h</Text>
              </View>
              <View style={styles.detailItem}>
                <Text style={styles.detailValue}>{parking.distance} km</Text>
                <Text style={styles.detailLabel}>Distanza</Text>
              </View>
            </View>
            
            <View style={[
              styles.reserveBtn,
              parking.status === 'full' && styles.reserveBtnDisabled
            ]}>
              <Text style={[
                styles.reserveBtnText,
                parking.status === 'full' && styles.reserveBtnTextDisabled
              ]}>
                {parking.status === 'full' ? 'Pieno' : 'Prenota Posto'}
              </Text>
            </View>
          </View>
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
    backgroundColor: theme.colors.primary,
    padding: 20,
    paddingTop: 40,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: 'white',
    opacity: 0.9,
    textAlign: 'center',
  },
  searchContainer: {
    backgroundColor: theme.colors.surface,
    padding: 16,
    elevation: 2,
  },
  searchBar: {
    backgroundColor: '#F5F5F5',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
  },
  searchPlaceholder: {
    color: theme.colors.placeholder,
    fontSize: 16,
  },
  filters: {
    flexDirection: 'row',
    gap: 12,
  },
  filterBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: theme.colors.primary,
    backgroundColor: 'white',
  },
  filterBtnActive: {
    backgroundColor: theme.colors.primary,
  },
  filterText: {
    color: theme.colors.primary,
    fontWeight: '500',
  },
  filterTextActive: {
    color: 'white',
  },
  statsContainer: {
    backgroundColor: theme.colors.surface,
    padding: 16,
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.colors.primary,
  },
  statLabel: {
    color: theme.colors.placeholder,
    marginTop: 4,
    fontSize: 12,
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
  parkingCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  parkingName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.primary,
    flex: 1,
  },
  statusIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  parkingAddress: {
    fontSize: 14,
    color: theme.colors.placeholder,
    marginBottom: 12,
  },
  cardDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  detailItem: {
    alignItems: 'center',
  },
  detailValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.colors.primary,
  },
  detailLabel: {
    fontSize: 12,
    color: theme.colors.placeholder,
    marginTop: 2,
  },
  reserveBtn: {
    backgroundColor: theme.colors.primary,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  reserveBtnDisabled: {
    backgroundColor: '#BDBDBD',
  },
  reserveBtnText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  reserveBtnTextDisabled: {
    color: '#757575',
  },
  emptyCard: {
    backgroundColor: theme.colors.surface,
    padding: 32,
    borderRadius: 12,
    alignItems: 'center',
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.placeholder,
    marginBottom: 8,
  },
  emptySubtitle: {
    color: theme.colors.placeholder,
    textAlign: 'center',
  },
});