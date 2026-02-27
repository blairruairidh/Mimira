import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import Scanner from './Scanner';
import Bookstores from './Bookstores';

export default function App() {
  return (
    <View style={styles.container}>
      {/* <Scanner /> */}
      <Bookstores />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
