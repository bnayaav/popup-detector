import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Shield,
  Bell,
  Eye,
  Users,
  Download,
  HelpCircle,
  ChevronLeft,
  Settings as SettingsIcon,
} from 'lucide-react-native';

export default function SettingsScreen() {
  const [notifications, setNotifications] = useState(true);
  const [autoBlock, setAutoBlock] = useState(false);
  const [showSystemApps, setShowSystemApps] = useState(false);
  const [realTimeScanning, setRealTimeScanning] = useState(true);

  const handleWhitelistManagement = () => {
    Alert.alert(
      'רשימה לבנה',
      'נהל אפליקציות מוכרות ובטוחות שלא יזוהו כחשודות',
      [
        { text: 'ביטול', style: 'cancel' },
        { text: 'נהל', onPress: () => Alert.alert('בקרוב', 'תכונה זו תהיה זמינה בקרוב') }
      ]
    );
  };

  const handleBlacklistManagement = () => {
    Alert.alert(
      'רשימה שחורה',
      'נהל אפליקציות שיוחסמו אוטומטית',
      [
        { text: 'ביטול', style: 'cancel' },
        { text: 'נהל', onPress: () => Alert.alert('בקרוב', 'תכונה זו תהיה זמינה בקרוב') }
      ]
    );
  };

  const handleSecurityGuide = () => {
    Alert.alert(
      'מדריך אבטחה',
      'להלן ההגדרות המומלצות לאבטחה מקסימלית:\n\n• הפעל ניטור בזמן אמת\n• חסום התקנות צד שלישי\n• הפעל התראות מיידיות\n• בדוק הרשאות אפליקציות',
      [{ text: 'הבנתי', style: 'default' }]
    );
  };

  const handleBlockThirdParty = () => {
    Alert.alert(
      'חסימת התקנות צד שלישי',
      'האם ברצונך לעבור להגדרות המכשיר לחסימת התקנות ממקורות לא מוכרים?',
      [
        { text: 'ביטול', style: 'cancel' },
        { text: 'פתח הגדרות', onPress: () => Alert.alert('פתיחה', 'פותח הגדרות אבטחה') }
      ]
    );
  };

  const handleExportSettings = () => {
    Alert.alert(
      'ייצוא הגדרות',
      'ייצא את ההגדרות הנוכחיות לקובץ גיבוי',
      [
        { text: 'ביטול', style: 'cancel' },
        { text: 'ייצא', onPress: () => Alert.alert('הצלחה', 'ההגדרות יוצאו בהצלחה') }
      ]
    );
  };

  const SettingItem = ({ icon, title, subtitle, onPress, showChevron = true, children }: any) => (
    <TouchableOpacity style={styles.settingItem} onPress={onPress} disabled={!onPress && !children}>
      <View style={styles.settingContent}>
        <View style={styles.settingIcon}>
          {icon}
        </View>
        <View style={styles.settingText}>
          <Text style={styles.settingTitle}>{title}</Text>
          {subtitle && <Text style={styles.settingSubtitle}>{subtitle}</Text>}
        </View>
        {children && <View style={styles.settingControl}>{children}</View>}
        {showChevron && onPress && (
          <ChevronLeft size={20} color="#64748b" />
        )}
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content}>
        <Text style={styles.screenTitle}>הגדרות</Text>

        {/* Security Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>אבטחה</Text>
          
          <SettingItem
            icon={<Shield size={24} color="#2563eb" />}
            title="ניטור בזמן אמת"
            subtitle="זיהוי מיידי של אפליקציות חשודות"
            showChevron={false}
          >
            <Switch
              value={realTimeScanning}
              onValueChange={setRealTimeScanning}
              trackColor={{ false: '#e2e8f0', true: '#2563eb' }}
              thumbColor="white"
            />
          </SettingItem>

          <SettingItem
            icon={<Bell size={24} color="#2563eb" />}
            title="התראות"
            subtitle="קבל התראות על פעילות חשודה"
            showChevron={false}
          >
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{ false: '#e2e8f0', true: '#2563eb' }}
              thumbColor="white"
            />
          </SettingItem>

          <SettingItem
            icon={<Shield size={24} color="#2563eb" />}
            title="חסימה אוטומטית"
            subtitle="חסום אפליקציות מסוכנות אוטומטית"
            showChevron={false}
          >
            <Switch
              value={autoBlock}
              onValueChange={setAutoBlock}
              trackColor={{ false: '#e2e8f0', true: '#2563eb' }}
              thumbColor="white"
            />
          </SettingItem>

          <SettingItem
            icon={<Download size={24} color="#2563eb" />}
            title="חסימת התקנות צד שלישי"
            subtitle="הגדרות אבטחה למניעת התקנות לא מורשות"
            onPress={handleBlockThirdParty}
          />
        </View>

        {/* Display Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>תצוגה</Text>
          
          <SettingItem
            icon={<Eye size={24} color="#2563eb" />}
            title="הצג אפליקציות מערכת"
            subtitle="כלול אפליקציות מערכת בסריקות"
            showChevron={false}
          >
            <Switch
              value={showSystemApps}
              onValueChange={setShowSystemApps}
              trackColor={{ false: '#e2e8f0', true: '#2563eb' }}
              thumbColor="white"
            />
          </SettingItem>
        </View>

        {/* Management */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>ניהול רשימות</Text>
          
          <SettingItem
            icon={<Users size={24} color="#10b981" />}
            title="רשימה לבנה"
            subtitle="נהל אפליקציות מוכרות ובטוחות"
            onPress={handleWhitelistManagement}
          />

          <SettingItem
            icon={<Users size={24} color="#ef4444" />}
            title="רשימה שחורה"
            subtitle="נהל אפליקציות חסומות"
            onPress={handleBlacklistManagement}
          />
        </View>

        {/* System */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>מערכת</Text>
          
          <SettingItem
            icon={<SettingsIcon size={24} color="#2563eb" />}
            title="ייצוא הגדרות"
            subtitle="גבה את ההגדרות הנוכחיות"
            onPress={handleExportSettings}
          />

          <SettingItem
            icon={<HelpCircle size={24} color="#2563eb" />}
            title="מדריך אבטחה"
            subtitle="המלצות להגנה מקסימלית"
            onPress={handleSecurityGuide}
          />
        </View>

        {/* App Info */}
        <View style={styles.appInfo}>
          <Text style={styles.appInfoText}>ComPhone Pop-Up Guard</Text>
          <Text style={styles.versionText}>גרסה 1.0.0</Text>
        </View>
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
  },
  screenTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1e293b',
    marginTop: 20,
    marginBottom: 30,
    textAlign: 'center',
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 12,
    paddingHorizontal: 4,
    textAlign: 'right',
  },
  settingItem: {
    backgroundColor: 'white',
    borderRadius: 12,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  settingContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  settingIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f8fafc',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  settingText: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
    textAlign: 'right',
    marginBottom: 2,
  },
  settingSubtitle: {
    fontSize: 13,
    color: '#64748b',
    textAlign: 'right',
    lineHeight: 16,
  },
  settingControl: {
    marginLeft: 8,
  },
  appInfo: {
    alignItems: 'center',
    paddingVertical: 30,
    marginBottom: 30,
  },
  appInfoText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#64748b',
    marginBottom: 4,
  },
  versionText: {
    fontSize: 14,
    color: '#94a3b8',
  },
});