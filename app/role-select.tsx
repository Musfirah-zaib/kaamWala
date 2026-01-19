import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import {
    Dimensions,
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

const { width } = Dimensions.get('window');

export default function RoleSelectScreen() {
  const router = useRouter();

  const handleFreelancerPress = () => {
    router.push('/complete-profile');
  };

  const handleHirePress = () => {
    router.push({
      pathname: '/location-permission',
      params: { role: 'user' }
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <View style={styles.content}>
        <Text style={styles.heading}>Choose your role</Text>

        <TouchableOpacity style={styles.card} onPress={handleFreelancerPress}>
          <View style={styles.cardContent}>
            <Ionicons name="construct" size={60} color="#4CAF50" />
            <Text style={styles.cardTitle}>Freelancer</Text>
            <Text style={styles.cardSubtitle}>I want to offer services and earn</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card} onPress={handleHirePress}>
          <View style={styles.cardContent}>
            <Ionicons name="briefcase" size={60} color="#2196F3" />
            <Text style={styles.cardTitle}>Hire Services</Text>
            <Text style={styles.cardSubtitle}>I want to hire people</Text>
          </View>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 50,
  },
  card: {
    backgroundColor: '#1a1a1a',
    borderRadius: 20,
    padding: 30,
    marginBottom: 20,
    width: width * 0.9,
    alignItems: 'center',
  },
  cardContent: {
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 20,
    marginBottom: 10,
  },
  cardSubtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
});