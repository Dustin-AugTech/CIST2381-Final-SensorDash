import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function HistoryScreen({ navigation }) {
  const [readings, setReadings] = useState([]);

  // Load saved readings when screen opens
  useEffect(() => {
    const loadReadings = async () => {
      try {
        const saved = await AsyncStorage.getItem('sensorReadings');
        if (saved) setReadings(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to load readings');
      }
    };
    loadReadings();
  }, []);

  const clearReadings = async () => {
    try {
      await AsyncStorage.removeItem('sensorReadings');
      setReadings([]);
      Alert.alert('Cleared', 'All saved readings have been deleted.');
    } catch (e) {
      Alert.alert('Error', 'Failed to clear readings');
    }
  };

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Saved Readings</Text>
      
      {readings.length === 0 ? (
        <Text style={styles.empty}>No readings saved yet.</Text>
      ) : (
        <FlatList
          data={readings}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => (
            <View style={styles.readingCard}>
              <Text style={styles.time}>{formatDate(item.timestamp)}</Text>
              <Text style={styles.values}>
                X: {item.x.toFixed(3)} | Y: {item.y.toFixed(3)} | Z: {item.z.toFixed(3)}
              </Text>
            </View>
          )}
        />
      )}

      <TouchableOpacity style={styles.clearButton} onPress={clearReadings}>
        <Text style={styles.clearText}>Clear All Readings</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.button} 
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.buttonText}>Back</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f0a505' },
  title: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', marginBottom: 20, color: '#1e3a8a' },
  empty: { fontSize: 18, textAlign: 'center', marginTop: 50, color: '#64748b' },
  readingCard: {
    backgroundColor: 'white',
    padding: 15,
    marginVertical: 8,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#3b82f6',
  },
  time: { fontSize: 16, color: '#64748b', marginBottom: 4 },
  values: { fontSize: 18, fontWeight: 'bold', color: '#10b981' },
  clearButton: {
    backgroundColor: '#ef4444',
    padding: 15,
    borderRadius: 12,
    marginTop: 20,
    alignItems: 'center',
  },
  clearText: { color: 'white', fontSize: 18, fontWeight: 'bold' },
  button: {
    backgroundColor: '#3b82f6',
    padding: 18,
    borderRadius: 12,
    marginTop: 20,
    alignItems: 'center',
  },
  buttonText: { color: 'white', fontSize: 20, fontWeight: 'bold' },
});