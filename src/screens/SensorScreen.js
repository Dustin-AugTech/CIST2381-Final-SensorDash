import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Accelerometer } from 'expo-sensors';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function SensorScreen({ navigation }) {
  const [data, setData] = useState({ x: 0, y: 0, z: 0 });

  useEffect(() => {
    Accelerometer.setUpdateInterval(100);
    const subscription = Accelerometer.addListener(accelerometerData => {
      setData(accelerometerData);
    });
    return () => subscription && subscription.remove();
  }, []);

  const saveReading = async () => {
    try {
      const saved = await AsyncStorage.getItem('sensorReadings');
      const currentReadings = saved ? JSON.parse(saved) : [];
      const newReading = {
        x: data.x,
        y: data.y,
        z: data.z,
        timestamp: Date.now()
      };
      currentReadings.unshift(newReading); // newest on top
      await AsyncStorage.setItem('sensorReadings', JSON.stringify(currentReadings));
      alert('Reading saved!');
    } catch (e) {
      alert('Failed to save reading');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Live Accelerometer</Text>
      
      <View style={styles.readout}>
        <Text style={styles.label}>X Axis</Text>
        <Text style={styles.value}>{data.x.toFixed(3)}</Text>
      </View>
      
      <View style={styles.readout}>
        <Text style={styles.label}>Y Axis</Text>
        <Text style={styles.value}>{data.y.toFixed(3)}</Text>
      </View>
      
      <View style={styles.readout}>
        <Text style={styles.label}>Z Axis</Text>
        <Text style={styles.value}>{data.z.toFixed(3)}</Text>
      </View>

      <TouchableOpacity style={[styles.button, styles.saveButton]} onPress={saveReading}>
        <Text style={styles.buttonText}>💾 Save Current Reading</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={[styles.button, styles.historyButton]} 
        onPress={() => navigation.navigate('History')}
      >
        <Text style={styles.buttonText}>📜 View History</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.button} 
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.buttonText}>Back to Home</Text>
      </TouchableOpacity>

      <Text style={styles.tip}>Shake or tilt your device!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#830d6f',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 40,
    color: '#1e3a8a',
  },
  readout: {
    width: '100%',
    backgroundColor: 'white',
    padding: 20,
    marginVertical: 10,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#3b82f6',
    alignItems: 'center',
  },
  label: { fontSize: 18, color: '#64748b', marginBottom: 4 },
  value: { fontSize: 42, fontWeight: 'bold', color: '#10b981' },
  button: {
    backgroundColor: '#3b82f6',
    padding: 18,
    borderRadius: 12,
    marginTop: 15,
    width: '80%',
    alignItems: 'center',
  },
  saveButton: { backgroundColor: '#10b981' },
  historyButton: { backgroundColor: '#8b5cf6' },
  buttonText: { color: 'white', fontSize: 20, fontWeight: 'bold' },
  tip: { marginTop: 30, fontSize: 16, color: '#64748b', textAlign: 'center' },
});