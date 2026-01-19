import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import {
    Dimensions,
    Image,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

const { width } = Dimensions.get('window');

export default function FreelancerProfileScreen() {
  const { freelancer } = useLocalSearchParams();
  const freelancerData = JSON.parse(freelancer);

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Ionicons
          key={i}
          name={i <= rating ? 'star' : 'star-outline'}
          size={20}
          color="#FFD700"
        />
      );
    }
    return stars;
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Image source={{ uri: freelancerData.image }} style={styles.profileImage} />
          <Text style={styles.name}>{freelancerData.name}</Text>
          <Text style={styles.service}>{freelancerData.service || 'Service Provider'}</Text>
          <View style={styles.ratingContainer}>
            {renderStars(freelancerData.rating)}
          </View>
          <View style={styles.cityContainer}>
            <Ionicons name="location-outline" size={16} color="#666" />
            <Text style={styles.city}>{freelancerData.city}</Text>
          </View>
        </View>

        <View style={styles.card}>
          <View style={styles.cardItem}>
            <Ionicons name="call-outline" size={20} color="#666" />
            <Text style={styles.cardText}>{freelancerData.phone}</Text>
          </View>
          <View style={styles.cardItem}>
            <Ionicons name="cash-outline" size={20} color="#666" />
            <Text style={styles.cardText}>${freelancerData.price} per hour</Text>
          </View>
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity style={[styles.button, styles.callButton]}>
            <Ionicons name="call" size={20} color="#fff" />
            <Text style={styles.buttonText}>Call</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.button, styles.bookButton]}>
            <Text style={styles.buttonText}>Book Service</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 20,
  },
  header: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 20,
  },
  name: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  service: {
    fontSize: 18,
    color: '#666',
    marginBottom: 10,
  },
  ratingContainer: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  cityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  city: {
    fontSize: 16,
    color: '#666',
    marginLeft: 5,
  },
  card: {
    backgroundColor: '#1a1a1a',
    marginHorizontal: 20,
    borderRadius: 15,
    padding: 20,
    marginBottom: 30,
  },
  cardItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  cardText: {
    fontSize: 16,
    color: '#fff',
    marginLeft: 10,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 20,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 25,
    flex: 1,
    marginHorizontal: 5,
  },
  callButton: {
    backgroundColor: '#4CAF50',
  },
  bookButton: {
    backgroundColor: '#2196F3',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 5,
  },
});