import { useEffect, useState } from 'react';
import { Button, FlatList, Text, TouchableOpacity, View } from 'react-native';
import { loadData, saveData } from '../utils/storage';

const TakeAttendanceScreen = ({ route, navigation }) => {
  const { courseId } = route.params;
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState({});
  const date = new Date().toISOString().split('T')[0]; // Today's date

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
    const currentStatus = attendance[roll];
    let newStatus = 'present';
    if (currentStatus === 'present') {
      newStatus = 'absent';
    } else if (currentStatus === 'absent') {
      newStatus = 'sick_leave';
    }
    setAttendance({
      ...attendance,
      [roll]: newStatus,
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'present':
        return 'green';
      case 'absent':
        return 'red';
      case 'sick_leave':
        return 'orange';
      default:
        return 'black';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'present':
        return 'Present';
      case 'absent':
        return 'Absent';
      case 'sick_leave':
        return 'Sick Leave';
      default:
        return status;
    }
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
    <View style={{ flexDirection: 'row', padding: 10, alignItems: 'center' }}>
      <Text style={{ flex: 1 }}>{item.roll} - {item.name}</Text>
      <TouchableOpacity onPress={() => toggleStatus(item.roll)}>
        <Text style={{ color: getStatusColor(attendance[item.roll]), fontWeight: 'bold', minWidth: 90 }}>
          {getStatusText(attendance[item.roll])}
        </Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={{ flex: 1 }}>
      <Text>Date: {date}</Text>
      <FlatList data={students} renderItem={renderStudent} keyExtractor={(item, index) => `${item.roll}-${index}`} />
      <Button title="Save" onPress={handleSave} />
    </View>
  );
};

export default TakeAttendanceScreen;