import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  Dimensions,
  Alert,
  Linking,
  Text,
  TouchableOpacity,
} from 'react-native';
// import MapView, { Marker, Polyline } from 'react-native-maps'; // Commented out - requires react-native-maps
import { Ionicons } from '@expo/vector-icons';
import * as Location from 'expo-location';
import { theme, styles } from '../styles/theme';

const { width, height } = Dimensions.get('window');

export default function NavigationGuideScreen({ route, navigation }) {
  const { parking, reservationCode, duration, paymentConfirmed } = route.params;
  const [currentLocation, setCurrentLocation] = useState(null);
  const [distance, setDistance] = useState(null);
  const [estimatedTime, setEstimatedTime] = useState(null);
  const [isNavigating, setIsNavigating] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(15 * 60); // 15 minuti in secondi
  const [isArrived, setIsArrived] = useState(false);

  // Mock route coordinates (in una app reale verrebbero da un servizio di routing)
  const routeCoordinates = [
    { latitude: 43.7230, longitude: 10.3966 }, // Posizione utente simulata
    { latitude: 43.7225, longitude: 10.3960 },
    { latitude: 43.7220, longitude: 10.3955 },
    { latitude: 43.7215, longitude: 10.3950 },
    parking.coordinates, // Destinazione
  ];

  useEffect(() => {
    getCurrentLocation();
    calculateDistanceAndTime();
    startTimer();
  }, []);

  const getCurrentLocation = async () => {
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Errore', 'Permesso di accesso alla posizione negato');
        return;
      }

      let location = await Location.getCurrentPositionAsync({});
      setCurrentLocation(location.coords);
    } catch (error) {
      // Usa posizione simulata se non disponibile
      setCurrentLocation({ latitude: 43.7230, longitude: 10.3966 });
    }
  };

  const calculateDistanceAndTime = () => {
    if (!currentLocation) return;

    // Calcolo semplificato della distanza
    const latDiff = Math.abs(parking.coordinates.latitude - currentLocation.latitude);
    const lonDiff = Math.abs(parking.coordinates.longitude - currentLocation.longitude);
    const distanceKm = Math.sqrt(latDiff * latDiff + lonDiff * lonDiff) * 111; // Approssimazione
    
    setDistance(distanceKm.toFixed(1));
    setEstimatedTime(Math.round(distanceKm * 2)); // 2 minuti per km
  };

  const startTimer = () => {
    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 0) {
          clearInterval(timer);
          Alert.alert(
            'Tempo Scaduto',
            'Il tempo per raggiungere il parcheggio è scaduto. La prenotazione è stata annullata.',
            [{ text: 'OK', onPress: () => navigation.navigate('Home') }]
          );
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  };

  const handleStartNavigation = () => {
    setIsNavigating(true);
    // In una app reale, qui si aprirebbe l'app di navigazione predefinita
    Alert.alert(
      'Navigazione Avviata',
      'Aprire l\'app di navigazione per le indicazioni dettagliate?',
      [
        { text: 'Annulla', style: 'cancel' },
        {
          text: 'Apri',
          onPress: () => {
            const url = `https://maps.google.com/maps?daddr=${parking.coordinates.latitude},${parking.coordinates.longitude}`;
            Linking.openURL(url);
          },
        },
      ]
    );
  };

  const handleArrived = () => {
    setIsArrived(true);
    Alert.alert(
      'Sei Arrivato!',
      'Confermi di essere arrivato al parcheggio?',
      [
        { text: 'Annulla', style: 'cancel' },
        {
          text: 'Conferma',
          onPress: () => {
            Alert.alert(
              'Parcheggio Attivato',
              `Il tuo parcheggio è ora attivo per ${duration} ${duration === 1 ? 'ora' : 'ore'}. Buona permanenza!`,
              [{ text: 'OK' }]
            );
          },
        },
      ]
    );
  };

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const getProgressPercentage = () => {
    return Math.max(0, (15 * 60 - timeRemaining) / (15 * 60));
  };

  const region = currentLocation ? {
    latitude: (currentLocation.latitude + parking.coordinates.latitude) / 2,
    longitude: (currentLocation.longitude + parking.coordinates.longitude) / 2,
    latitudeDelta: 0.01,
    longitudeDelta: 0.01,
  } : {
    latitude: parking.coordinates.latitude,
    longitude: parking.coordinates.longitude,
    latitudeDelta: 0.01,
    longitudeDelta: 0.01,
  };

  return (
    <View style={styles.container}>
      {/* Header con informazioni prenotazione */}
      <Surface style={headerStyles.container}>
        <View style={headerStyles.content}>
          <View style={headerStyles.info}>
            <Title style={headerStyles.title}>{parking.name}</Title>
            <Text style={headerStyles.code}>Codice: {reservationCode}</Text>
            <Text style={headerStyles.duration}>
              Durata: {duration} {duration === 1 ? 'ora' : 'ore'}
            </Text>
          </View>
          <View style={headerStyles.status}>
            <Chip
              style={[
                headerStyles.statusChip,
                { backgroundColor: isArrived ? theme.colors.success : theme.colors.warning }
              ]}
              textStyle={headerStyles.statusText}
            >
              {isArrived ? 'Arrivato' : 'In Viaggio'}
            </Chip>
          </View>
        </View>
      </Surface>

      {/* Timer e progresso */}
      <Card style={cardStyles.card}>
        <Card.Content>
          <View style={cardStyles.timerRow}>
            <View style={cardStyles.timerInfo}>
              <Text style={cardStyles.timerLabel}>Tempo rimanente</Text>
              <Text style={cardStyles.timerValue}>{formatTime(timeRemaining)}</Text>
            </View>
            <View style={cardStyles.distanceInfo}>
              <Text style={cardStyles.distanceLabel}>Distanza</Text>
              <Text style={cardStyles.distanceValue}>{distance} km</Text>
            </View>
          </View>
          <ProgressBar
            progress={getProgressPercentage()}
            color={theme.colors.primary}
            style={cardStyles.progressBar}
          />
          <Text style={cardStyles.progressText}>
            {isArrived ? 'Parcheggio attivato' : 'Raggiungi il parcheggio entro il tempo limite'}
          </Text>
        </Card.Content>
      </Card>

      {/* Mappa */}
      <View style={mapStyles.container}>
        <MapView
          style={mapStyles.map}
          region={region}
          showsUserLocation={true}
          showsMyLocationButton={true}
        >
          {/* Marker destinazione */}
          <Marker
            coordinate={parking.coordinates}
            title={parking.name}
            description={parking.address}
          >
            <View style={[
              mapStyles.destinationMarker,
              { backgroundColor: isArrived ? theme.colors.success : theme.colors.primary }
            ]}>
              <Ionicons name="car" size={20} color="white" />
            </View>
          </Marker>

          {/* Route */}
          {isNavigating && (
            <Polyline
              coordinates={routeCoordinates}
              strokeColor={theme.colors.primary}
              strokeWidth={4}
            />
          )}
        </MapView>

        {/* Overlay azioni */}
        <View style={mapStyles.overlay}>
          {!isArrived && (
            <Button
              mode="contained"
              onPress={isNavigating ? handleArrived : handleStartNavigation}
              style={mapStyles.actionButton}
              icon={isNavigating ? "check-circle" : "navigation"}
            >
              {isNavigating ? 'Sono Arrivato' : 'Avvia Navigazione'}
            </Button>
          )}
        </View>
      </View>

      {/* Informazioni aggiuntive */}
      <Card style={cardStyles.card}>
        <Card.Content>
          <Title style={cardStyles.sectionTitle}>Informazioni Parcheggio</Title>
          <View style={cardStyles.infoRow}>
            <Ionicons name="location" size={20} color={theme.colors.primary} />
            <Text style={cardStyles.infoText}>{parking.address}</Text>
          </View>
          <View style={cardStyles.infoRow}>
            <Ionicons name="time" size={20} color={theme.colors.primary} />
            <Text style={cardStyles.infoText}>
              Tempo stimato: {estimatedTime} minuti
            </Text>
          </View>
          <View style={cardStyles.infoRow}>
            <Ionicons name="car" size={20} color={theme.colors.primary} />
            <Text style={cardStyles.infoText}>
              Posti disponibili: {parking.availableSpots}
            </Text>
          </View>
          {paymentConfirmed && (
            <View style={cardStyles.infoRow}>
              <Ionicons name="checkmark-circle" size={20} color={theme.colors.success} />
              <Text style={[cardStyles.infoText, { color: theme.colors.success }]}>
                Pagamento confermato
              </Text>
            </View>
          )}
        </Card.Content>
      </Card>
    </View>
  );
}

const headerStyles = StyleSheet.create({
  container: {
    elevation: 4,
    backgroundColor: theme.colors.surface,
  },
  content: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  info: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  code: {
    fontSize: 14,
    color: theme.colors.primary,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  duration: {
    fontSize: 12,
    color: theme.colors.placeholder,
  },
  status: {
    marginLeft: 16,
  },
  statusChip: {
    alignSelf: 'flex-start',
  },
  statusText: {
    color: 'white',
    fontWeight: 'bold',
  },
});

const cardStyles = StyleSheet.create({
  card: {
    margin: 16,
    marginBottom: 8,
    elevation: 2,
  },
  timerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  timerInfo: {
    alignItems: 'flex-start',
  },
  timerLabel: {
    fontSize: 14,
    color: theme.colors.placeholder,
    marginBottom: 4,
  },
  timerValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.colors.primary,
  },
  distanceInfo: {
    alignItems: 'flex-end',
  },
  distanceLabel: {
    fontSize: 14,
    color: theme.colors.placeholder,
    marginBottom: 4,
  },
  distanceValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
    marginBottom: 8,
  },
  progressText: {
    fontSize: 12,
    color: theme.colors.placeholder,
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  infoText: {
    marginLeft: 12,
    fontSize: 14,
    color: theme.colors.text,
  },
});

const mapStyles = StyleSheet.create({
  container: {
    flex: 1,
    margin: 16,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 4,
  },
  map: {
    flex: 1,
  },
  destinationMarker: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
  },
  overlay: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    right: 16,
  },
  actionButton: {
    backgroundColor: theme.colors.primary,
    borderRadius: 8,
  },
});
