import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Play, Square, ShoppingCart, Settings, Info, Shield, TriangleAlert as AlertTriangle } from 'lucide-react-native';
import { AppDetailsModal } from '@/components/AppDetailsModal';
import { monitoringData } from '@/data/mockData';

export default function MonitoringScreen() {
  const [isMonitoring, setIsMonitoring] = useState(false);
  const [selectedApp, setSelectedApp] = useState(null);
  const [showAppDetails, setShowAppDetails] = useState(false);
  const [recentActivities, setRecentActivities] = useState(monitoringData);

  const toggleMonitoring = () => {
    setIsMonitoring(!isMonitoring);
    if (!isMonitoring) {
      Alert.alert(
        'ניטור הופעל',
        'המערכת מתחילה לנטר אפליקציות חשודות ברקע',
        [{ text: 'אישור', style: 'default' }]
      );
    }
  };

  const handleAppAction = (action: string, app: any) => {
    switch (action) {
      case 'store':
        Alert.alert('פתיחת חנות', `פותח את ${app.name} בחנות Google Play`);
        break;
      case 'settings':
        Alert.alert('הגדרות אפליקציה', `פותח הגדרות עבור ${app.name}`);
        break;
      case 'details':
        setSelectedApp(app);
        setShowAppDetails(true);
        break;
    }
  };

  const getRiskColor = (riskLevel: string) => {
    switch (riskLevel) {
      case 'high': return '#ef4444';
      case 'medium': return '#f59e0b';
      case 'low': return '#10b981';
      default: return '#64748b';
    }
  };

  const getRiskIcon = (riskLevel: string) => {
    switch (riskLevel) {
      case 'high': return <AlertTriangle size={16} color="#ef4444" />;
      case 'medium': return <AlertTriangle size={16} color="#f59e0b" />;
      default: return <Shield size={16} color="#10b981" />;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <View style={styles.logo}>
            <Text style={styles.logoText}>C</Text>
          </View>
          <View>
            <Text style={styles.brandName}>ComPhone</Text>
            <Text style={styles.appName}>Pop-Up Guard</Text>
          </View>
        </View>
      </View>

      <ScrollView style={styles.content}>
        {/* Monitoring Controls */}
        <View style={styles.controlsCard}>
          <View style={styles.statusContainer}>
            <View style={[styles.statusIndicator, { backgroundColor: isMonitoring ? '#10b981' : '#ef4444' }]} />
            <Text style={styles.statusText}>
              {isMonitoring ? 'ניטור פעיל' : 'ניטור כבוי'}
            </Text>
          </View>
          
          <TouchableOpacity
            style={[styles.mainButton, { backgroundColor: isMonitoring ? '#ef4444' : '#2563eb' }]}
            onPress={toggleMonitoring}
          >
            {isMonitoring ? <Square size={24} color="white" /> : <Play size={24} color="white" />}
            <Text style={styles.mainButtonText}>
              {isMonitoring ? 'הפסק ניטור' : 'התחל ניטור'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Recent Activity */}
        {isMonitoring && (
          <View style={styles.activityCard}>
            <Text style={styles.cardTitle}>פעילות אחרונה</Text>
            {recentActivities.map((activity) => (
              <View key={activity.id} style={styles.activityItem}>
                <View style={styles.activityHeader}>
                  <View style={styles.appInfo}>
                    <View style={styles.appIcon}>
                      <Text style={styles.appIconText}>{activity.name.charAt(0)}</Text>
                    </View>
                    <View>
                      <Text style={styles.appName}>{activity.name}</Text>
                      <Text style={styles.packageName}>{activity.packageName}</Text>
                      <Text style={styles.timestamp}>{activity.timestamp}</Text>
                    </View>
                  </View>
                  <View style={styles.riskIndicator}>
                    {getRiskIcon(activity.riskLevel)}
                  </View>
                </View>
                
                <View style={styles.actionButtons}>
                  <TouchableOpacity
                    style={styles.actionButton}
                    onPress={() => handleAppAction('store', activity)}
                  >
                    <ShoppingCart size={20} color="#2563eb" />
                    <Text style={styles.actionButtonText}>חנות</Text>
                  </TouchableOpacity>
                  
                  <TouchableOpacity
                    style={styles.actionButton}
                    onPress={() => handleAppAction('settings', activity)}
                  >
                    <Settings size={20} color="#2563eb" />
                    <Text style={styles.actionButtonText}>הגדרות</Text>
                  </TouchableOpacity>
                  
                  <TouchableOpacity
                    style={styles.actionButton}
                    onPress={() => handleAppAction('details', activity)}
                  >
                    <Info size={20} color="#2563eb" />
                    <Text style={styles.actionButtonText}>פרטים</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        )}

        {!isMonitoring && (
          <View style={styles.inactiveCard}>
            <Shield size={48} color="#64748b" />
            <Text style={styles.inactiveTitle}>הניטור כבוי</Text>
            <Text style={styles.inactiveText}>
              הפעל ניטור כדי לזהות אפליקציות חשודות בזמן אמת
            </Text>
          </View>
        )}
      </ScrollView>

      <AppDetailsModal
        visible={showAppDetails}
        app={selectedApp}
        onClose={() => setShowAppDetails(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    backgroundColor: 'white',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logo: {
    width: 48,
    height: 48,
    backgroundColor: '#2563eb',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  logoText: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
  brandName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e293b',
    textAlign: 'right',
  },
  appName: {
    fontSize: 14,
    color: '#64748b',
    textAlign: 'right',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  controlsCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    marginTop: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  statusIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 8,
  },
  statusText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
    textAlign: 'right',
  },
  mainButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
  },
  mainButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'right',
  },
  activityCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    marginTop: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 16,
    textAlign: 'right',
  },
  activityItem: {
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
    paddingBottom: 16,
    marginBottom: 16,
  },
  activityHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  appInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  appIcon: {
    width: 48,
    height: 48,
    backgroundColor: '#e2e8f0',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  appIconText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#64748b',
  },
  packageName: {
    fontSize: 12,
    color: '#64748b',
    textAlign: 'right',
  },
  timestamp: {
    fontSize: 12,
    color: '#94a3b8',
    marginTop: 2,
    textAlign: 'right',
  },
  riskIndicator: {
    marginLeft: 8,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    gap: 8,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#f8fafc',
    borderRadius: 8,
    gap: 4,
  },
  actionButtonText: {
    fontSize: 12,
    color: '#2563eb',
    fontWeight: '600',
    textAlign: 'right',
  },
  inactiveCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 40,
    marginTop: 40,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  inactiveTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#64748b',
    marginTop: 16,
    marginBottom: 8,
    textAlign: 'center',
  },
  inactiveText: {
    fontSize: 14,
    color: '#94a3b8',
    textAlign: 'center',
    lineHeight: 20,
  },
});