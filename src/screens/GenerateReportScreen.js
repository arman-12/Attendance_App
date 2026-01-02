import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { useEffect, useState } from 'react';
import { Button, FlatList, Text, View } from 'react-native';
import { loadData } from '../utils/storage';

const GenerateReportScreen = ({ route }) => {
  const { courseId } = route.params;
  const [course, setCourse] = useState(null);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const load = async () => {
      const courses = await loadData('courses', []);
      const loadedCourse = courses.find(c => c.id === courseId);
      setCourse(loadedCourse);
      const loadedUser = await loadData('user');
      setUser(loadedUser);
    };
    load();
  }, [courseId]);

  if (!course || !user) return <Text>Loading...</Text>;

  const totalClasses = course.attendanceDates.length;

  const calculateAttendance = (student) => {
    const present = course.attendanceDates.reduce((count, date) => {
      const record = date.records.find(r => r.roll === student.roll);
      return count + (record?.status === 'present' ? 1 : 0);
    }, 0);
    const sickLeave = course.attendanceDates.reduce((count, date) => {
      const record = date.records.find(r => r.roll === student.roll);
      return count + (record?.status === 'sick_leave' ? 1 : 0);
    }, 0);
    const absent = totalClasses - present - sickLeave;
    const percentage = totalClasses > 0 ? ((present / totalClasses) * 100).toFixed(2) : 0;
    return { present, absent, sickLeave, percentage };
  };

  const generatePDF = async () => {
    const tableRows = course.students.map((student, index) => {
      const { present, absent, sickLeave, percentage } = calculateAttendance(student);
      return `
        <tr>
          <td>${index + 1}</td>
          <td>${student.roll}</td>
          <td>${student.name}</td>
          <td>${present}</td>
          <td>${absent}</td>
          <td>${sickLeave}</td>
          <td>${percentage}%</td>
        </tr>
      `;
    }).join('');

    const html = `
      <html>
        <body>
          <h2>${user.university}</h2>
          <h3>${user.faculty}</h3>
          <h3>Department of ${course.department}</h3>
          <p>Session: ${course.session}  Semester: ${course.semester}</p>
          <h3>${course.courseCode} - ${course.courseName}</h3>
          <p>Instructor: ${user.teacherName}</p>
          <p>Total Classes: ${totalClasses}</p>
          <table border="1">
            <tr><th>Serial</th><th>Roll</th><th>Name</th><th>Present</th><th>Absent</th><th>Sick Leave</th><th>%</th></tr>
            ${tableRows}
          </table>
        </body>
      </html>
    `;

    const { uri } = await Print.printToFileAsync({ html });
    await Sharing.shareAsync(uri);
  };

  const renderStudent = ({ item, index }) => {
    const { present, sickLeave, percentage } = calculateAttendance(item);
    return (
      <View style={{ flexDirection: 'row', padding: 10 }}>
        <Text>{index + 1}. {item.roll} - {item.name}: {present} Present, {sickLeave} Sick Leave ({percentage}%)</Text>
      </View>
    );
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <FlatList data={course.students} renderItem={renderStudent} keyExtractor={item => item.roll} />
      <Button title="Generate and Share PDF" onPress={generatePDF} />
    </View>
  );
};

export default GenerateReportScreen;