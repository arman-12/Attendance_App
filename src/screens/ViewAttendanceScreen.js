import { useEffect, useState } from 'react';
import { FlatList, Text, View } from 'react-native';
import { loadData } from '../utils/storage';

const ViewAttendanceScreen = ({ route }) => {
  const { courseId, date } = route.params;
  const [course, setCourse] = useState(null);
  const [attendanceRecord, setAttendanceRecord] = useState(null);

  useEffect(() => {
    const load = async () => {
      const courses = await loadData('courses', []);
      const foundCourse = courses.find(c => c.id === courseId);
      setCourse(foundCourse);
      
      const record = foundCourse.attendanceDates.find(ad => ad.date === date);
      setAttendanceRecord(record);
    };
    load();
  }, [courseId, date]);

  if (!attendanceRecord || !course) {
    return (
      <View style={{ flex: 1, padding: 20, justifyContent: 'center' }}>
        <Text>Loading data...</Text>
      </View>
    );
  }

  const renderAttendance = ({ item }) => {
    const student = course.students.find(s => s.roll === item.roll);
    let statusColor = 'black';
    let statusText = item.status;
    
    if (item.status === 'present') {
      statusColor = 'green';
      statusText = 'Present';
    } else if (item.status === 'absent') {
      statusColor = 'red';
      statusText = 'Absent';
    } else if (item.status === 'sick_leave') {
      statusColor = 'orange';
      statusText = 'Sick Leave';
    }
    
    return (
      <View style={{ flexDirection: 'row', padding: 10, borderBottomWidth: 1 }}>
        <Text style={{ flex: 1 }}>{item.roll} - {student?.name}</Text>
        <Text style={{ color: statusColor, fontWeight: 'bold' }}>
          {statusText}
        </Text>
      </View>
    );
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 10 }}>
        Date: {date}
      </Text>
      <FlatList 
        data={attendanceRecord.records} 
        renderItem={renderAttendance} 
        keyExtractor={(item, index) => `${item.roll}-${index}`}
      />
    </View>
  );
};

export default ViewAttendanceScreen;
