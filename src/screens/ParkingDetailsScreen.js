import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Dimensions,
  Alert,
  Image,
  Text,
  TouchableOpacity,
  TextInput,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme, styles } from '../styles/theme';

const { width } = Dimensions.get('window');

export default function ParkingDetailsScreen({ route, navigation }) {
  const { parking } = route.params;
  const [selectedDuration, setSelectedDuration] = useState(1);
  const [totalPrice, setTotalPrice] = useState(parking.pricePerHour);
  const [isReserved, setIsReserved] = useState(false);
  const [reservationCode, setReservationCode] = useState('');

  const durations = [
    { hours: 1, label: '1 ora', price: parking.pricePerHour },
    { hours: 2, label: '2 ore', price: parking.pricePerHour * 2 },
    { hours: 4, label: '4 ore', price: parking.pricePerHour * 4 },
    { hours: 8, label: '8 ore', price: parking.pricePerHour * 8 },
  ];

  useEffect(() => {
    const selectedDurationData = durations.find(d => d.hours === selectedDuration);
    setTotalPrice(selectedDurationData ? selectedDurationData.price : parking.pricePerHour);
  }, [selectedDuration]);

  const handleReserve = () => {
    if (parking.availableSpots === 0) {
      Alert.alert('Parcheggio pieno', 'Non ci sono posti disponibili in questo parcheggio.');
      return;
    }

    Alert.alert(
      'Conferma Prenotazione',
      `Vuoi prenotare un posto per ${selectedDuration} ${selectedDuration === 1 ? 'ora' : 'ore'}?\n\nTotale: €${totalPrice.toFixed(2)}`,
      [
        { text: 'Annulla', style: 'cancel' },
        { 
          text: 'Conferma', 
          onPress: () => {
            const code = Math.random().toString(36).substr(2, 8).toUpperCase();
            setReservationCode(code);
            setIsReserved(true);
            Alert.alert(
              'Prenotazione Confermata!',
              `Il tuo codice di prenotazione è: ${code}\n\nHai 15 minuti per raggiungere il parcheggio.`,
              [{ text: 'OK' }]
            );
          }
        }
      ]
    );
  };

  const handleNavigate = () => {
    navigation.navigate('NavigationGuide', { 
      parking, 
      reservationCode,
      duration: selectedDuration 
    });
  };

  const handlePayment = () => {
    navigation.navigate('Payment', { 
      parking, 
      duration: selectedDuration,
      totalPrice,
      reservationCode 
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'available':
        return theme.colors.success;
      case 'full':
        return theme.colors.error;
      case 'reserved':
        return theme.colors.warning;
      default:
        return theme.colors.primary;
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'available':
        return 'Disponibile';
      case 'full':
        return 'Pieno';
      case 'reserved':
        return 'Riservato';
      default:
        return 'Sconosciuto';
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header con immagine */}
      <View style={headerStyles.container}>
        <View style={headerStyles.imageContainer}>
          <Image
            source={{ uri: 'https://via.placeholder.com/400x200/2E7D32/FFFFFF?text=Parcheggio' }}
            style={headerStyles.image}
            resizeMode="cover"
          />
          <View style={headerStyles.overlay}>
            <Text style={headerStyles.title}>{parking.name}</Text>
            <Text style={headerStyles.address}>{parking.address}</Text>
          </View>
        </View>
      </View>

      {/* Informazioni principali */}
      <View style={cardStyles.card}>
        <View style={cardStyles.cardContent}>
          <View style={cardStyles.statusRow}>
            <View style={cardStyles.statusInfo}>
              <Text style={cardStyles.statusLabel}>Stato</Text>
              <View style={[cardStyles.statusChip, { backgroundColor: getStatusColor(parking.status) }]}>
                <Text style={cardStyles.statusText}>
                  {getStatusText(parking.status)}
                </Text>
              </View>
            </View>
            <View style={cardStyles.spotsInfo}>
              <Text style={cardStyles.spotsLabel}>Posti disponibili</Text>
              <Text style={cardStyles.spotsNumber}>{parking.availableSpots}/{parking.totalSpots}</Text>
            </View>
          </View>
          
          <View style={cardStyles.divider} />
          
          <View style={cardStyles.priceRow}>
            <View style={cardStyles.priceInfo}>
              <Text style={cardStyles.priceLabel}>Prezzo orario</Text>
              <Text style={cardStyles.priceValue}>€{parking.pricePerHour}</Text>
            </View>
            <View style={cardStyles.distanceInfo}>
              <Text style={cardStyles.distanceLabel}>Distanza</Text>
              <Text style={cardStyles.distanceValue}>{parking.distance} km</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Selezione durata */}
      <View style={cardStyles.card}>
        <View style={cardStyles.cardContent}>
          <Text style={cardStyles.sectionTitle}>Durata sosta</Text>
          <View style={cardStyles.durationContainer}>
            {durations.map((duration) => (
              <TouchableOpacity
                key={duration.hours}
                onPress={() => setSelectedDuration(duration.hours)}
                style={[
                  cardStyles.durationChip,
                  selectedDuration === duration.hours && cardStyles.selectedChip
                ]}
              >
                <Text style={[
                  cardStyles.durationText,
                  selectedDuration === duration.hours && cardStyles.selectedText
                ]}>
                  {duration.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <View style={cardStyles.totalContainer}>
            <Text style={cardStyles.totalLabel}>Totale:</Text>
            <Text style={cardStyles.totalPrice}>€{totalPrice.toFixed(2)}</Text>
          </View>
        </View>
      </View>

      {/* Servizi */}
      <View style={cardStyles.card}>
        <View style={cardStyles.cardContent}>
          <Text style={cardStyles.sectionTitle}>Servizi</Text>
          <View style={cardStyles.serviceItem}>
            <Ionicons name="videocam" size={24} color={theme.colors.primary} />
            <Text style={cardStyles.serviceText}>Videosorveglianza 24/7</Text>
          </View>
          <View style={cardStyles.serviceItem}>
            <Ionicons name="shield-checkmark" size={24} color={theme.colors.primary} />
            <Text style={cardStyles.serviceText}>Accesso controllato</Text>
          </View>
          <View style={cardStyles.serviceItem}>
            <Ionicons name="bulb" size={24} color={theme.colors.primary} />
            <Text style={cardStyles.serviceText}>Illuminazione LED</Text>
          </View>
          <View style={cardStyles.serviceItem}>
            <Ionicons name="leaf" size={24} color={theme.colors.primary} />
            <Text style={cardStyles.serviceText}>Pulizia giornaliera</Text>
          </View>
        </View>
      </View>

      {/* Prenotazione confermata */}
      {isReserved && (
        <View style={[cardStyles.card, cardStyles.reservationCard]}>
          <View style={cardStyles.cardContent}>
            <View style={cardStyles.reservationHeader}>
              <Ionicons name="checkmark-circle" size={32} color={theme.colors.success} />
              <Text style={cardStyles.reservationTitle}>Prenotazione Attiva</Text>
            </View>
            <Text style={cardStyles.reservationCode}>Codice: {reservationCode}</Text>
            <Text style={cardStyles.reservationTime}>
              Durata: {selectedDuration} {selectedDuration === 1 ? 'ora' : 'ore'}
            </Text>
            <Text style={cardStyles.reservationNote}>
              Hai 15 minuti per raggiungere il parcheggio
            </Text>
          </View>
        </View>
      )}

      {/* Azioni */}
      <View style={actionStyles.container}>
        {!isReserved ? (
          <>
            <TouchableOpacity
              style={[
                actionStyles.reserveButton,
                parking.availableSpots === 0 && actionStyles.buttonDisabled
              ]}
              onPress={handleReserve}
              disabled={parking.availableSpots === 0}
            >
              <Ionicons name="bookmark" size={20} color="white" style={actionStyles.buttonIcon} />
              <Text style={actionStyles.buttonText}>Prenota Posto</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={actionStyles.navigateButton}
              onPress={handleNavigate}
            >
              <Ionicons name="navigation" size={20} color={theme.colors.primary} style={actionStyles.buttonIcon} />
              <Text style={[actionStyles.buttonText, { color: theme.colors.primary }]}>Naviga</Text>
            </TouchableOpacity>
          </>
        ) : (
          <>
            <TouchableOpacity
              style={actionStyles.navigateButton}
              onPress={handleNavigate}
            >
              <Ionicons name="navigation" size={20} color={theme.colors.primary} style={actionStyles.buttonIcon} />
              <Text style={[actionStyles.buttonText, { color: theme.colors.primary }]}>Vai al Parcheggio</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={actionStyles.paymentButton}
              onPress={handlePayment}
            >
              <Ionicons name="credit-card" size={20} color={theme.colors.accent} style={actionStyles.buttonIcon} />
              <Text style={[actionStyles.buttonText, { color: theme.colors.accent }]}>Paga Ora</Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </ScrollView>
  );
}

const headerStyles = StyleSheet.create({
  container: {
    elevation: 4,
  },
  imageContainer: {
    height: 200,
    position: 'relative',
  },
  image: {
    flex: 1,
    height: 200,
  },
  overlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.6)',
    padding: 16,
  },
  title: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
  address: {
    color: 'white',
    fontSize: 14,
  },
});

const cardStyles = StyleSheet.create({
  card: {
    margin: 16,
    marginBottom: 8,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.roundness,
    elevation: 2,
    ...(Platform.OS === 'web' ? {
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    } : {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
    }),
  },
  cardContent: {
    padding: 16,
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  statusInfo: {
    flex: 1,
  },
  statusLabel: {
    fontSize: 14,
    color: theme.colors.placeholder,
    marginBottom: 4,
  },
  statusChip: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  statusText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 12,
  },
  spotsInfo: {
    alignItems: 'flex-end',
  },
  spotsLabel: {
    fontSize: 14,
    color: theme.colors.placeholder,
    marginBottom: 4,
  },
  spotsNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.primary,
  },
  divider: {
    height: 1,
    backgroundColor: theme.colors.placeholder,
    marginVertical: 16,
    opacity: 0.3,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  priceInfo: {
    flex: 1,
  },
  priceLabel: {
    fontSize: 14,
    color: theme.colors.placeholder,
    marginBottom: 4,
  },
  priceValue: {
    fontSize: 20,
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
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    color: theme.colors.text,
  },
  durationContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  durationChip: {
    marginRight: 8,
    marginBottom: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: theme.colors.primary,
    backgroundColor: 'white',
  },
  selectedChip: {
    backgroundColor: theme.colors.primary,
  },
  durationText: {
    color: theme.colors.primary,
    fontWeight: '500',
  },
  selectedText: {
    color: 'white',
  },
  totalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: theme.colors.disabled,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  totalPrice: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.colors.primary,
  },
  serviceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  serviceText: {
    marginLeft: 12,
    fontSize: 16,
    color: theme.colors.text,
  },
  reservationCard: {
    backgroundColor: theme.colors.success + '10',
    borderColor: theme.colors.success,
    borderWidth: 1,
  },
  reservationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  reservationTitle: {
    marginLeft: 12,
    color: theme.colors.success,
    fontSize: 18,
    fontWeight: 'bold',
  },
  reservationCode: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
    color: theme.colors.text,
  },
  reservationTime: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 8,
    color: theme.colors.text,
  },
  reservationNote: {
    fontSize: 12,
    textAlign: 'center',
    color: theme.colors.placeholder,
    fontStyle: 'italic',
  },
});

const actionStyles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 12,
  },
  reserveButton: {
    backgroundColor: theme.colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: theme.roundness,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  navigateButton: {
    borderWidth: 1,
    borderColor: theme.colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: theme.roundness,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.surface,
  },
  paymentButton: {
    borderWidth: 1,
    borderColor: theme.colors.accent,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: theme.roundness,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.surface,
  },
  buttonDisabled: {
    backgroundColor: theme.colors.disabled,
  },
  buttonIcon: {
    marginRight: 8,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
  },
});
