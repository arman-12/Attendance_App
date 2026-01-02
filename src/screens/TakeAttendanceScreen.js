import { useEffect, useState } from 'react';
import { Alert, FlatList, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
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
  dateContainer: {
    backgroundColor: '#fff',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  dateText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 12,
    gap: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  statItem: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  statItemPresent: {
    backgroundColor: '#e8f5e9',
  },
  statItemAbsent: {
    backgroundColor: '#ffebee',
  },
  statItemSick: {
    backgroundColor: '#fff3e0',
  },
  statCount: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
  },
  statCountPresent: {
    color: '#34C759',
  },
  statCountAbsent: {
    color: '#FF3B30',
  },
  statCountSick: {
    color: '#FF9500',
  },
  statLabel: {
    fontSize: 11,
    color: '#666',
    fontWeight: '500',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  studentRow: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 2,
  },
  studentInfo: {
    flex: 1,
  },
  rollNumber: {
    fontSize: 13,
    fontWeight: '700',
    color: '#007AFF',
  },
  studentName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginTop: 2,
  },
  statusButton: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 6,
    minWidth: 90,
    alignItems: 'center',
  },
  statusText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#fff',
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
});

const TakeAttendanceScreen = ({ route, navigation }) => {
  const { courseId } = route.params;
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const date = new Date().toISOString().split('T')[0];
  const formattedDate = new Date(date + 'T00:00:00').toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const courses = await loadData('courses', []);
        const course = courses.find(c => c.id === courseId);
        setStudents(course.students);
        const initialAttendance = {};
        course.students.forEach(s => initialAttendance[s.roll] = 'present');
        setAttendance(initialAttendance);
      } catch (error) {
        Alert.alert('Error', 'Failed to load students: ' + error.message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [courseId]);

  const toggleStatus = (roll) => {
    const currentStatus = attendance[roll];
    let newStatus = 'present';
    if (currentStatus === 'present') {
      newStatus = 'absent';
    } else if (currentStatus === 'absent') {
      newStatus = 'sick_leave';
    }
    setAttendance({
      ...attendance,
      [roll]: newStatus,
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'present':
        return '#34C759';
      case 'absent':
        return '#FF3B30';
      case 'sick_leave':
        return '#FF9500';
      default:
        return '#999';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'present':
        return 'Present';
      case 'absent':
        return 'Absent';
      case 'sick_leave':
        return 'Sick Leave';
      default:
        return status;
    }
  };

  const stats = {
    present: Object.values(attendance).filter(s => s === 'present').length,
    absent: Object.values(attendance).filter(s => s === 'absent').length,
    sickLeave: Object.values(attendance).filter(s => s === 'sick_leave').length,
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const courses = await loadData('courses', []);
      const updatedCourses = courses.map(c => {
        if (c.id === courseId) {
          const newRecord = { date, records: Object.entries(attendance).map(([roll, status]) => ({ roll, status })) };
          return { ...c, attendanceDates: [...c.attendanceDates, newRecord] };
        }
        return c;
      });
      await saveData('courses', updatedCourses);
      Alert.alert('Success', 'Attendance saved successfully!', [
        { text: 'OK', onPress: () => navigation.goBack() }
      ]);
    } catch (error) {
      Alert.alert('Error', 'Failed to save: ' + error.message);
    } finally {
      setSaving(false);
    }
  };

  const renderStudent = ({ item }) => (
    <View style={styles.studentRow}>
      <View style={styles.studentInfo}>
        <Text style={styles.rollNumber}>{item.roll}</Text>
        <Text style={styles.studentName}>{item.name || 'N/A'}</Text>
      </View>
      <TouchableOpacity
        style={[styles.statusButton, { backgroundColor: getStatusColor(attendance[item.roll]) }]}
        onPress={() => toggleStatus(item.roll)}
        activeOpacity={0.7}
      >
        <Text style={styles.statusText}>{getStatusText(attendance[item.roll])}</Text>
      </TouchableOpacity>
    </View>
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Take Attendance</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Take Attendance</Text>
      </View>

      <View style={styles.dateContainer}>
        <Text style={styles.dateText}>📅 {formattedDate}</Text>
      </View>

      <View style={styles.statsContainer}>
        <View style={[styles.statItem, styles.statItemPresent]}>
          <Text style={[styles.statCount, styles.statCountPresent]}>{stats.present}</Text>
          <Text style={styles.statLabel}>Present</Text>
        </View>
        <View style={[styles.statItem, styles.statItemAbsent]}>
          <Text style={[styles.statCount, styles.statCountAbsent]}>{stats.absent}</Text>
          <Text style={styles.statLabel}>Absent</Text>
        </View>
        <View style={[styles.statItem, styles.statItemSick]}>
          <Text style={[styles.statCount, styles.statCountSick]}>{stats.sickLeave}</Text>
          <Text style={styles.statLabel}>Sick Leave</Text>
        </View>
      </View>

      <View style={styles.content}>
        <FlatList
          data={students}
          renderItem={renderStudent}
          keyExtractor={item => item.roll}
          showsVerticalScrollIndicator={false}
        />
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.saveButton}
          onPress={handleSave}
          disabled={saving}
          activeOpacity={0.8}
        >
          <Text style={styles.saveButtonText}>{saving ? 'Saving...' : 'Save Attendance'}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.cancelButton}
          onPress={() => navigation.goBack()}
          disabled={saving}
          activeOpacity={0.8}
        >
          <Text style={styles.cancelButtonText}>Cancel</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default TakeAttendanceScreen;