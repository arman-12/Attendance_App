import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useState } from 'react';
import { ActivityIndicator, Alert, FlatList, SafeAreaView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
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
  headerSubtitle: {
    fontSize: 13,
    color: '#e8f0ff',
    marginTop: 4,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  studentRow: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 2,
  },
  rollNumber: {
    fontSize: 14,
    fontWeight: '600',
    color: '#007AFF',
    minWidth: 50,
  },
  nameInput: {
    flex: 1,
    marginLeft: 12,
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 6,
    fontSize: 14,
    backgroundColor: '#f9f9f9',
  },
  nameInputFocused: {
    borderColor: '#007AFF',
    backgroundColor: '#f0f7ff',
  },
  progressBar: {
    height: 4,
    backgroundColor: '#e0e0e0',
    marginBottom: 16,
    borderRadius: 2,
  },
  progressFill: {
    height: 4,
    backgroundColor: '#34C759',
    borderRadius: 2,
  },
  progressText: {
    fontSize: 12,
    color: '#666',
    marginBottom: 8,
    textAlign: 'center',
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 10,
    padding: 16,
    paddingBottom: 24,
  },
  saveButton: {
    flex: 1,
    backgroundColor: '#007AFF',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#666',
    fontSize: 16,
    fontWeight: '600',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
  },
});

const StudentNameEntryScreen = ({ route, navigation }) => {
  const { courseId } = route.params;
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [focusedRoll, setFocusedRoll] = useState(null);
  const [courseInfo, setCourseInfo] = useState(null);

  const loadStudents = useCallback(async () => {
    setLoading(true);
    try {
      const courses = await loadData('courses', []);
      const course = courses.find(c => c.id === courseId);
      setCourseInfo(course);
      setStudents(course.students);
    } catch (error) {
      Alert.alert('Error', 'Failed to load students: ' + error.message);
    } finally {
      setLoading(false);
    }
  }, [courseId]);

  useFocusEffect(
    useCallback(() => {
      loadStudents();
    }, [loadStudents])
  );

  const updateName = (roll, name) => {
    setStudents(students.map(s => s.roll === roll ? { ...s, name } : s));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const courses = await loadData('courses', []);
      const updatedCourses = courses.map(c => c.id === courseId ? { ...c, students } : c);
      await saveData('courses', updatedCourses);
      Alert.alert('Success', 'Student names saved successfully!', [
        { text: 'OK', onPress: () => navigation.navigate('Home') }
      ]);
    } catch (error) {
      Alert.alert('Error', 'Failed to save: ' + error.message);
    } finally {
      setSaving(false);
    }
  };

  const filledCount = students.filter(s => s.name && s.name.trim()).length;
  const progressPercent = (filledCount / students.length) * 100;

  const renderStudent = ({ item, index }) => (
    <View style={styles.studentRow}>
      <Text style={styles.rollNumber}>{item.roll}</Text>
      <TextInput
        style={[styles.nameInput, focusedRoll === item.roll && styles.nameInputFocused]}
        placeholder="Enter name"
        placeholderTextColor="#aaa"
        value={item.name}
        onChangeText={name => updateName(item.roll, name)}
        onFocus={() => setFocusedRoll(item.roll)}
        onBlur={() => setFocusedRoll(null)}
        editable={!saving}
      />
    </View>
  );

  if (loading) {
    return (
      <View style={[styles.container, styles.loadingContainer]}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Add Student Names</Text>
        <Text style={styles.headerSubtitle}>{courseInfo?.courseCode} - {courseInfo?.courseName}</Text>
      </View>

      {students.length === 0 ? (
        <View style={[styles.content, styles.emptyContainer]}>
          <Text style={styles.emptyText}>No students in this course</Text>
        </View>
      ) : (
        <View style={styles.content}>
          <Text style={styles.progressText}>
            {filledCount} of {students.length} students ({Math.round(progressPercent)}%)
          </Text>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${progressPercent}%` }]} />
          </View>
          <FlatList
            data={students}
            renderItem={renderStudent}
            keyExtractor={item => item.roll}
            showsVerticalScrollIndicator={false}
          />
        </View>
      )}

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.saveButton}
          onPress={handleSave}
          disabled={saving || students.length === 0}
          activeOpacity={0.8}
        >
          <Text style={styles.saveButtonText}>{saving ? 'Saving...' : 'Save'}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.cancelButton}
          onPress={() => navigation.goBack()}
          disabled={saving}
          activeOpacity={0.8}
        >
          <Text style={styles.cancelButtonText}>Back</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default StudentNameEntryScreen;