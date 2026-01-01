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
        <Text>সেশন: {item.session}, সেমিস্টার: {item.semester}</Text>
        <Text>স্টুডেন্ট: {item.endRoll - item.startRoll + 1} জন</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={{ flex: 1, padding: 20 }}>
      {courses.length === 0 ? (
        <Text>এখনো কোনো কোর্স তৈরি করা হয়নি।</Text>
      ) : (
        <FlatList data={courses} renderItem={renderCourse} keyExtractor={item => item.id} />
      )}
      <Button title="নতুন কোর্স যোগ করুন" onPress={() => navigation.navigate('CreateCourse')} />
    </View>
  );
};

export default HomeScreen;