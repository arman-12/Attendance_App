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
      Alert.alert('Error', 'Teacher name is required');
      return;
    }
    if (!university.trim()) {
      Alert.alert('Error', 'University name is required');
      return;
    }
    
    try {
      const user = { teacherName, university, faculty, department };
      await saveData('user', user);
      await saveData('setupData', { completed: true });
      Alert.alert('Success', 'Setup completed successfully');
    } catch (error) {
      Alert.alert('Error', 'Save failed: ' + error.message);
    }
  };

  return (
    <View style={{ padding: 20 }}>
      <Text>Teacher Name:</Text>
      <TextInput value={teacherName} onChangeText={setTeacherName} />
      <Text>University Name:</Text>
      <TextInput value={university} onChangeText={setUniversity} />
      <Text>Faculty (Optional):</Text>
      <TextInput value={faculty} onChangeText={setFaculty} />
      <Text>Department (Optional):</Text>
      <TextInput value={department} onChangeText={setDepartment} />
      <Button title="Save" onPress={handleSave} />
    </View>
  );
};

export default SetupScreen;