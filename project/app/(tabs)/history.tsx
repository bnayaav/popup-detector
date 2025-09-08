import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Calendar, Filter, Shield, AlertTriangle, Clock } from 'lucide-react-native';
import { historyData } from '@/data/mockData';

export default function HistoryScreen() {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [filteredData, setFilteredData] = useState(historyData);

  const filterData = (filter: string) => {
    setSelectedFilter(filter);
    if (filter === 'all') {
      setFilteredData(historyData);
    } else {
      setFilteredData(historyData.filter(item => item.riskLevel === filter));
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

  const getActionText = (action: string) => {
    switch (action) {
      case 'detected': return 'זוהה';
      case 'blocked': return 'נחסם';
      case 'removed': return 'הוסר';
      case 'whitelisted': return 'נוסף לרשימה הלבנה';
      default: return action;
    }
  };

  const groupByDate = (data: any[]) => {
    const grouped: { [key: string]: any[] } = {};
    
    data.forEach(item => {
      const date = item.date;
      if (!grouped[date]) {
        grouped[date] = [];
      }
      grouped[date].push(item);
    });
    
    return grouped;
  };

  const groupedData = groupByDate(filteredData);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>היסטוריית פעילות</Text>
        <View style={styles.filterContainer}>
          <TouchableOpacity
            style={[styles.filterButton, selectedFilter === 'all' && styles.activeFilter]}
            onPress={() => filterData('all')}
          >
            <Text style={[styles.filterText, selectedFilter === 'all' && styles.activeFilterText]}>
              הכל
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.filterButton, selectedFilter === 'high' && styles.activeFilter]}
            onPress={() => filterData('high')}
          >
            <Text style={[styles.filterText, selectedFilter === 'high' && styles.activeFilterText]}>
              גבוה
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.filterButton, selectedFilter === 'medium' && styles.activeFilter]}
            onPress={() => filterData('medium')}
          >
            <Text style={[styles.filterText, selectedFilter === 'medium' && styles.activeFilterText]}>
              בינוני
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.filterButton, selectedFilter === 'low' && styles.activeFilter]}
            onPress={() => filterData('low')}
          >
            <Text style={[styles.filterText, selectedFilter === 'low' && styles.activeFilterText]}>
              נמוך
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.content}>
        {Object.keys(groupedData).map(date => (
          <View key={date} style={styles.dateGroup}>
            <View style={styles.dateHeader}>
              <Calendar size={16} color="#64748b" />
              <Text style={styles.dateText}>{date}</Text>
            </View>
            
            {groupedData[date].map(item => (
              <View key={item.id} style={styles.historyItem}>
                <View style={styles.itemHeader}>
                  <View style={styles.appInfo}>
                    <View style={styles.appIcon}>
                      <Text style={styles.appIconText}>{item.appName.charAt(0)}</Text>
                    </View>
                    <View style={styles.appDetails}>
                      <Text style={styles.appName}>{item.appName}</Text>
                      <Text style={styles.packageName}>{item.packageName}</Text>
                      <View style={styles.actionContainer}>
                        <Text style={styles.actionText}>{getActionText(item.action)}</Text>
                        <Clock size={12} color="#94a3b8" />
                        <Text style={styles.timeText}>{item.time}</Text>
                      </View>
                    </View>
                  </View>
                  
                  <View style={styles.riskContainer}>
                    {getRiskIcon(item.riskLevel)}
                  </View>
                </View>
                
                {item.description && (
                  <Text style={styles.description}>{item.description}</Text>
                )}
              </View>
            ))}
          </View>
        ))}
      </ScrollView>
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
    paddingTop: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 16,
    textAlign: 'center',
  },
  filterContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#f1f5f9',
  },
  activeFilter: {
    backgroundColor: '#2563eb',
  },
  filterText: {
    fontSize: 14,
    color: '#64748b',
    fontWeight: '500',
  },
  activeFilterText: {
    color: 'white',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  dateGroup: {
    marginTop: 20,
  },
  dateHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    marginBottom: 8,
    gap: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  dateText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748b',
    textAlign: 'right',
  },
  historyItem: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  appInfo: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    flex: 1,
  },
  appIcon: {
    width: 40,
    height: 40,
    backgroundColor: '#e2e8f0',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  appIconText: {
    fontSize: 16,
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
  actionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    justifyContent: 'flex-end',
  },
  actionText: {
    fontSize: 12,
    color: '#2563eb',
    fontWeight: '500',
  },
  timeText: {
    fontSize: 12,
    color: '#94a3b8',
  },
  riskContainer: {
    marginLeft: 8,
  },
  description: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
    textAlign: 'right',
    lineHeight: 16,
  },
});