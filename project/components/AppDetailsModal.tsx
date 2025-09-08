import React from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { X, Shield, AlertTriangle, Eye, Lock, Wifi, Phone, MessageSquare, Camera } from 'lucide-react-native';

interface AppDetailsModalProps {
  visible: boolean;
  app: any;
  onClose: () => void;
}

export const AppDetailsModal: React.FC<AppDetailsModalProps> = ({ visible, app, onClose }) => {
  if (!app) return null;

  const getPermissionIcon = (permission: string) => {
    switch (permission.toLowerCase()) {
      case 'camera':
      case 'מצלמה':
        return <Camera size={16} color="#64748b" />;
      case 'location':
      case 'מיקום':
        return <Wifi size={16} color="#64748b" />;
      case 'phone':
      case 'טלפון':
        return <Phone size={16} color="#64748b" />;
      case 'sms':
      case 'הודעות':
        return <MessageSquare size={16} color="#64748b" />;
      case 'overlay':
      case 'הופעה מעל':
        return <Eye size={16} color="#64748b" />;
      case 'lock screen':
      case 'נעילת מסך':
        return <Lock size={16} color="#64748b" />;
      default:
        return <Shield size={16} color="#64748b" />;
    }
  };

  const getPermissionRisk = (permission: string) => {
    const dangerousPerms = ['מיקום', 'מצלמה', 'מיקרופון', 'הודעות', 'טלפון', 'הופעה מעל'];
    return dangerousPerms.some(p => permission.includes(p)) ? 'high' : 'low';
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'high': return '#ef4444';
      case 'medium': return '#f59e0b';
      default: return '#10b981';
    }
  };

  const handleAction = (action: string) => {
    switch (action) {
      case 'remove':
        Alert.alert(
          'הסרת אפליקציה',
          `האם אתה בטוח שברצונך להסיר את ${app.name}?`,
          [
            { text: 'ביטול', style: 'cancel' },
            { text: 'הסר', style: 'destructive', onPress: () => {
              onClose();
              Alert.alert('הוסרה', `${app.name} הוסרה בהצלחה`);
            }}
          ]
        );
        break;
      case 'whitelist':
        Alert.alert('נוסף לרשימה הלבנה', `${app.name} לא יזוהה עוד כחשוד`);
        onClose();
        break;
      case 'settings':
        Alert.alert('פתיחת הגדרות', `פותח הגדרות עבור ${app.name}`);
        break;
    }
  };

  const mockAppDetails = {
    ...app,
    size: '24.5 MB',
    installDate: '15/12/2024',
    lastUpdate: '10/12/2024',
    version: '2.3.1',
    signature: 'SHA256: a1b2c3d4...',
    installSource: 'Google Play Store',
    permissions: [
      'גישה לאינטרנט',
      'קריאת זכרון',
      'כתיבת זכרון', 
      'הופעה מעל אפליקציות',
      'גישה לרשימת אנשי קשר',
      'קריאת הודעות SMS'
    ],
    networkActivity: 'בינוני - 45MB השבוע',
    autoStart: true,
    runInBackground: true,
    hasOverlayPermission: true,
    canLockScreen: false,
  };

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet">
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <X size={24} color="#64748b" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>פרטי אפליקציה</Text>
          <View style={styles.placeholder} />
        </View>

        <ScrollView style={styles.content}>
          {/* App Info */}
          <View style={styles.appInfoCard}>
            <View style={styles.appHeader}>
              <View style={styles.appIcon}>
                <Text style={styles.appIconText}>{app.name.charAt(0)}</Text>
              </View>
              <View style={styles.appInfo}>
                <Text style={styles.appName}>{app.name}</Text>
                <Text style={styles.packageName}>{app.packageName}</Text>
                <Text style={styles.version}>גרסה {mockAppDetails.version}</Text>
              </View>
              <View style={[styles.riskBadge, { backgroundColor: getRiskColor(app.riskLevel) }]}>
                {app.riskLevel === 'high' || app.riskLevel === 'medium' ? 
                  <AlertTriangle size={16} color="white" /> : 
                  <Shield size={16} color="white" />
                }
              </View>
            </View>
          </View>

          {/* Risk Assessment */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>הערכת סיכון</Text>
            <View style={styles.riskItem}>
              <Text style={styles.riskLabel}>רמת סיכון:</Text>
              <Text style={[styles.riskValue, { color: getRiskColor(app.riskLevel) }]}>
                {app.riskLevel === 'high' ? 'גבוהה' : app.riskLevel === 'medium' ? 'בינונית' : 'נמוכה'}
              </Text>
            </View>
            <Text style={styles.riskReason}>{app.reason || 'לא זוהו סיכונים מיוחדים'}</Text>
          </View>

          {/* Installation Details */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>פרטי התקנה</Text>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>גודל:</Text>
              <Text style={styles.detailValue}>{mockAppDetails.size}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>תאריך התקנה:</Text>
              <Text style={styles.detailValue}>{mockAppDetails.installDate}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>עדכון אחרון:</Text>
              <Text style={styles.detailValue}>{mockAppDetails.lastUpdate}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>מקור התקנה:</Text>
              <Text style={styles.detailValue}>{mockAppDetails.installSource}</Text>
            </View>
          </View>

          {/* System Behavior */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>התנהגות מערכת</Text>
            <View style={styles.behaviorItem}>
              <View style={styles.behaviorInfo}>
                <Eye size={16} color="#64748b" />
                <Text style={styles.behaviorLabel}>הופעה מעל אפליקציות</Text>
              </View>
              <Text style={[styles.behaviorStatus, { color: mockAppDetails.hasOverlayPermission ? '#ef4444' : '#10b981' }]}>
                {mockAppDetails.hasOverlayPermission ? 'כן' : 'לא'}
              </Text>
            </View>
            <View style={styles.behaviorItem}>
              <View style={styles.behaviorInfo}>
                <Lock size={16} color="#64748b" />
                <Text style={styles.behaviorLabel}>יכולת נעילת מסך</Text>
              </View>
              <Text style={[styles.behaviorStatus, { color: mockAppDetails.canLockScreen ? '#ef4444' : '#10b981' }]}>
                {mockAppDetails.canLockScreen ? 'כן' : 'לא'}
              </Text>
            </View>
            <View style={styles.behaviorItem}>
              <View style={styles.behaviorInfo}>
                <Shield size={16} color="#64748b" />
                <Text style={styles.behaviorLabel}>הפעלה אוטומטית</Text>
              </View>
              <Text style={[styles.behaviorStatus, { color: mockAppDetails.autoStart ? '#f59e0b' : '#10b981' }]}>
                {mockAppDetails.autoStart ? 'כן' : 'לא'}
              </Text>
            </View>
          </View>

          {/* Permissions */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>הרשאות ({mockAppDetails.permissions.length})</Text>
            {mockAppDetails.permissions.map((permission, index) => (
              <View key={index} style={styles.permissionItem}>
                <View style={styles.permissionInfo}>
                  {getPermissionIcon(permission)}
                  <Text style={styles.permissionText}>{permission}</Text>
                </View>
                <View style={[
                  styles.permissionRisk,
                  { backgroundColor: getRiskColor(getPermissionRisk(permission)) }
                ]}>
                  <Text style={styles.permissionRiskText}>
                    {getPermissionRisk(permission) === 'high' ? 'סיכון' : 'רגיל'}
                  </Text>
                </View>
              </View>
            ))}
          </View>

          {/* Network Activity */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>פעילות רשת</Text>
            <Text style={styles.networkText}>{mockAppDetails.networkActivity}</Text>
          </View>

          {/* Digital Signature */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>חתימה דיגיטלית</Text>
            <Text style={styles.signatureText}>{mockAppDetails.signature}</Text>
            <Text style={styles.signatureNote}>
              החתימה מתאימה לאפליקציה הרשמית
            </Text>
          </View>
        </ScrollView>

        {/* Action Buttons */}
        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.removeButton}
            onPress={() => handleAction('remove')}
          >
            <Text style={styles.removeButtonText}>הסר אפליקציה</Text>
          </TouchableOpacity>
          
          <View style={styles.secondaryActions}>
            <TouchableOpacity
              style={styles.whitelistButton}
              onPress={() => handleAction('whitelist')}
            >
              <Text style={styles.whitelistButtonText}>רשימה לבנה</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.settingsButton}
              onPress={() => handleAction('settings')}
            >
              <Text style={styles.settingsButtonText}>הגדרות</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  closeButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1e293b',
  },
  placeholder: {
    width: 40,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  appInfoCard: {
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
  appHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  appIcon: {
    width: 64,
    height: 64,
    backgroundColor: '#e2e8f0',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  appIconText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#64748b',
  },
  appInfo: {
    flex: 1,
  },
  appName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 4,
    textAlign: 'right',
  },
  packageName: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 2,
    textAlign: 'right',
  },
  version: {
    fontSize: 12,
    color: '#94a3b8',
    textAlign: 'right',
  },
  riskBadge: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 12,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    marginTop: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 16,
    textAlign: 'right',
  },
  riskItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  riskLabel: {
    fontSize: 16,
    color: '#64748b',
    textAlign: 'right',
  },
  riskValue: {
    fontSize: 16,
    fontWeight: '600',
  },
  riskReason: {
    fontSize: 14,
    color: '#64748b',
    textAlign: 'right',
    lineHeight: 20,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  detailLabel: {
    fontSize: 14,
    color: '#64748b',
    textAlign: 'right',
  },
  detailValue: {
    fontSize: 14,
    color: '#1e293b',
    fontWeight: '500',
  },
  behaviorItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  behaviorInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  behaviorLabel: {
    fontSize: 14,
    color: '#64748b',
    textAlign: 'right',
  },
  behaviorStatus: {
    fontSize: 14,
    fontWeight: '600',
  },
  permissionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  permissionInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  permissionText: {
    fontSize: 14,
    color: '#1e293b',
    textAlign: 'right',
    flex: 1,
  },
  permissionRisk: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
  },
  permissionRiskText: {
    fontSize: 10,
    color: 'white',
    fontWeight: '600',
  },
  networkText: {
    fontSize: 14,
    color: '#64748b',
    textAlign: 'right',
  },
  signatureText: {
    fontSize: 12,
    color: '#64748b',
    fontFamily: 'monospace',
    marginBottom: 8,
    textAlign: 'right',
  },
  signatureNote: {
    fontSize: 12,
    color: '#10b981',
    fontWeight: '500',
    textAlign: 'right',
  },
  actions: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 32,
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
  },
  removeButton: {
    backgroundColor: '#ef4444',
    paddingVertical: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  removeButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  secondaryActions: {
    flexDirection: 'row',
    gap: 8,
  },
  whitelistButton: {
    flex: 1,
    backgroundColor: '#f8fafc',
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  whitelistButtonText: {
    color: '#2563eb',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  settingsButton: {
    flex: 1,
    backgroundColor: '#f8fafc',
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  settingsButtonText: {
    color: '#2563eb',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
});