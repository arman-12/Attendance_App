import { useEffect, useState } from 'react';
import { Button, FlatList, Text, TextInput, View } from 'react-native';
import { loadData, saveData } from '../utils/storage';

const StudentNameEntryScreen = ({ route, navigation }) => {
  const { courseId } = route.params;
  const [students, setStudents] = useState([]);

  useEffect(() => {
    const load = async () => {
      const courses = await loadData('courses', []);
      const course = courses.find(c => c.id === courseId);
      setStudents(course.students);
    };
    load();
  }, [courseId]);

  const updateName = (roll, name) => {
    setStudents(students.map(s => s.roll === roll ? { ...s, name } : s));
  };

  const handleSave = async () => {
    const courses = await loadData('courses', []);
    const updatedCourses = courses.map(c => c.id === courseId ? { ...c, students } : c);
    await saveData('courses', updatedCourses);
    navigation.navigate('Home');
  };

  const renderStudent = ({ item }) => (
    <View style={{ flexDirection: 'row', padding: 10 }}>
      <Text>{item.roll} - </Text>
      <TextInput value={item.name} onChangeText={name => updateName(item.roll, name)} placeholder="নাম লিখুন" />
    </View>
  );

  return (
    <View style={{ flex: 1 }}>
      <FlatList data={students} renderItem={renderStudent} keyExtractor={item => item.roll} />
      <Button title="সেভ করুন" onPress={handleSave} />
    </View>
  );
};

export default StudentNameEntryScreen;