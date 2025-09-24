import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
  Image,
  Text,
  TouchableOpacity,
  Switch,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme, styles } from '../styles/theme';

export default function ProfileScreen({ navigation }) {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [locationEnabled, setLocationEnabled] = useState(true);
  const [user] = useState({
    name: 'Mario Rossi',
    email: 'mario.rossi@email.com',
    phone: '+39 123 456 7890',
    memberSince: '2023',
    totalBookings: 47,
    totalSaved: 156.80,
    avatar: 'https://via.placeholder.com/150/2E7D32/FFFFFF?text=MR',
  });

  const handleEditProfile = () => {
    Alert.alert('Modifica Profilo', 'Funzionalità in arrivo!');
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Sei sicuro di voler uscire?',
      [
        { text: 'Annulla', style: 'cancel' },
        { text: 'Logout', onPress: () => console.log('Logout') },
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header profilo */}
      <View style={headerStyles.container}>
        <View style={headerStyles.content}>
          <Image
            source={{ uri: user.avatar }}
            style={headerStyles.avatar}
          />
          <View style={headerStyles.info}>
            <Text style={headerStyles.name}>{user.name}</Text>
            <Text style={headerStyles.email}>{user.email}</Text>
            <Text style={headerStyles.memberSince}>
              Membro dal {user.memberSince}
            </Text>
          </View>
          <TouchableOpacity
            onPress={handleEditProfile}
            style={headerStyles.editButton}
          >
            <Ionicons name="create-outline" size={20} color={theme.colors.primary} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Statistiche */}
      <View style={cardStyles.card}>
        <View style={cardStyles.cardContent}>
          <Text style={cardStyles.sectionTitle}>Le Tue Statistiche</Text>
          <View style={cardStyles.statsRow}>
            <View style={cardStyles.statItem}>
              <Text style={cardStyles.statNumber}>{user.totalBookings}</Text>
              <Text style={cardStyles.statLabel}>Prenotazioni</Text>
            </View>
            <View style={cardStyles.statItem}>
              <Text style={cardStyles.statNumber}>€{user.totalSaved}</Text>
              <Text style={cardStyles.statLabel}>Risparmiato</Text>
            </View>
            <View style={cardStyles.statItem}>
              <Text style={cardStyles.statNumber}>4.8</Text>
              <Text style={cardStyles.statLabel}>Rating</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Impostazioni */}
      <View style={cardStyles.card}>
        <View style={cardStyles.cardContent}>
          <Text style={cardStyles.sectionTitle}>Impostazioni</Text>
          
          <View style={cardStyles.settingItem}>
            <View style={cardStyles.settingLeft}>
              <Ionicons name="notifications-outline" size={24} color={theme.colors.primary} />
              <Text style={cardStyles.settingText}>Notifiche</Text>
            </View>
            <Switch
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
              trackColor={{ false: '#767577', true: theme.colors.primary }}
              thumbColor={notificationsEnabled ? '#fff' : '#f4f3f4'}
            />
          </View>

          <View style={cardStyles.settingItem}>
            <View style={cardStyles.settingLeft}>
              <Ionicons name="location-outline" size={24} color={theme.colors.primary} />
              <Text style={cardStyles.settingText}>Localizzazione</Text>
            </View>
            <Switch
              value={locationEnabled}
              onValueChange={setLocationEnabled}
              trackColor={{ false: '#767577', true: theme.colors.primary }}
              thumbColor={locationEnabled ? '#fff' : '#f4f3f4'}
            />
          </View>
        </View>
      </View>

      {/* Supporto */}
      <View style={cardStyles.card}>
        <View style={cardStyles.cardContent}>
          <Text style={cardStyles.sectionTitle}>Supporto</Text>
          
          <TouchableOpacity style={cardStyles.supportItem}>
            <Ionicons name="help-circle-outline" size={24} color={theme.colors.primary} />
            <Text style={cardStyles.supportText}>Centro Assistenza</Text>
            <Ionicons name="chevron-forward" size={20} color={theme.colors.placeholder} />
          </TouchableOpacity>

          <TouchableOpacity style={cardStyles.supportItem}>
            <Ionicons name="mail-outline" size={24} color={theme.colors.primary} />
            <Text style={cardStyles.supportText}>Contattaci</Text>
            <Ionicons name="chevron-forward" size={20} color={theme.colors.placeholder} />
          </TouchableOpacity>

          <TouchableOpacity style={cardStyles.supportItem}>
            <Ionicons name="information-circle-outline" size={24} color={theme.colors.primary} />
            <Text style={cardStyles.supportText}>Informazioni App</Text>
            <Ionicons name="chevron-forward" size={20} color={theme.colors.placeholder} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Logout */}
      <View style={actionStyles.container}>
        <TouchableOpacity
          onPress={handleLogout}
          style={actionStyles.logoutButton}
        >
          <Ionicons name="log-out-outline" size={20} color="white" />
          <Text style={actionStyles.logoutButtonText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const headerStyles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.primary,
    padding: 20,
    paddingTop: 40,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginRight: 16,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 4,
  },
  email: {
    fontSize: 16,
    color: 'white',
    opacity: 0.9,
    marginBottom: 4,
  },
  memberSince: {
    fontSize: 14,
    color: 'white',
    opacity: 0.8,
  },
  editButton: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 20,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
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
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    color: theme.colors.text,
  },
  statsRow: {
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
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: theme.colors.placeholder,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.placeholder + '20',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingText: {
    fontSize: 16,
    color: theme.colors.text,
    marginLeft: 12,
  },
  supportItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.placeholder + '20',
  },
  supportText: {
    fontSize: 16,
    color: theme.colors.text,
    marginLeft: 12,
    flex: 1,
  },
});

const actionStyles = StyleSheet.create({
  container: {
    padding: 16,
  },
  logoutButton: {
    backgroundColor: theme.colors.error,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: theme.roundness,
  },
  logoutButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
});