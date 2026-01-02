import { useEffect, useState } from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import { loadData } from '../utils/storage';

const AttendanceHistoryScreen = ({ route, navigation }) => {
  const { courseId } = route.params;
  const [attendanceDates, setAttendanceDates] = useState([]);

  useEffect(() => {
    const load = async () => {
      const courses = await loadData('courses', []);
      const course = courses.find(c => c.id === courseId);
      setAttendanceDates(course.attendanceDates);
    };
    load();
  }, [courseId]);

  const renderDate = ({ item, index }) => (
    <TouchableOpacity onPress={() => navigation.navigate('ViewAttendance', { courseId, date: item.date })}>
      <Text style={{ padding: 10, fontSize: 16 }}>{item.date} - দেখুন/এডিট করুন</Text>
    </TouchableOpacity>
  );

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <FlatList data={attendanceDates} renderItem={renderDate} keyExtractor={(item, index) => `${item.date}-${index}`} />
    </View>
  );
};

export default AttendanceHistoryScreen;