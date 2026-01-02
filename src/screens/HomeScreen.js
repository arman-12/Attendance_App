import { useEffect, useState } from 'react';
import { Button, FlatList, Text, TouchableOpacity, View } from 'react-native';
import { loadData } from '../utils/storage';

const HomeScreen = ({ navigation }) => {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    const loadCourses = async () => {
      const loadedCourses = await loadData('courses', []);
      setCourses(loadedCourses);
    };
    loadCourses();
  }, []);

  const renderCourse = ({ item }) => (
    <TouchableOpacity onPress={() => navigation.navigate('CourseDetails', { course: item })}>
      <View style={{ padding: 10, borderBottomWidth: 1 }}>
        <Text>{item.courseCode} - {item.courseName}</Text>
        <Text>Session: {item.session}, Semester: {item.semester}</Text>
        <Text>Students: {item.endRoll - item.startRoll + 1}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={{ flex: 1, padding: 20 }}>
      {courses.length === 0 ? (
        <Text>No courses created yet.</Text>
      ) : (
        <FlatList data={courses} renderItem={renderCourse} keyExtractor={item => item.id} />
      )}
      <Button title="Add New Course" onPress={() => navigation.navigate('CreateCourse')} />
    </View>
  );
};

export default HomeScreen;