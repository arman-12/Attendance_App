import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { saveData } from '../utils/storage';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    backgroundColor: '#007AFF',
    paddingVertical: 24,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#e8f0ff',
    marginTop: 4,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  formGroup: {
    marginBottom: 18,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  required: {
    color: '#ff4444',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 14,
    fontSize: 14,
    backgroundColor: '#fff',
  },
  inputFocused: {
    borderColor: '#007AFF',
    backgroundColor: '#f0f7ff',
  },
  buttonContainer: {
    marginTop: 24,
  },
  saveButton: {
    backgroundColor: '#007AFF',
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  optionalText: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
  },
});

const SetupScreen = ({ navigation }) => {
  const [teacherName, setTeacherName] = useState('');
  const [university, setUniversity] = useState('');
  const [faculty, setFaculty] = useState('');
  const [department, setDepartment] = useState('');
  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  const validateForm = () => {
    if (!teacherName.trim()) {
      Alert.alert('Validation Error', 'Please enter your teacher name');
      return false;
    }
    if (!university.trim()) {
      Alert.alert('Validation Error', 'Please enter your university name');
      return false;
    }
    return true;
  };

  const handleSave = async () => {
    if (!validateForm()) return;
    
    setLoading(true);
    try {
      const user = { teacherName: teacherName.trim(), university: university.trim(), faculty: faculty.trim(), department: department.trim() };
      await saveData('user', user);
      await saveData('setupData', { completed: true });
      Alert.alert('Success', 'Setup completed successfully!', [{ text: 'OK' }]);
    } catch (error) {
      Alert.alert('Error', 'Failed to save: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Welcome</Text>
        <Text style={styles.headerSubtitle}>Complete your profile setup</Text>
      </View>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.formGroup}>
          <Text style={styles.label}>
            Teacher Name
            <Text style={styles.required}> *</Text>
          </Text>
          <TextInput
            style={[styles.input, focusedField === 'teacher' && styles.inputFocused]}
            placeholder="Enter your full name"
            placeholderTextColor="#aaa"
            value={teacherName}
            onChangeText={setTeacherName}
            onFocus={() => setFocusedField('teacher')}
            onBlur={() => setFocusedField(null)}
            editable={!loading}
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>
            University Name
            <Text style={styles.required}> *</Text>
          </Text>
          <TextInput
            style={[styles.input, focusedField === 'university' && styles.inputFocused]}
            placeholder="Enter university name"
            placeholderTextColor="#aaa"
            value={university}
            onChangeText={setUniversity}
            onFocus={() => setFocusedField('university')}
            onBlur={() => setFocusedField(null)}
            editable={!loading}
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Faculty</Text>
          <TextInput
            style={[styles.input, focusedField === 'faculty' && styles.inputFocused]}
            placeholder="e.g., Engineering, Science"
            placeholderTextColor="#aaa"
            value={faculty}
            onChangeText={setFaculty}
            onFocus={() => setFocusedField('faculty')}
            onBlur={() => setFocusedField(null)}
            editable={!loading}
          />
          <Text style={styles.optionalText}>Optional</Text>
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Department</Text>
          <TextInput
            style={[styles.input, focusedField === 'department' && styles.inputFocused]}
            placeholder="e.g., Computer Science"
            placeholderTextColor="#aaa"
            value={department}
            onChangeText={setDepartment}
            onFocus={() => setFocusedField('department')}
            onBlur={() => setFocusedField(null)}
            editable={!loading}
          />
          <Text style={styles.optionalText}>Optional</Text>
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={styles.saveButton} 
            onPress={handleSave}
            disabled={loading}
            activeOpacity={0.8}
          >
            <Text style={styles.saveButtonText}>{loading ? 'Saving...' : 'Continue'}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default SetupScreen;