import { SafeAreaView, StyleSheet, Text } from 'react-native';

export default function PrivacyScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.text}>Privacy Settings Screen</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    color: '#fff',
    fontSize: 18,
  },
});