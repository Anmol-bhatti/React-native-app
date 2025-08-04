import React from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
import HomeScreen from './src/screens/Homescreens';

const App = () => {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <HomeScreen />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;