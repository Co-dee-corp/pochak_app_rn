import React from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CustomWebView from '@/components/WebView';

export default function TabTwoScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <CustomWebView 
        url="https://hogak.live/main"
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
