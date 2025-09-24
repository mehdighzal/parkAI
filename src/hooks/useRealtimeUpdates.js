import { useState, useEffect, useRef } from 'react';
import realtimeService from './RealtimeService';

// Hook per aggiornamenti in tempo reale
export const useRealtimeUpdates = (parkingId = null) => {
  const [updates, setUpdates] = useState([]);
  const [isConnected, setIsConnected] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(null);
  const listenerId = useRef(`listener_${Date.now()}_${Math.random()}`);

  useEffect(() => {
    // Connessione al servizio
    realtimeService.connect().then(() => {
      setIsConnected(true);
    });

    // Registrazione listener
    realtimeService.subscribe(listenerId.current, (update) => {
      console.log('Aggiornamento ricevuto:', update);
      
      // Filtra aggiornamenti per parcheggio specifico se specificato
      if (parkingId && update.data) {
        if (Array.isArray(update.data)) {
          const relevantUpdates = update.data.filter(
            item => item.parkingId === parkingId
          );
          if (relevantUpdates.length > 0) {
            setUpdates(prev => [...prev, ...relevantUpdates]);
            setLastUpdate(new Date());
          }
        } else if (update.data.parkingId === parkingId) {
          setUpdates(prev => [...prev, update.data]);
          setLastUpdate(new Date());
        }
      } else {
        // Accetta tutti gli aggiornamenti se non specificato parcheggio
        setUpdates(prev => [...prev, update]);
        setLastUpdate(new Date());
      }
    });

    // Cleanup
    return () => {
      realtimeService.unsubscribe(listenerId.current);
    };
  }, [parkingId]);

  // Funzione per inviare notifica personalizzata
  const sendNotification = (title, body, data = {}) => {
    realtimeService.sendPushNotification(title, body, data);
  };

  // Funzione per ottenere statistiche
  const getStats = () => {
    return realtimeService.getConnectionStatus();
  };

  return {
    updates,
    isConnected,
    lastUpdate,
    sendNotification,
    getStats,
  };
};

// Hook per notifiche push
export const usePushNotifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [permissionGranted, setPermissionGranted] = useState(false);
  const listenerId = useRef(`notification_listener_${Date.now()}`);

  useEffect(() => {
    // Registrazione per notifiche push
    realtimeService.subscribe(listenerId.current, (update) => {
      if (update.type === 'push_notification') {
        setNotifications(prev => [update.data, ...prev.slice(0, 9)]); // Mantieni ultime 10
      }
    });

    // Simula richiesta permessi
    setTimeout(() => {
      setPermissionGranted(true);
    }, 1000);

    return () => {
      realtimeService.unsubscribe(listenerId.current);
    };
  }, []);

  const requestPermission = async () => {
    // In una app reale, qui si richiederebbero i permessi per le notifiche
    setPermissionGranted(true);
    return true;
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  return {
    notifications,
    permissionGranted,
    requestPermission,
    clearNotifications,
  };
};

// Hook per monitoraggio parcheggi
export const useParkingMonitor = (parkingIds = []) => {
  const [parkingStatus, setParkingStatus] = useState({});
  const [alerts, setAlerts] = useState([]);
  const listenerId = useRef(`parking_monitor_${Date.now()}`);

  useEffect(() => {
    realtimeService.subscribe(listenerId.current, (update) => {
      if (update.type === 'parking_update' || update.type === 'critical_update') {
        const data = Array.isArray(update.data) ? update.data : [update.data];
        
        data.forEach(item => {
          if (parkingIds.length === 0 || parkingIds.includes(item.parkingId)) {
            setParkingStatus(prev => ({
              ...prev,
              [item.parkingId]: {
                availableSpots: item.availableSpots,
                status: item.status,
                lastUpdated: item.timestamp || new Date().toISOString(),
              }
            }));

            // Genera alert per cambiamenti critici
            if (update.type === 'critical_update') {
              setAlerts(prev => [{
                id: Date.now(),
                parkingId: item.parkingId,
                message: item.message,
                type: item.status === 'full' ? 'warning' : 'success',
                timestamp: item.timestamp,
              }, ...prev.slice(0, 4)]); // Mantieni ultimi 5 alert
            }
          }
        });
      }
    });

    return () => {
      realtimeService.unsubscribe(listenerId.current);
    };
  }, [parkingIds]);

  const clearAlerts = () => {
    setAlerts([]);
  };

  const getParkingStatus = (parkingId) => {
    return parkingStatus[parkingId] || null;
  };

  return {
    parkingStatus,
    alerts,
    clearAlerts,
    getParkingStatus,
  };
};

// Hook per statistiche in tempo reale
export const useRealtimeStats = () => {
  const [stats, setStats] = useState({
    totalUpdates: 0,
    criticalUpdates: 0,
    averageResponseTime: 0,
    connectionUptime: 0,
  });

  const listenerId = useRef(`stats_listener_${Date.now()}`);
  const startTime = useRef(Date.now());

  useEffect(() => {
    realtimeService.subscribe(listenerId.current, (update) => {
      setStats(prev => {
        const newStats = { ...prev };
        newStats.totalUpdates += 1;
        
        if (update.type === 'critical_update') {
          newStats.criticalUpdates += 1;
        }

        newStats.connectionUptime = Date.now() - startTime.current;
        newStats.averageResponseTime = Math.random() * 100; // Mock

        return newStats;
      });
    });

    return () => {
      realtimeService.unsubscribe(listenerId.current);
    };
  }, []);

  return stats;
};
