import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Dimensions,
  Alert,
  Text,
  TouchableOpacity,
  Image,
  TextInput,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import * as Location from 'expo-location';
import CameraComponent from '../components/CameraComponent';

const { width, height } = Dimensions.get('window');

// Dati mock per i parcheggi a Pisa con coordinate reali
const mockParkingData = [
  {
    id: 1,
    name: 'Parcheggio Torre Pendente',
    address: 'Piazza del Duomo, Pisa',
    coordinates: { latitude: 43.7230, longitude: 10.3966 },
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
    coordinates: { latitude: 43.7089, longitude: 10.4036 },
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
    coordinates: { latitude: 43.7156, longitude: 10.4003 },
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
    coordinates: { latitude: 43.7201, longitude: 10.3945 },
    availableSpots: 5,
    totalSpots: 25,
    pricePerHour: 2.00,
    status: 'available',
    distance: 0.5,
  },
];

// Funzione per calcolare la distanza tra due punti
const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // Raggio della Terra in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  const distance = R * c;
  return distance;
};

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

export default function HomeScreen({ navigation }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [showCamera, setShowCamera] = useState(false);
  const [capturedPhoto, setCapturedPhoto] = useState(null);
  const [userLocation, setUserLocation] = useState(null);
  const [locationError, setLocationError] = useState(null);
  const [parkingData, setParkingData] = useState(mockParkingData);

  // Ottieni la posizione dell'utente all'avvio
  useEffect(() => {
    getCurrentLocation();
  }, []);

  // Aggiorna le distanze quando cambia la posizione dell'utente
  useEffect(() => {
    if (userLocation) {
      updateParkingDistances();
    }
  }, [userLocation]);

  const getCurrentLocation = async () => {
    try {
      // Richiedi permessi di localizzazione
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setLocationError('Permesso di accesso alla posizione negato');
        return;
      }

      // Ottieni la posizione corrente
      let location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });
      
      setUserLocation(location.coords);
      setLocationError(null);
    } catch (error) {
      console.error('Errore nel recupero della posizione:', error);
      setLocationError('Impossibile ottenere la posizione');
    }
  };

  const updateParkingDistances = () => {
    if (!userLocation) return;

    const updatedParkingData = mockParkingData.map(parking => {
      const distance = calculateDistance(
        userLocation.latitude,
        userLocation.longitude,
        parking.coordinates.latitude,
        parking.coordinates.longitude
      );
      
      return {
        ...parking,
        distance: Math.round(distance * 10) / 10, // Arrotonda a 1 decimale
      };
    });

    // Ordina per distanza
    updatedParkingData.sort((a, b) => a.distance - b.distance);
    setParkingData(updatedParkingData);
  };

  const handlePhotoTaken = (photo) => {
    setCapturedPhoto(photo);
    setShowCamera(false);
    Alert.alert(
      'Foto Scattata!',
      'La foto è stata acquisita con successo. ParkAI analizzerà l\'immagine per identificare parcheggi disponibili.',
      [
        { text: 'OK' },
        { 
          text: 'Rimuovi Foto', 
          onPress: () => setCapturedPhoto(null)
        }
      ]
    );
  };

  const handleParkingPress = (parking) => {
    navigation.navigate('ParkingDetails', { parking });
  };

  const filteredParking = parkingData.filter(parking => {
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

  if (showCamera) {
    return (
      <CameraComponent 
        onPhotoTaken={handlePhotoTaken}
        onClose={() => setShowCamera(false)}
      />
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.headerText}>
            <Text style={styles.title}>🏛️ ParkAI Pisa</Text>
            <Text style={styles.subtitle}>Trova il parcheggio perfetto nella città della Torre Pendente</Text>
          </View>
          <TouchableOpacity 
            style={styles.cameraButton} 
            onPress={() => setShowCamera(true)}
          >
            <Text style={styles.cameraButtonText}>📷</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Cerca parcheggi..."
            placeholderTextColor={theme.colors.placeholder}
            value={searchQuery}
            onChangeText={setSearchQuery}
            returnKeyType="search"
            onSubmitEditing={() => {
              console.log('Searching for:', searchQuery);
            }}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity 
              style={styles.clearButton}
              onPress={() => setSearchQuery('')}
            >
              <Text style={styles.clearButtonText}>✕</Text>
            </TouchableOpacity>
          )}
        </View>
        
        <View style={styles.filters}>
          <TouchableOpacity style={[
            styles.filterBtn,
            selectedFilter === 'all' && styles.filterBtnActive,
          ]} onPress={() => setSelectedFilter('all')}>
            <Text style={[
              styles.filterText,
              selectedFilter === 'all' && styles.filterTextActive
            ]}>Tutti</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[
            styles.filterBtn,
            selectedFilter === 'available' && styles.filterBtnActive,
          ]} onPress={() => setSelectedFilter('available')}>
            <Text style={[
              styles.filterText,
              selectedFilter === 'available' && styles.filterTextActive
            ]}>Disponibili</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Captured Photo */}
      {capturedPhoto && (
        <View style={styles.photoContainer}>
          <Text style={styles.photoTitle}>📸 Foto Acquisita</Text>
          <Image source={{ uri: capturedPhoto.uri }} style={styles.capturedPhoto} />
          <TouchableOpacity 
            style={styles.removePhotoButton}
            onPress={() => setCapturedPhoto(null)}
          >
            <Text style={styles.removePhotoButtonText}>Rimuovi Foto</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Location Status */}
      {locationError && (
        <View style={styles.locationErrorContainer}>
          <Text style={styles.locationErrorText}>📍 {locationError}</Text>
          <TouchableOpacity 
            style={styles.retryButton}
            onPress={getCurrentLocation}
          >
            <Text style={styles.retryButtonText}>Riprova</Text>
          </TouchableOpacity>
        </View>
      )}

      {userLocation && (
        <View style={styles.locationStatusContainer}>
          <Text style={styles.locationStatusText}>📍 Posizione rilevata - Distanze calcolate</Text>
        </View>
      )}

      {/* Statistics */}
      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{filteredParking.length}</Text>
          <Text style={styles.statLabel}>Parcheggi</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>
            {filteredParking.reduce((sum, p) => sum + p.availableSpots, 0)}
          </Text>
          <Text style={styles.statLabel}>Posti Liberi</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>
            €{(filteredParking.reduce((sum, p) => sum + p.pricePerHour, 0) / filteredParking.length || 0).toFixed(1)}
          </Text>
          <Text style={styles.statLabel}>Prezzo Medio €/h</Text>
        </View>
      </View>

      {/* Parking List */}
      <ScrollView style={styles.parkingList} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>Parcheggi Disponibili</Text>
        
        {filteredParking.map((parking) => (
          <TouchableOpacity
            key={parking.id}
            style={styles.parkingCard}
            onPress={() => handleParkingPress(parking)}
          >
            <View style={styles.parkingHeader}>
              <Text style={styles.parkingName}>{parking.name}</Text>
              <View style={[styles.statusIndicator, { backgroundColor: getStatusColor(parking.status) }]} />
            </View>
            
            <Text style={styles.parkingAddress}>{parking.address}</Text>
            
            <View style={styles.parkingStats}>
              <View style={styles.statRow}>
                <Text style={styles.statValue}>{parking.availableSpots}/{parking.totalSpots}</Text>
                <Text style={styles.statLabel}>Posti</Text>
              </View>
              <View style={styles.statRow}>
                <Text style={styles.statValue}>€{parking.pricePerHour}</Text>
                <Text style={styles.statLabel}>Prezzo/h</Text>
              </View>
              <View style={styles.statRow}>
                <Text style={styles.statValue}>{parking.distance} km</Text>
                <Text style={styles.statLabel}>Distanza</Text>
              </View>
            </View>
            
            <TouchableOpacity 
              style={[
                styles.bookButton,
                parking.status === 'full' && styles.bookButtonDisabled
              ]}
              disabled={parking.status === 'full'}
              onPress={() => handleParkingPress(parking)}
            >
              <Text style={[
                styles.bookButtonText,
                parking.status === 'full' && styles.bookButtonTextDisabled
              ]}>
                {parking.status === 'full' ? 'Pieno' : 'Prenota Posto'}
              </Text>
            </TouchableOpacity>
          </TouchableOpacity>
        ))}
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
    paddingTop: 20,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerText: {
    flex: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#fff',
    opacity: 0.8,
    textAlign: 'left',
  },
  cameraButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 25,
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 15,
  },
  cameraButtonText: {
    fontSize: 20,
  },
  searchContainer: {
    backgroundColor: theme.colors.surface,
    padding: 16,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.background,
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: 12,
    marginBottom: 12,
  },
  searchIcon: {
    fontSize: 18,
    color: theme.colors.placeholder,
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: theme.colors.text,
  },
  clearButton: {
    padding: 5,
  },
  clearButtonText: {
    fontSize: 18,
    color: theme.colors.placeholder,
  },
  filters: {
    flexDirection: 'row',
    gap: 12,
  },
  filterBtn: {
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.primary,
    borderWidth: 1,
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  filterBtnActive: {
    backgroundColor: theme.colors.primary,
  },
  filterText: {
    color: theme.colors.primary,
    fontWeight: 'bold',
    fontSize: 14,
  },
  filterTextActive: {
    color: '#fff',
  },
  photoContainer: {
    backgroundColor: theme.colors.surface,
    margin: 16,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  photoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: 12,
  },
  capturedPhoto: {
    width: 200,
    height: 150,
    borderRadius: 8,
    marginBottom: 12,
  },
  removePhotoButton: {
    backgroundColor: theme.colors.error,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  removePhotoButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  locationErrorContainer: {
    backgroundColor: theme.colors.error,
    margin: 16,
    padding: 16,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  locationErrorText: {
    color: '#fff',
    fontSize: 14,
    flex: 1,
  },
  retryButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  retryButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  locationStatusContainer: {
    backgroundColor: theme.colors.success,
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 12,
    borderRadius: 8,
  },
  locationStatusText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  statsContainer: {
    backgroundColor: theme.colors.surface,
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 16,
    borderRadius: 12,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.colors.success,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: theme.colors.placeholder,
    textAlign: 'center',
  },
  parkingList: {
    flex: 1,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: 16,
  },
  parkingCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  parkingHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  parkingName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.colors.success,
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
  parkingStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  statRow: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.colors.success,
  },
  bookButton: {
    backgroundColor: theme.colors.primary,
    borderRadius: 25,
    paddingVertical: 12,
    alignItems: 'center',
  },
  bookButtonDisabled: {
    backgroundColor: theme.colors.placeholder,
  },
  bookButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  bookButtonTextDisabled: {
    color: theme.colors.text,
  },
});