import { Button, Text, View } from 'react-native';

const CourseDetailsScreen = ({ route, navigation }) => {
  const { course } = route.params;

  return (
    <View style={{ padding: 20 }}>
      <Text>{course.courseCode} - {course.courseName}</Text>
      <Text>Session: {course.session}, Semester: {course.semester}</Text>
      <Button title="Take Attendance" onPress={() => navigation.navigate('TakeAttendance', { courseId: course.id })} />
      <Button title="Attendance History" onPress={() => navigation.navigate('AttendanceHistory', { courseId: course.id })} />
      <Button title="Edit Student Names" onPress={() => navigation.navigate('StudentNameEntry', { courseId: course.id })} />
      <Button title="Generate Report" onPress={() => navigation.navigate('GenerateReport', { courseId: course.id })} />
    </View>
  );
};

export default CourseDetailsScreen;