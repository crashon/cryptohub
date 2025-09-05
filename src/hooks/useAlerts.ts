import { useState, useEffect, useCallback } from 'react';
import { useWebSocket } from '../contexts/WebSocketContext';
import { useNotification } from '../contexts/NotificationContext';
import { PriceAlert, AlertTemplate } from '../types';

interface AlertStats {
  total: number;
  active: number;
  triggered: number;
}

export const useAlerts = () => {
  const [alerts, setAlerts] = useState<PriceAlert[]>([]);
  const [alertHistory, setAlertHistory] = useState<PriceAlert[]>([]);
  const { prices } = useWebSocket();
  const { addNotification } = useNotification();

  // Load alerts from localStorage on mount
  useEffect(() => {
    const savedAlerts = localStorage.getItem('crypto_alerts');
    const savedHistory = localStorage.getItem('crypto_alert_history');
    
    if (savedAlerts) {
      try {
        setAlerts(JSON.parse(savedAlerts));
      } catch (error) {
        console.error('Failed to load alerts:', error);
      }
    }
    
    if (savedHistory) {
      try {
        setAlertHistory(JSON.parse(savedHistory));
      } catch (error) {
        console.error('Failed to load alert history:', error);
      }
    }
  }, []);

  // Save alerts to localStorage whenever alerts change
  useEffect(() => {
    localStorage.setItem('crypto_alerts', JSON.stringify(alerts));
  }, [alerts]);

  // Save alert history to localStorage
  useEffect(() => {
    localStorage.setItem('crypto_alert_history', JSON.stringify(alertHistory));
  }, [alertHistory]);

  // Check alerts against current prices
  useEffect(() => {
    alerts.forEach(alert => {
      if (!alert.isActive || alert.triggeredAt) return;

      const currentPrice = prices[alert.symbol];
      if (!currentPrice) return;

      let shouldTrigger = false;
      let triggerMessage = '';

      if (alert.type === 'price') {
        if (alert.condition === 'above' && currentPrice.price >= alert.value) {
          shouldTrigger = true;
          triggerMessage = `${alert.symbol.toUpperCase()} 가격이 $${alert.value}를 돌파했습니다! 현재가: $${currentPrice.price.toFixed(6)}`;
        } else if (alert.condition === 'below' && currentPrice.price <= alert.value) {
          shouldTrigger = true;
          triggerMessage = `${alert.symbol.toUpperCase()} 가격이 $${alert.value} 아래로 떨어졌습니다! 현재가: $${currentPrice.price.toFixed(6)}`;
        }
      } else if (alert.type === 'percentage') {
        const changePercent = currentPrice.change_percentage_24h;
        if (alert.condition === 'above' && changePercent >= alert.value) {
          shouldTrigger = true;
          triggerMessage = `${alert.symbol.toUpperCase()} 24시간 변동률이 ${alert.value}%를 넘었습니다! 현재: ${changePercent.toFixed(2)}%`;
        } else if (alert.condition === 'below' && changePercent <= alert.value) {
          shouldTrigger = true;
          triggerMessage = `${alert.symbol.toUpperCase()} 24시간 변동률이 ${alert.value}% 아래로 떨어졌습니다! 현재: ${changePercent.toFixed(2)}%`;
        }
      }

      if (shouldTrigger) {
        triggerAlert(alert.id, triggerMessage);
      }
    });
  }, [prices, alerts]);

  const addAlert = useCallback((alertData: Omit<PriceAlert, 'id' | 'createdAt'>) => {
    const newAlert: PriceAlert = {
      ...alertData,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
    };

    setAlerts(prev => [...prev, newAlert]);
    
    addNotification({
      type: 'success',
      title: '알림 설정 완료',
      message: `${newAlert.symbol.toUpperCase()} 가격 알림이 설정되었습니다.`,
    });

    return newAlert.id;
  }, [addNotification]);

  const removeAlert = useCallback((alertId: string) => {
    setAlerts(prev => prev.filter(alert => alert.id !== alertId));
    
    addNotification({
      type: 'info',
      title: '알림 삭제',
      message: '가격 알림이 삭제되었습니다.',
    });
  }, [addNotification]);

  const toggleAlert = useCallback((alertId: string) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === alertId 
        ? { ...alert, isActive: !alert.isActive, triggeredAt: undefined }
        : alert
    ));
  }, []);

  const triggerAlert = useCallback((alertId: string, message: string) => {
    const triggeredAt = new Date().toISOString();
    
    setAlerts(prev => prev.map(alert => 
      alert.id === alertId 
        ? { ...alert, triggeredAt, message }
        : alert
    ));

    // Add to history
    const triggeredAlert = alerts.find(alert => alert.id === alertId);
    if (triggeredAlert) {
      setAlertHistory(prev => [
        { ...triggeredAlert, triggeredAt, message },
        ...prev.slice(0, 99) // Keep last 100 alerts
      ]);
    }

    // Show notification
    addNotification({
      type: 'warning',
      title: '가격 알림',
      message,
      duration: 10000, // Show for 10 seconds
    });

    // Browser notification if permission granted
    if (Notification.permission === 'granted') {
      new Notification('CryptoHub 가격 알림', {
        body: message,
        icon: '/favicon.ico',
        tag: alertId,
      });
    }

    // Play sound (optional)
    try {
      const audio = new Audio('/sounds/notification.mp3');
      audio.volume = 0.3;
      audio.play().catch(() => {
        // Ignore audio play errors
      });
    } catch (error) {
      // Ignore audio errors
    }
  }, [alerts, addNotification]);

  const clearTriggeredAlerts = useCallback(() => {
    setAlerts(prev => prev.filter(alert => !alert.triggeredAt));
  }, []);

  const clearAlertHistory = useCallback(() => {
    setAlertHistory([]);
  }, []);

  const requestNotificationPermission = useCallback(async () => {
    if ('Notification' in window && Notification.permission === 'default') {
      const permission = await Notification.requestPermission();
      return permission === 'granted';
    }
    return Notification.permission === 'granted';
  }, []);

  const getAlertStats = useCallback((): AlertStats => {
    const total = alerts.length;
    const active = alerts.filter(alert => alert.isActive && !alert.triggeredAt).length;
    const triggered = alerts.filter(alert => alert.triggeredAt).length;
    
    return { total, active, triggered };
  }, [alerts]);

  const exportAlerts = useCallback(() => {
    const exportData = {
      alerts,
      alertHistory,
      exportedAt: new Date().toISOString(),
    };
    
    const blob = new Blob([JSON.stringify(exportData, null, 2)], {
      type: 'application/json',
    });
    
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `crypto-alerts-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [alerts, alertHistory]);

  const importAlerts = useCallback((file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const importData = JSON.parse(e.target?.result as string);
        
        if (importData.alerts && Array.isArray(importData.alerts)) {
          setAlerts(importData.alerts);
        }
        
        if (importData.alertHistory && Array.isArray(importData.alertHistory)) {
          setAlertHistory(importData.alertHistory);
        }
        
        addNotification({
          type: 'success',
          title: '알림 가져오기 완료',
          message: `${importData.alerts?.length || 0}개의 알림을 가져왔습니다.`,
        });
      } catch (error) {
        addNotification({
          type: 'error',
          title: '가져오기 실패',
          message: '파일 형식이 올바르지 않습니다.',
        });
      }
    };
    reader.readAsText(file);
  }, [addNotification]);

  return {
    alerts,
    alertHistory,
    addAlert,
    removeAlert,
    toggleAlert,
    clearTriggeredAlerts,
    clearAlertHistory,
    requestNotificationPermission,
    getAlertStats,
    exportAlerts,
    importAlerts,
  };
};
