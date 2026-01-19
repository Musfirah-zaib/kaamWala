import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import {
    FlatList,
    Image,
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

const settingsOptions = [
  {
    id: '1',
    title: 'Edit Profile',
    icon: 'person-outline',
    screen: 'edit-profile',
  },
  {
    id: '2',
    title: 'Posted Jobs',
    icon: 'briefcase-outline',
    screen: 'posted-jobs',
  },
  {
    id: '3',
    title: 'Privacy Settings',
    icon: 'lock-closed-outline',
    screen: 'privacy',
  },
  {
    id: '4',
    title: 'Notifications',
    icon: 'notifications-outline',
    screen: 'notifications',
  },
];

export default function SettingsScreen() {
  const router = useRouter();

  const handleOptionPress = (screen) => {
    router.push(`/(client)/${screen}`);
  };

  const renderOption = ({ item }) => (
    <TouchableOpacity
      style={styles.optionCard}
      onPress={() => handleOptionPress(item.screen)}
    >
      <View style={styles.optionContent}>
        <Ionicons name={item.icon} size={24} color="#fff" />
        <Text style={styles.optionTitle}>{item.title}</Text>
      </View>
      <Ionicons name="chevron-forward" size={24} color="#666" />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Settings</Text>
      </View>

      {/* Profile Section */}
      <View style={styles.profileSection}>
        <Image
          source={{ uri: 'https://randomuser.me/api/portraits/men/1.jpg' }}
          style={styles.profileImage}
        />
        <Text style={styles.username}>John Doe</Text>
      </View>

      {/* Settings Options */}
      <FlatList
        data={settingsOptions}
        renderItem={renderOption}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  profileSection: {
    alignItems: 'center',
    paddingVertical: 30,
    paddingHorizontal: 20,
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 10,
  },
  username: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  listContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  optionCard: {
    backgroundColor: '#1a1a1a',
    borderRadius: 15,
    padding: 15,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  optionContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  optionTitle: {
    fontSize: 16,
    color: '#fff',
    marginLeft: 15,
  },
});