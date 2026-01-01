import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { loadData } from '../utils/storage';

// Import screens
import SetupScreen from '../screens/SetupScreen';
import HomeScreen from '../screens/HomeScreen';
import CreateCourseScreen from '../screens/CreateCourseScreen';
import StudentNameEntryScreen from '../screens/StudentNameEntryScreen';
import CourseDetailsScreen from '../screens/CourseDetailsScreen';
import TakeAttendanceScreen from '../screens/TakeAttendanceScreen';
import AttendanceHistoryScreen from '../screens/AttendanceHistoryScreen';
import GenerateReportScreen from '../screens/GenerateReportScreen';

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  const [isSetupComplete, setIsSetupComplete] = useState(null);

  useEffect(() => {
    const checkSetup = async () => {
      const setupData = await loadData('setupData');
      setIsSetupComplete(!!setupData);
    };
    checkSetup();
  }, []);

  if (isSetupComplete === null) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: true,
          headerStyle: {
            backgroundColor: '#007AFF',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        {!isSetupComplete ? (
          <Stack.Screen
            name="Setup"
            component={SetupScreen}
            options={{ headerTitle: 'সেটআপ', headerBackVisible: false }}
          />
        ) : (
          <>
            <Stack.Screen
              name="Home"
              component={HomeScreen}
              options={{ headerTitle: 'হোম', headerBackVisible: false }}
            />
            <Stack.Screen
              name="CreateCourse"
              component={CreateCourseScreen}
              options={{ headerTitle: 'নতুন কোর্স' }}
            />
            <Stack.Screen
              name="StudentNameEntry"
              component={StudentNameEntryScreen}
              options={{ headerTitle: 'শিক্ষার্থী যোগ করুন' }}
            />
            <Stack.Screen
              name="CourseDetails"
              component={CourseDetailsScreen}
              options={{ headerTitle: 'কোর্স বিস্তারিত' }}
            />
            <Stack.Screen
              name="TakeAttendance"
              component={TakeAttendanceScreen}
              options={{ headerTitle: 'অ্যাটেন্ডেন্স নিন' }}
            />
            <Stack.Screen
              name="AttendanceHistory"
              component={AttendanceHistoryScreen}
              options={{ headerTitle: 'অ্যাটেন্ডেন্স ইতিহাস' }}
            />
            <Stack.Screen
              name="GenerateReport"
              component={GenerateReportScreen}
              options={{ headerTitle: 'রিপোর্ট তৈরি করুন' }}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
