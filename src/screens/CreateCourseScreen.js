import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { loadData, saveData } from '../utils/storage';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    backgroundColor: '#007AFF',
    paddingVertical: 16,
    paddingHorizontal: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#333',
    marginBottom: 12,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  formGroup: {
    marginBottom: 14,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#333',
    marginBottom: 6,
  },
  required: {
    color: '#ff4444',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingVertical: 11,
    paddingHorizontal: 12,
    fontSize: 14,
    backgroundColor: '#fff',
  },
  inputFocused: {
    borderColor: '#007AFF',
    backgroundColor: '#f0f7ff',
  },
  buttonContainer: {
    marginTop: 24,
    gap: 10,
  },
  createButton: {
    backgroundColor: '#007AFF',
    borderRadius: 8,
    paddingVertical: 13,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    paddingVertical: 13,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  cancelButtonText: {
    color: '#666',
    fontSize: 16,
    fontWeight: '600',
  },
});

const CreateCourseScreen = ({ navigation }) => {
  const [department, setDepartment] = useState('');
  const [session, setSession] = useState('');
  const [semester, setSemester] = useState('');
  const [courseCode, setCourseCode] = useState('');
  const [courseName, setCourseName] = useState('');
  const [startRoll, setStartRoll] = useState('');
  const [endRoll, setEndRoll] = useState('');
  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  const validateForm = () => {
    if (!courseCode.trim()) {
      Alert.alert('Validation Error', 'Course code is required');
      return false;
    }
    if (!courseName.trim()) {
      Alert.alert('Validation Error', 'Course name is required');
      return false;
    }
    if (!session.trim()) {
      Alert.alert('Validation Error', 'Session is required');
      return false;
    }
    if (!semester.trim()) {
      Alert.alert('Validation Error', 'Semester is required');
      return false;
    }
    if (!startRoll.trim() || !endRoll.trim()) {
      Alert.alert('Validation Error', 'Start and end roll numbers are required');
      return false;
    }
    const start = parseInt(startRoll);
    const end = parseInt(endRoll);
    if (isNaN(start) || isNaN(end)) {
      Alert.alert('Validation Error', 'Roll numbers must be numeric');
      return false;
    }
    if (start > end) {
      Alert.alert('Validation Error', 'Start roll cannot be greater than end roll');
      return false;
    }
    if (end - start > 500) {
      Alert.alert('Validation Error', 'Cannot create course with more than 500 students');
      return false;
    }
    return true;
  };

  const handleCreate = async () => {
    if (!validateForm()) return;
    
    setLoading(true);
    try {
      const id = Date.now().toString();
      const start = parseInt(startRoll);
      const end = parseInt(endRoll);
      
      const course = {
        id,
        department: department.trim(),
        session: session.trim(),
        semester: semester.trim(),
        courseCode: courseCode.trim(),
        courseName: courseName.trim(),
        startRoll: start,
        endRoll: end,
        students: Array.from({ length: end - start + 1 }, (_, i) => ({
          roll: (start + i).toString().padStart(2, '0'),
          name: '',
        })),
        attendanceDates: [],
      };
      
      const courses = await loadData('courses', []);
      await saveData('courses', [...courses, course]);
      
      Alert.alert('Success', `Course "${courseName}" created with ${end - start + 1} students`, [
        { text: 'Continue', onPress: () => navigation.navigate('StudentNameEntry', { courseId: id }) }
      ]);
    } catch (error) {
      Alert.alert('Error', 'Failed to create course: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    if (courseCode || courseName || session || semester || startRoll || endRoll || department) {
      Alert.alert(
        'Discard Changes?',
        'Are you sure you want to cancel? All unsaved data will be lost.',
        [
          { text: 'Cancel', onPress: () => {} },
          { text: 'Discard', onPress: () => navigation.goBack(), style: 'destructive' },
        ]
      );
    } else {
      navigation.goBack();
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Create Course</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Course Information</Text>
          
          <View style={styles.formGroup}>
            <Text style={styles.label}>
              Course Code
              <Text style={styles.required}> *</Text>
            </Text>
            <TextInput
              style={[styles.input, focusedField === 'code' && styles.inputFocused]}
              placeholder="e.g., CS101"
              placeholderTextColor="#aaa"
              value={courseCode}
              onChangeText={setCourseCode}
              onFocus={() => setFocusedField('code')}
              onBlur={() => setFocusedField(null)}
              editable={!loading}
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>
              Course Name
              <Text style={styles.required}> *</Text>
            </Text>
            <TextInput
              style={[styles.input, focusedField === 'name' && styles.inputFocused]}
              placeholder="e.g., Data Structures"
              placeholderTextColor="#aaa"
              value={courseName}
              onChangeText={setCourseName}
              onFocus={() => setFocusedField('name')}
              onBlur={() => setFocusedField(null)}
              editable={!loading}
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Academic Details</Text>
          
          <View style={styles.formGroup}>
            <Text style={styles.label}>
              Session
              <Text style={styles.required}> *</Text>
            </Text>
            <TextInput
              style={[styles.input, focusedField === 'session' && styles.inputFocused]}
              placeholder="e.g., 2025"
              placeholderTextColor="#aaa"
              value={session}
              onChangeText={setSession}
              onFocus={() => setFocusedField('session')}
              onBlur={() => setFocusedField(null)}
              editable={!loading}
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>
              Semester
              <Text style={styles.required}> *</Text>
            </Text>
            <TextInput
              style={[styles.input, focusedField === 'semester' && styles.inputFocused]}
              placeholder="e.g., Spring, Fall, 1, 2"
              placeholderTextColor="#aaa"
              value={semester}
              onChangeText={setSemester}
              onFocus={() => setFocusedField('semester')}
              onBlur={() => setFocusedField(null)}
              editable={!loading}
            />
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
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Student Roll Range</Text>
          
          <View style={{ flexDirection: 'row', gap: 12 }}>
            <View style={{ flex: 1 }}>
              <Text style={styles.label}>
                Start Roll
                <Text style={styles.required}> *</Text>
              </Text>
              <TextInput
                style={[styles.input, focusedField === 'start' && styles.inputFocused]}
                placeholder="e.g., 1"
                placeholderTextColor="#aaa"
                value={startRoll}
                onChangeText={setStartRoll}
                onFocus={() => setFocusedField('start')}
                onBlur={() => setFocusedField(null)}
                keyboardType="number-pad"
                editable={!loading}
              />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.label}>
                End Roll
                <Text style={styles.required}> *</Text>
              </Text>
              <TextInput
                style={[styles.input, focusedField === 'end' && styles.inputFocused]}
                placeholder="e.g., 50"
                placeholderTextColor="#aaa"
                value={endRoll}
                onChangeText={setEndRoll}
                onFocus={() => setFocusedField('end')}
                onBlur={() => setFocusedField(null)}
                keyboardType="number-pad"
                editable={!loading}
              />
            </View>
          </View>
          {startRoll && endRoll && !isNaN(parseInt(startRoll)) && !isNaN(parseInt(endRoll)) && (
            <Text style={{ marginTop: 8, fontSize: 12, color: '#666' }}>
              ℹ️ This will create {Math.max(0, parseInt(endRoll) - parseInt(startRoll) + 1)} student records
            </Text>
          )}
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={styles.createButton} 
            onPress={handleCreate}
            disabled={loading}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>{loading ? 'Creating...' : 'Create Course'}</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.cancelButton} 
            onPress={handleCancel}
            disabled={loading}
            activeOpacity={0.8}
          >
            <Text style={styles.cancelButtonText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default CreateCourseScreen;