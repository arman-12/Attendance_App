import { Button, Text, View } from 'react-native';

const CourseDetailsScreen = ({ route, navigation }) => {
  const { course } = route.params;

  return (
    <View style={{ padding: 20 }}>
      <Text>{course.courseCode} - {course.courseName}</Text>
      <Text>সেশন: {course.session}, সেমিস্টার: {course.semester}</Text>
      <Button title="হাজিরা নেয়া" onPress={() => navigation.navigate('TakeAttendance', { courseId: course.id })} />
      <Button title="হাজিরা হিস্টরি" onPress={() => navigation.navigate('AttendanceHistory', { courseId: course.id })} />
      <Button title="স্টুডেন্ট নাম এডিট" onPress={() => navigation.navigate('StudentNameEntry', { courseId: course.id })} />
      <Button title="রিপোর্ট জেনারেট" onPress={() => navigation.navigate('GenerateReport', { courseId: course.id })} />
    </View>
  );
};

export default CourseDetailsScreen;