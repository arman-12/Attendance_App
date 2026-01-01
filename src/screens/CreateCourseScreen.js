import { useState } from 'react';
import { Button, Text, TextInput, View } from 'react-native';
import { loadData, saveData } from '../utils/storage';

const CreateCourseScreen = ({ navigation }) => {
  const [department, setDepartment] = useState('');
  const [session, setSession] = useState('');
  const [semester, setSemester] = useState('');
  const [courseCode, setCourseCode] = useState('');
  const [courseName, setCourseName] = useState('');
  const [startRoll, setStartRoll] = useState('');
  const [endRoll, setEndRoll] = useState('');

  const handleCreate = async () => {
    const id = Date.now().toString();
    const course = {
      id,
      department,
      session,
      semester,
      courseCode,
      courseName,
      startRoll: parseInt(startRoll),
      endRoll: parseInt(endRoll),
      students: Array.from({ length: parseInt(endRoll) - parseInt(startRoll) + 1 }, (_, i) => ({
        roll: (parseInt(startRoll) + i).toString().padStart(2, '0'),
        name: '',
      })),
      attendanceDates: [],
    };
    const courses = await loadData('courses', []);
    await saveData('courses', [...courses, course]);
    navigation.navigate('StudentNameEntry', { courseId: id });
  };

  return (
    <View style={{ padding: 20 }}>
      <Text>ডিপার্টমেন্ট:</Text>
      <TextInput value={department} onChangeText={setDepartment} />
      <Text>সেশন:</Text>
      <TextInput value={session} onChangeText={setSession} />
      <Text>সেমিস্টার:</Text>
      <TextInput value={semester} onChangeText={setSemester} />
      <Text>কোর্স কোড:</Text>
      <TextInput value={courseCode} onChangeText={setCourseCode} />
      <Text>কোর্স নাম:</Text>
      <TextInput value={courseName} onChangeText={setCourseName} />
      <Text>রোল শুরু:</Text>
      <TextInput value={startRoll} onChangeText={setStartRoll} keyboardType="numeric" />
      <Text>রোল শেষ:</Text>
      <TextInput value={endRoll} onChangeText={setEndRoll} keyboardType="numeric" />
      <Button title="কোর্স তৈরি করুন" onPress={handleCreate} />
    </View>
  );
};

export default CreateCourseScreen;