import { useEffect, useState } from 'react';
import { Button, FlatList, Text, TouchableOpacity, View } from 'react-native';
import { loadData, saveData } from '../utils/storage';

const TakeAttendanceScreen = ({ route, navigation }) => {
  const { courseId } = route.params;
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState({});
  const date = new Date().toISOString().split('T')[0]; // আজকের তারিখ

  useEffect(() => {
    const load = async () => {
      const courses = await loadData('courses', []);
      const course = courses.find(c => c.id === courseId);
      setStudents(course.students);
      const initialAttendance = {};
      course.students.forEach(s => initialAttendance[s.roll] = 'present');
      setAttendance(initialAttendance);
    };
    load();
  }, [courseId]);

  const toggleStatus = (roll) => {
    setAttendance({
      ...attendance,
      [roll]: attendance[roll] === 'present' ? 'absent' : 'present',
    });
  };

  const handleSave = async () => {
    const courses = await loadData('courses', []);
    const updatedCourses = courses.map(c => {
      if (c.id === courseId) {
        const newRecord = { date, records: Object.entries(attendance).map(([roll, status]) => ({ roll, status })) };
        return { ...c, attendanceDates: [...c.attendanceDates, newRecord] };
      }
      return c;
    });
    await saveData('courses', updatedCourses);
    navigation.goBack();
  };

  const renderStudent = ({ item, index }) => (
    <View style={{ flexDirection: 'row', padding: 10 }}>
      <Text>{item.roll} - {item.name}</Text>
      <TouchableOpacity onPress={() => toggleStatus(item.roll)}>
        <Text style={{ color: attendance[item.roll] === 'present' ? 'green' : 'red' }}>
          {attendance[item.roll] === 'present' ? 'Present' : 'Absent'}
        </Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={{ flex: 1 }}>
      <Text>তারিখ: {date}</Text>
      <FlatList data={students} renderItem={renderStudent} keyExtractor={(item, index) => `${item.roll}-${index}`} />
      <Button title="সেভ করুন" onPress={handleSave} />
    </View>
  );
};

export default TakeAttendanceScreen;