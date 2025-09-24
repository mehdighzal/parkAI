export const theme = {
  colors: {
    primary: '#2E7D32', // Verde scuro per parcheggi
    accent: '#4CAF50',  // Verde più chiaro
    background: '#F5F5F5',
    surface: '#FFFFFF',
    text: '#212121',
    placeholder: '#757575',
    disabled: '#BDBDBD',
    error: '#F44336',
    success: '#4CAF50',
    warning: '#FF9800',
    info: '#2196F3',
  },
  roundness: 12,
};

export const styles = {
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    margin: 8,
    elevation: 4,
    borderRadius: theme.roundness,
  },
  button: {
    marginVertical: 8,
    borderRadius: theme.roundness,
  },
  input: {
    marginVertical: 8,
  },
  mapContainer: {
    flex: 1,
  },
  parkingMarker: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  availableMarker: {
    backgroundColor: theme.colors.success,
  },
  occupiedMarker: {
    backgroundColor: theme.colors.error,
  },
  reservedMarker: {
    backgroundColor: theme.colors.warning,
  },
};
