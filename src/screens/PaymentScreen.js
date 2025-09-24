import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
  Dimensions,
  Text,
  TouchableOpacity,
  TextInput,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme, styles } from '../styles/theme';

const { width } = Dimensions.get('window');

export default function PaymentScreen({ route, navigation }) {
  const { parking, duration, totalPrice, reservationCode } = route.params;
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('card');
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [cardholderName, setCardholderName] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const paymentMethods = [
    {
      id: 'card',
      name: 'Carta di Credito/Debito',
      icon: 'card',
      description: 'Visa, Mastercard, American Express',
    },
    {
      id: 'paypal',
      name: 'PayPal',
      icon: 'logo-paypal',
      description: 'Paga con il tuo account PayPal',
    },
    {
      id: 'apple',
      name: 'Apple Pay',
      icon: 'logo-apple',
      description: 'Paga con Apple Pay',
    },
    {
      id: 'google',
      name: 'Google Pay',
      icon: 'logo-google',
      description: 'Paga con Google Pay',
    },
  ];

  const formatCardNumber = (text) => {
    // Rimuove tutti i caratteri non numerici
    const cleaned = text.replace(/\D/g, '');
    // Aggiunge spazi ogni 4 cifre
    const formatted = cleaned.replace(/(\d{4})(?=\d)/g, '$1 ');
    return formatted;
  };

  const formatExpiryDate = (text) => {
    // Rimuove tutti i caratteri non numerici
    const cleaned = text.replace(/\D/g, '');
    // Aggiunge slash dopo 2 cifre
    if (cleaned.length >= 2) {
      return cleaned.substring(0, 2) + '/' + cleaned.substring(2, 4);
    }
    return cleaned;
  };

  const validateCardNumber = (number) => {
    // Rimuove spazi e controlla se è lungo 16 cifre
    const cleaned = number.replace(/\s/g, '');
    return cleaned.length === 16 && /^\d+$/.test(cleaned);
  };

  const validateExpiryDate = (date) => {
    const cleaned = date.replace(/\D/g, '');
    if (cleaned.length !== 4) return false;
    
    const month = parseInt(cleaned.substring(0, 2));
    const year = parseInt(cleaned.substring(2, 4));
    const currentYear = new Date().getFullYear() % 100;
    
    return month >= 1 && month <= 12 && year >= currentYear;
  };

  const validateCVV = (cvv) => {
    return cvv.length === 3 && /^\d+$/.test(cvv);
  };

  const handlePayment = async () => {
    if (selectedPaymentMethod === 'card') {
      if (!validateCardNumber(cardNumber)) {
        Alert.alert('Errore', 'Numero carta non valido');
        return;
      }
      if (!validateExpiryDate(expiryDate)) {
        Alert.alert('Errore', 'Data scadenza non valida');
        return;
      }
      if (!validateCVV(cvv)) {
        Alert.alert('Errore', 'CVV non valido');
        return;
      }
      if (!cardholderName.trim()) {
        Alert.alert('Errore', 'Nome titolare carta richiesto');
        return;
      }
    }

    setIsProcessing(true);

    // Simula elaborazione pagamento
    setTimeout(() => {
      setIsProcessing(false);
      Alert.alert(
        'Pagamento Confermato!',
        `Il pagamento di €${totalPrice.toFixed(2)} è stato elaborato con successo.\n\nRiceverai una ricevuta via email.`,
        [
          {
            text: 'OK',
            onPress: () => {
              navigation.navigate('NavigationGuide', {
                parking,
                reservationCode,
                duration,
                paymentConfirmed: true,
              });
            },
          },
        ]
      );
    }, 2000);
  };

  const renderPaymentMethod = (method) => (
    <TouchableOpacity
      key={method.id}
      style={paymentStyles.methodItem}
      onPress={() => setSelectedPaymentMethod(method.id)}
    >
      <View style={paymentStyles.methodContent}>
        <View style={paymentStyles.methodLeft}>
          <View style={[
            paymentStyles.radioButton,
            selectedPaymentMethod === method.id && paymentStyles.radioButtonSelected
          ]}>
            {selectedPaymentMethod === method.id && (
              <View style={paymentStyles.radioButtonInner} />
            )}
          </View>
          <View style={paymentStyles.methodText}>
            <Text style={paymentStyles.methodName}>{method.name}</Text>
            <Text style={paymentStyles.methodDescription}>{method.description}</Text>
          </View>
        </View>
        <Ionicons
          name={method.icon}
          size={24}
          color={theme.colors.primary}
          style={paymentStyles.methodIcon}
        />
      </View>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container}>
      {/* Riepilogo ordine */}
      <View style={cardStyles.card}>
        <View style={cardStyles.cardContent}>
          <Text style={cardStyles.sectionTitle}>Riepilogo Ordine</Text>
          <View style={cardStyles.summaryRow}>
            <Text style={cardStyles.summaryLabel}>Parcheggio:</Text>
            <Text style={cardStyles.summaryValue}>{parking.name}</Text>
          </View>
          <View style={cardStyles.summaryRow}>
            <Text style={cardStyles.summaryLabel}>Durata:</Text>
            <Text style={cardStyles.summaryValue}>{duration} {duration === 1 ? 'ora' : 'ore'}</Text>
          </View>
          <View style={cardStyles.summaryRow}>
            <Text style={cardStyles.summaryLabel}>Codice prenotazione:</Text>
            <Text style={cardStyles.summaryValue}>{reservationCode}</Text>
          </View>
          <View style={cardStyles.divider} />
          <View style={cardStyles.totalRow}>
            <Text style={cardStyles.totalLabel}>Totale:</Text>
            <Text style={cardStyles.totalPrice}>€{totalPrice.toFixed(2)}</Text>
          </View>
        </View>
      </View>

      {/* Metodi di pagamento */}
      <View style={cardStyles.card}>
        <View style={cardStyles.cardContent}>
          <Text style={cardStyles.sectionTitle}>Metodo di Pagamento</Text>
          {paymentMethods.map(renderPaymentMethod)}
        </View>
      </View>

      {/* Dettagli carta */}
      {selectedPaymentMethod === 'card' && (
        <View style={cardStyles.card}>
          <View style={cardStyles.cardContent}>
            <Text style={cardStyles.sectionTitle}>Dettagli Carta</Text>
            
            <View style={cardStyles.inputContainer}>
              <Text style={cardStyles.inputLabel}>Numero Carta</Text>
              <TextInput
                value={cardNumber}
                onChangeText={(text) => setCardNumber(formatCardNumber(text))}
                placeholder="1234 5678 9012 3456"
                keyboardType="numeric"
                maxLength={19}
                style={cardStyles.input}
              />
              <Ionicons name="card" size={20} color={theme.colors.primary} style={cardStyles.inputIcon} />
            </View>

            <View style={cardStyles.rowInputs}>
              <View style={[cardStyles.inputContainer, cardStyles.halfInput]}>
                <Text style={cardStyles.inputLabel}>Scadenza</Text>
                <TextInput
                  value={expiryDate}
                  onChangeText={(text) => setExpiryDate(formatExpiryDate(text))}
                  placeholder="MM/AA"
                  keyboardType="numeric"
                  maxLength={5}
                  style={cardStyles.input}
                />
              </View>
              <View style={[cardStyles.inputContainer, cardStyles.halfInput]}>
                <Text style={cardStyles.inputLabel}>CVV</Text>
                <TextInput
                  value={cvv}
                  onChangeText={setCvv}
                  placeholder="123"
                  keyboardType="numeric"
                  maxLength={3}
                  secureTextEntry
                  style={cardStyles.input}
                />
              </View>
            </View>

            <View style={cardStyles.inputContainer}>
              <Text style={cardStyles.inputLabel}>Nome Titolare</Text>
              <TextInput
                value={cardholderName}
                onChangeText={setCardholderName}
                placeholder="Mario Rossi"
                style={cardStyles.input}
              />
            </View>
          </View>
        </View>
      )}

      {/* Sicurezza */}
      <View style={cardStyles.securityCard}>
        <View style={cardStyles.cardContent}>
          <View style={cardStyles.securityRow}>
            <Ionicons name="shield-checkmark" size={24} color={theme.colors.success} />
            <View style={cardStyles.securityText}>
              <Text style={cardStyles.securityTitle}>Pagamento Sicuro</Text>
              <Text style={cardStyles.securityDescription}>
                I tuoi dati sono protetti con crittografia SSL e non vengono memorizzati.
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* Pulsante pagamento */}
      <View style={actionStyles.container}>
        <TouchableOpacity
          style={[
            actionStyles.payButton,
            isProcessing && actionStyles.payButtonDisabled
          ]}
          onPress={handlePayment}
          disabled={isProcessing}
        >
          <Ionicons name="credit-card" size={20} color="white" style={actionStyles.buttonIcon} />
          <Text style={actionStyles.payButtonText}>
            {isProcessing ? 'Elaborazione...' : `Paga €${totalPrice.toFixed(2)}`}
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[
            actionStyles.cancelButton,
            isProcessing && actionStyles.cancelButtonDisabled
          ]}
          onPress={() => navigation.goBack()}
          disabled={isProcessing}
        >
          <Text style={actionStyles.cancelButtonText}>Annulla</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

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
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    color: theme.colors.text,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  summaryLabel: {
    fontSize: 14,
    color: theme.colors.placeholder,
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  divider: {
    height: 1,
    backgroundColor: theme.colors.placeholder,
    marginVertical: 12,
    opacity: 0.3,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  totalPrice: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.colors.primary,
  },
  inputContainer: {
    marginBottom: 16,
    position: 'relative',
  },
  inputLabel: {
    fontSize: 14,
    color: theme.colors.text,
    marginBottom: 8,
    fontWeight: '500',
  },
  input: {
    borderWidth: 1,
    borderColor: theme.colors.placeholder,
    borderRadius: theme.roundness,
    padding: 12,
    fontSize: 16,
    color: theme.colors.text,
    backgroundColor: theme.colors.surface,
  },
  inputIcon: {
    position: 'absolute',
    right: 12,
    top: 32,
  },
  rowInputs: {
    flexDirection: 'row',
    gap: 12,
  },
  halfInput: {
    flex: 1,
  },
  securityCard: {
    margin: 16,
    marginBottom: 8,
    backgroundColor: theme.colors.success + '10',
    borderColor: theme.colors.success,
    borderWidth: 1,
    borderRadius: theme.roundness,
  },
  securityRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  securityText: {
    marginLeft: 12,
    flex: 1,
  },
  securityTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.colors.success,
    marginBottom: 4,
  },
  securityDescription: {
    fontSize: 12,
    color: theme.colors.text,
  },
});

const paymentStyles = StyleSheet.create({
  methodItem: {
    marginBottom: 12,
  },
  methodContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  methodLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  radioButton: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: theme.colors.placeholder,
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioButtonSelected: {
    borderColor: theme.colors.primary,
  },
  radioButtonInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: theme.colors.primary,
  },
  methodText: {
    flex: 1,
  },
  methodName: {
    fontSize: 16,
    fontWeight: '500',
    color: theme.colors.text,
    marginBottom: 2,
  },
  methodDescription: {
    fontSize: 12,
    color: theme.colors.placeholder,
  },
  methodIcon: {
    marginLeft: 8,
  },
});

const actionStyles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 12,
  },
  payButton: {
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
  payButtonDisabled: {
    backgroundColor: theme.colors.disabled,
  },
  payButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  buttonIcon: {
    marginRight: 8,
  },
  cancelButton: {
    borderWidth: 1,
    borderColor: theme.colors.placeholder,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: theme.roundness,
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
  },
  cancelButtonDisabled: {
    borderColor: theme.colors.disabled,
    backgroundColor: theme.colors.disabled + '20',
  },
  cancelButtonText: {
    color: theme.colors.placeholder,
    fontSize: 16,
    fontWeight: '500',
  },
});
