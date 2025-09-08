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
import { Search, Shield, AlertTriangle, Settings, Trash2, FileText } from 'lucide-react-native';
import { scanResults } from '@/data/mockData';

export default function ScanScreen() {
  const [isScanning, setIsScanning] = useState(false);
  const [scanComplete, setScanComplete] = useState(true);
  const [results, setResults] = useState(scanResults);

  const startScan = () => {
    setIsScanning(true);
    setScanComplete(false);
    
    setTimeout(() => {
      setIsScanning(false);
      setScanComplete(true);
      Alert.alert(
        'סריקה הושלמה',
        'נמצאו 3 אפליקציות חשודות שדורשות בדיקה',
        [{ text: 'אישור', style: 'default' }]
      );
    }, 3000);
  };

  const getRiskColor = (riskLevel: string) => {
    switch (riskLevel) {
      case 'high': return '#ef4444';
      case 'medium': return '#f59e0b';
      case 'low': return '#10b981';
      default: return '#64748b';
    }
  };

  const getRiskText = (riskLevel: string) => {
    switch (riskLevel) {
      case 'high': return 'סיכון גבוה';
      case 'medium': return 'חשד חלקי';
      case 'low': return 'בטוח';
      default: return 'לא נבדק';
    }
  };

  const getRiskIcon = (riskLevel: string) => {
    switch (riskLevel) {
      case 'high': return <AlertTriangle size={20} color="white" />;
      case 'medium': return <AlertTriangle size={20} color="white" />;
      case 'low': return <Shield size={20} color="white" />;
      default: return <Shield size={20} color="white" />;
    }
  };

  const handleAppAction = (action: string, app: any) => {
    switch (action) {
      case 'remove':
        Alert.alert(
          'הסרת אפליקציה',
          `האם אתה בטוח שברצונך להסיר את ${app.name}?`,
          [
            { text: 'ביטול', style: 'cancel' },
            { text: 'הסר', style: 'destructive', onPress: () => {
              Alert.alert('הוסרה', `${app.name} הוסרה בהצלחה`);
            }}
          ]
        );
        break;
      case 'settings':
        Alert.alert('הגדרות', `פותח הגדרות עבור ${app.name}`);
        break;
    }
  };

  const generateReport = () => {
    Alert.alert(
      'יצירת דוח',
      'האם ברצונך ליצור דוח PDF ולשתף בווטסאפ?',
      [
        { text: 'ביטול', style: 'cancel' },
        { text: 'PDF בלבד', onPress: () => Alert.alert('דוח נוצר', 'הדוח נשמר במכשיר') },
        { text: 'שתף בווטסאפ', onPress: () => Alert.alert('שיתוף', 'הדוח נשלח לווטסאפ') }
      ]
    );
  };

  const highRiskApps = results.filter(app => app.riskLevel === 'high');
  const mediumRiskApps = results.filter(app => app.riskLevel === 'medium');
  const lowRiskApps = results.filter(app => app.riskLevel === 'low');

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content}>
        {/* Scan Controls */}
        <View style={styles.scanCard}>
          <Text style={styles.cardTitle}>סריקת מכשיר</Text>
          <Text style={styles.cardSubtitle}>
            בדיקת כל האפליקציות במכשיר לזיהוי אפליקציות חשודות
          </Text>
          
          <TouchableOpacity
            style={[styles.scanButton, { opacity: isScanning ? 0.7 : 1 }]}
            onPress={startScan}
            disabled={isScanning}
          >
            <Search size={24} color="white" />
            <Text style={styles.scanButtonText}>
              {isScanning ? 'סורק...' : 'התחל סריקה'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Scan Progress */}
        {isScanning && (
          <View style={styles.progressCard}>
            <View style={styles.progressHeader}>
              <Text style={styles.progressText}>סורק אפליקציות...</Text>
              <Text style={styles.progressCount}>47/156</Text>
            </View>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: '30%' }]} />
            </View>
          </View>
        )}

        {/* Results Summary */}
        {scanComplete && !isScanning && (
          <View style={styles.summaryCard}>
            <Text style={styles.cardTitle}>תוצאות סריקה</Text>
            <View style={styles.summaryStats}>
              <View style={styles.statItem}>
                <View style={[styles.statIcon, { backgroundColor: '#ef4444' }]}>
                  <Text style={styles.statNumber}>{highRiskApps.length}</Text>
                </View>
                <Text style={styles.statLabel}>סיכון גבוה</Text>
              </View>
              <View style={styles.statItem}>
                <View style={[styles.statIcon, { backgroundColor: '#f59e0b' }]}>
                  <Text style={styles.statNumber}>{mediumRiskApps.length}</Text>
                </View>
                <Text style={styles.statLabel}>חשד חלקי</Text>
              </View>
              <View style={styles.statItem}>
                <View style={[styles.statIcon, { backgroundColor: '#10b981' }]}>
                  <Text style={styles.statNumber}>{lowRiskApps.length}</Text>
                </View>
                <Text style={styles.statLabel}>בטוח</Text>
              </View>
            </View>
            
            <TouchableOpacity style={styles.reportButton} onPress={generateReport}>
              <FileText size={20} color="#2563eb" />
              <Text style={styles.reportButtonText}>צור דוח</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* High Risk Apps */}
        {highRiskApps.length > 0 && (
          <View style={styles.resultsCard}>
            <Text style={[styles.cardTitle, { color: '#ef4444' }]}>אפליקציות בסיכון גבוה</Text>
            {highRiskApps.map((app) => (
              <View key={app.id} style={styles.resultItem}>
                <View style={styles.resultHeader}>
                  <View style={styles.appInfo}>
                    <View style={styles.appIcon}>
                      <Text style={styles.appIconText}>{app.name.charAt(0)}</Text>
                    </View>
                    <View style={styles.appDetails}>
                      <Text style={styles.appName}>{app.name}</Text>
                      <Text style={styles.packageName}>{app.packageName}</Text>
                      <Text style={styles.riskReason}>{app.reason}</Text>
                    </View>
                  </View>
                  <View style={[styles.riskBadge, { backgroundColor: getRiskColor(app.riskLevel) }]}>
                    {getRiskIcon(app.riskLevel)}
                  </View>
                </View>
                
                <View style={styles.appActions}>
                  <TouchableOpacity
                    style={styles.removeButton}
                    onPress={() => handleAppAction('remove', app)}
                  >
                    <Trash2 size={16} color="white" />
                    <Text style={styles.removeButtonText}>הסר</Text>
                  </TouchableOpacity>
                  
                  <TouchableOpacity
                    style={styles.settingsButton}
                    onPress={() => handleAppAction('settings', app)}
                  >
                    <Settings size={16} color="#2563eb" />
                    <Text style={styles.settingsButtonText}>הגדרות</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        )}

        {/* Medium Risk Apps */}
        {mediumRiskApps.length > 0 && (
          <View style={styles.resultsCard}>
            <Text style={[styles.cardTitle, { color: '#f59e0b' }]}>חשד חלקי</Text>
            {mediumRiskApps.map((app) => (
              <View key={app.id} style={styles.resultItem}>
                <View style={styles.resultHeader}>
                  <View style={styles.appInfo}>
                    <View style={styles.appIcon}>
                      <Text style={styles.appIconText}>{app.name.charAt(0)}</Text>
                    </View>
                    <View style={styles.appDetails}>
                      <Text style={styles.appName}>{app.name}</Text>
                      <Text style={styles.packageName}>{app.packageName}</Text>
                      <Text style={styles.riskReason}>{app.reason}</Text>
                    </View>
                  </View>
                  <View style={[styles.riskBadge, { backgroundColor: getRiskColor(app.riskLevel) }]}>
                    {getRiskIcon(app.riskLevel)}
                  </View>
                </View>
                
                <View style={styles.appActions}>
                  <TouchableOpacity
                    style={styles.settingsButton}
                    onPress={() => handleAppAction('settings', app)}
                  >
                    <Settings size={16} color="#2563eb" />
                    <Text style={styles.settingsButtonText}>בדוק</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  scanCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 24,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 8,
    textAlign: 'center',
  },
  cardSubtitle: {
    fontSize: 14,
    color: '#64748b',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 20,
  },
  scanButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2563eb',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    gap: 8,
  },
  scanButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  progressCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  progressText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
  },
  progressCount: {
    fontSize: 14,
    color: '#64748b',
  },
  progressBar: {
    height: 8,
    backgroundColor: '#e2e8f0',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#2563eb',
  },
  summaryCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  summaryStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  statItem: {
    alignItems: 'center',
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  statNumber: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  statLabel: {
    fontSize: 12,
    color: '#64748b',
    textAlign: 'center',
  },
  reportButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f8fafc',
    paddingVertical: 12,
    borderRadius: 8,
    gap: 8,
  },
  reportButtonText: {
    color: '#2563eb',
    fontSize: 16,
    fontWeight: '600',
  },
  resultsCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  resultItem: {
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
    paddingBottom: 16,
    marginBottom: 16,
  },
  resultHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  appInfo: {
    flexDirection: 'row',
    alignItems: 'flex-start',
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
  appDetails: {
    flex: 1,
  },
  appName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 2,
    textAlign: 'right',
  },
  packageName: {
    fontSize: 12,
    color: '#64748b',
    marginBottom: 4,
    textAlign: 'right',
  },
  riskReason: {
    fontSize: 12,
    color: '#ef4444',
    textAlign: 'right',
  },
  riskBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginLeft: 8,
  },
  appActions: {
    flexDirection: 'row',
    gap: 8,
  },
  removeButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ef4444',
    paddingVertical: 8,
    borderRadius: 8,
    gap: 4,
  },
  removeButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  settingsButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f8fafc',
    paddingVertical: 8,
    borderRadius: 8,
    gap: 4,
  },
  settingsButtonText: {
    color: '#2563eb',
    fontSize: 14,
    fontWeight: '600',
  },
});