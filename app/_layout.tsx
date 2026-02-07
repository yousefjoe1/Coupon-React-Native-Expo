import 'react-native-reanimated';

import CustomHeader from '@/components/common/CustomHeader';
import { Stack } from "expo-router";
import React from "react";
import { SafeAreaView } from 'react-native-safe-area-context';
import '../localization';
const StackLayout = () => {
  return <Stack screenOptions={{ headerShown: false }}>
    <Stack.Screen name="index" />
    <Stack.Screen name="(main)/Home" />
    {/* <Stack.Screen name="(main)/Profile" options={{ presentation: 'modal' }} /> */}

  </Stack>
};

const RootLayout = () => {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <CustomHeader />
      <StackLayout />
    </SafeAreaView>
  );
};

export default RootLayout;
