import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { loadData } from '../utils/storage';

// Import screens
import AttendanceHistoryScreen from '../screens/AttendanceHistoryScreen';
import CourseDetailsScreen from '../screens/CourseDetailsScreen';
import CreateCourseScreen from '../screens/CreateCourseScreen';
import GenerateReportScreen from '../screens/GenerateReportScreen';
import HomeScreen from '../screens/HomeScreen';
import SetupScreen from '../screens/SetupScreen';
import StudentNameEntryScreen from '../screens/StudentNameEntryScreen';
import TakeAttendanceScreen from '../screens/TakeAttendanceScreen';
import ViewAttendanceScreen from '../screens/ViewAttendanceScreen';

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  const [isSetupComplete, setIsSetupComplete] = useState(null);

  useEffect(() => {
    const checkSetup = async () => {
      const setupData = await loadData('setupData');
      setIsSetupComplete(!!setupData);
    };
    checkSetup();

    // Set up an interval to check setup status periodically
    const interval = setInterval(checkSetup, 1000);
    return () => clearInterval(interval);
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
            options={{ headerTitle: 'Setup', headerBackVisible: false }}
          />
        ) : (
          <>
            <Stack.Screen
              name="Home"
              component={HomeScreen}
              options={{ headerTitle: 'Home', headerBackVisible: false }}
            />
            <Stack.Screen
              name="CreateCourse"
              component={CreateCourseScreen}
              options={{ headerTitle: 'Create Course' }}
            />
            <Stack.Screen
              name="StudentNameEntry"
              component={StudentNameEntryScreen}
              options={{ headerTitle: 'Add Students' }}
            />
            <Stack.Screen
              name="CourseDetails"
              component={CourseDetailsScreen}
              options={{ headerTitle: 'Course Details' }}
            />
            <Stack.Screen
              name="TakeAttendance"
              component={TakeAttendanceScreen}
              options={{ headerTitle: 'Take Attendance' }}
            />
            <Stack.Screen
              name="AttendanceHistory"
              component={AttendanceHistoryScreen}
              options={{ headerTitle: 'Attendance History' }}
            />
            <Stack.Screen
              name="ViewAttendance"
              component={ViewAttendanceScreen}
              options={{ headerTitle: 'Attendance Record' }}
            />
            <Stack.Screen
              name="GenerateReport"
              component={GenerateReportScreen}
              options={{ headerTitle: 'Generate Report' }}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
