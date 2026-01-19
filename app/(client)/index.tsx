import { Ionicons } from '@expo/vector-icons';
import axios from 'axios';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useState } from 'react';
import {
    Dimensions,
    FlatList,
    Image,
    Pressable,
    SafeAreaView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

const { width } = Dimensions.get('window');

export default function ClientHomeScreen() {
  const [freelancers, setFreelancers] = useState([]);
  const [filteredFreelancers, setFilteredFreelancers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();

  useEffect(() => {
    fetchFreelancers();
  }, []);

  useEffect(() => {
    filterFreelancers();
  }, [freelancers, searchQuery]);

  const fetchFreelancers = async () => {
    try {
      const response = await axios.get('https://mocki.io/v1/acdc67be-dca2-40d4-b1ec-52bd57174301');
      const dataWithDetails = response.data.map((item, index) => ({
        ...item,
        service: ['Plumber', 'Tutor', 'Electrician', 'Babysitter', 'Cleaner', 'Driver'][index % 6],
        yearsExperience: Math.floor(Math.random() * 10) + 1,
        description: `Experienced ${item.service || 'professional'} with ${Math.floor(Math.random() * 10) + 1} years in the field.`,
      }));
      setFreelancers(dataWithDetails);
    } catch (error) {
      console.error('Error fetching freelancers:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterFreelancers = () => {
    if (searchQuery) {
      const filtered = freelancers.filter(item =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.service.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredFreelancers(filtered);
    } else {
      setFilteredFreelancers(freelancers);
    }
  };

  const handleNotificationPress = () => {
    router.push('/(client)/notifications');
  };

  const renderFreelancerHorizontal = ({ item }) => (
    <TouchableOpacity
      style={styles.freelancerCard}
      onPress={() => router.push({
        pathname: '/freelancer-profile',
        params: { freelancer: JSON.stringify(item) }
      })}
    >
      <Image source={{ uri: item.image }} style={styles.freelancerImage} />
      <Text style={styles.freelancerName}>{item.name}</Text>
      <Text style={styles.freelancerService}>{item.service}</Text>
      <Text style={styles.freelancerExperience}>{item.yearsExperience} years exp</Text>
    </TouchableOpacity>
  );

  const renderRecommendation = ({ item }) => (
    <TouchableOpacity
      style={styles.recommendationCard}
      onPress={() => router.push({
        pathname: '/freelancer-profile',
        params: { freelancer: JSON.stringify(item) }
      })}
    >
      <Image source={{ uri: item.image }} style={styles.recommendationImage} />
      <View style={styles.recommendationContent}>
        <Text style={styles.recommendationName}>{item.name}</Text>
        <Text style={styles.recommendationDescription}>{item.description}</Text>
      </View>
      <Pressable style={styles.favoriteIcon}>
        <Ionicons name="heart-outline" size={24} color="#666" />
      </Pressable>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Discover</Text>
        <Pressable onPress={handleNotificationPress} style={styles.notificationButton}>
          <Ionicons name="notifications-outline" size={24} color="#fff" />
        </Pressable>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#666" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search services or freelancers..."
          placeholderTextColor="#666"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* Freelancers Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Freelancers</Text>
        <FlatList
          data={filteredFreelancers.slice(0, 10)} // Limit for horizontal
          renderItem={renderFreelancerHorizontal}
          keyExtractor={(item) => item.id.toString()}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.freelancersList}
        />
      </View>

      {/* Recommendations Section */}
      <View style={styles.section}>
        <View style={styles.recommendationsHeader}>
          <Text style={styles.sectionTitle}>Recommendation</Text>
          <TouchableOpacity>
            <Text style={styles.seeAllText}>See All</Text>
          </TouchableOpacity>
        </View>
        <FlatList
          data={filteredFreelancers}
          renderItem={renderRecommendation}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.recommendationsList}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: '#fff',
    fontSize: 18,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 10,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  notificationButton: {
    padding: 8,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    borderRadius: 25,
    marginHorizontal: 20,
    marginBottom: 20,
    paddingHorizontal: 15,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    color: '#fff',
    fontSize: 16,
    paddingVertical: 12,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginHorizontal: 20,
    marginBottom: 10,
  },
  freelancersList: {
    paddingHorizontal: 20,
  },
  freelancerCard: {
    backgroundColor: '#1a1a1a',
    borderRadius: 15,
    padding: 15,
    marginRight: 15,
    alignItems: 'center',
    width: 120,
  },
  freelancerImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginBottom: 10,
    resizeMode: 'cover',
  },
  freelancerName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 2,
  },
  freelancerService: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
    marginBottom: 2,
  },
  freelancerExperience: {
    fontSize: 10,
    color: '#666',
    textAlign: 'center',
  },
  recommendationsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 10,
  },
  seeAllText: {
    fontSize: 14,
    color: '#4CAF50',
  },
  recommendationsList: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  recommendationCard: {
    backgroundColor: '#1a1a1a',
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    flexDirection: 'row',
    alignItems: 'center',
  },
  recommendationImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 15,
    resizeMode: 'cover',
  },
  recommendationContent: {
    flex: 1,
  },
  recommendationName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 2,
  },
  recommendationDescription: {
    fontSize: 14,
    color: '#666',
  },
  favoriteIcon: {
    padding: 5,
  },
});