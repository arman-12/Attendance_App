import { useState } from 'react';
import { Alert, Button, Text, TextInput, View } from 'react-native';
import { saveData } from '../utils/storage';

const SetupScreen = ({ navigation }) => {
  const [teacherName, setTeacherName] = useState('');
  const [university, setUniversity] = useState('');
  const [faculty, setFaculty] = useState('');
  const [department, setDepartment] = useState('');

  const handleSave = async () => {
    if (!teacherName.trim()) {
      Alert.alert('ত্রুটি', 'টিচারের নাম প্রয়োজন');
      return;
    }
    if (!university.trim()) {
      Alert.alert('ত্রুটি', 'ইউনিভার্সিটির নাম প্রয়োজন');
      return;
    }
    
    try {
      const user = { teacherName, university, faculty, department };
      await saveData('user', user);
      await saveData('setupData', { completed: true });
      Alert.alert('সফল', 'সেটআপ সম্পন্ন হয়েছে');
    } catch (error) {
      Alert.alert('ত্রুটি', 'সংরক্ষণ ব্যর্থ: ' + error.message);
    }
  };

  return (
    <View style={{ padding: 20 }}>
      <Text>টিচারের নাম:</Text>
      <TextInput value={teacherName} onChangeText={setTeacherName} />
      <Text>ইউনিভার্সিটির নাম:</Text>
      <TextInput value={university} onChangeText={setUniversity} />
      <Text>ফ্যাকাল্টি (অপশনাল):</Text>
      <TextInput value={faculty} onChangeText={setFaculty} />
      <Text>ডিপার্টমেন্ট (অপশনাল):</Text>
      <TextInput value={department} onChangeText={setDepartment} />
      <Button title="সেভ করুন" onPress={handleSave} />
    </View>
  );
};

export default SetupScreen;