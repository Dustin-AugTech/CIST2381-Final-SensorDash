import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function HomeScreen({ navigation }) {
  const [name, setName] = useState('');
  const [savedName, setSavedName] = useState('');

  useEffect(() => {
    const loadName = async () => {
      try {
        const value = await AsyncStorage.getItem('userName');
        if (value !== null) {
          setSavedName(value);
          setName(value);
        }
      } catch (e) {
        console.error('Failed to load name');
      }
    };
    loadName();
  }, []);

  const saveName = async () => {
    if (name.trim() === '') {
      Alert.alert('Error', 'Please enter a name');
      return;
    }
    try {
      await AsyncStorage.setItem('userName', name);
      setSavedName(name);
      Alert.alert('Success', 'Name saved!');
    } catch (e) {
      Alert.alert('Error', 'Failed to save name');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to SensorDash</Text>
      
      <Text style={styles.label}>Your Name</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="Enter your name"
        accessible={true}
        accessibilityLabel="Your name input field"
      />
      
      <TouchableOpacity style={styles.button} onPress={saveName}>
        <Text style={styles.buttonText}>Save Name</Text>
      </TouchableOpacity>

      {savedName ? (
        <Text style={styles.savedText}>
          Saved Name: <Text style={styles.bold}>{savedName}</Text>
        </Text>
      ) : null}

      <TouchableOpacity 
        style={[styles.button, styles.sensorButton]} 
        onPress={() => navigation.navigate('Sensor')}
      >
        <Text style={styles.buttonText}>View Live Accelerometer</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={[styles.button, styles.historyButton]} 
        onPress={() => navigation.navigate('History')}
      >
        <Text style={styles.buttonText}>📜 View Saved Readings</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#0ad8ce',
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 40,
    color: '#1e3a8a',
  },
  label: {
    fontSize: 18,
    marginBottom: 8,
    color: '#1e3a8a',
  },
  input: {
    borderWidth: 2,
    borderColor: '#3b82f6',
    borderRadius: 8,
    padding: 15,
    fontSize: 18,
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#3b82f6',
    padding: 18,
    borderRadius: 12,
    marginVertical: 12,
    alignItems: 'center',
  },
  sensorButton: { backgroundColor: '#10b981' },
  historyButton: { backgroundColor: '#8b5cf6' },
  buttonText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  savedText: {
    fontSize: 18,
    textAlign: 'center',
    marginTop: 20,
    color: '#1e3a8a',
  },
  bold: { fontWeight: 'bold' },
});