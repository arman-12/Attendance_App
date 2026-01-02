import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { loadData } from '../utils/storage';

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
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 10,
    backgroundColor: '#fff',
    marginBottom: 16,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 2,
  },
  statItem: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 10,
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
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 2,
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
    fontSize: 10,
    color: '#666',
    fontWeight: '500',
  },
  attendanceRow: {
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
  statusBadge: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 4,
    alignItems: 'center',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#fff',
  },
});

const ViewAttendanceScreen = ({ route }) => {
  const { courseId, date } = route.params;
  const [course, setCourse] = useState(null);
  const [attendanceRecord, setAttendanceRecord] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const courses = await loadData('courses', []);
        const foundCourse = courses.find(c => c.id === courseId);
        setCourse(foundCourse);
        
        const record = foundCourse.attendanceDates.find(ad => ad.date === date);
        setAttendanceRecord(record);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [courseId, date]);

  if (loading) {
    return (
      <SafeAreaView style={[styles.container, styles.loadingContainer]}>
        <ActivityIndicator size="large" color="#007AFF" />
      </SafeAreaView>
    );
  }

  if (!attendanceRecord || !course) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Attendance Record</Text>
        </View>
        <View style={[styles.content, styles.loadingContainer]}>
          <Text>No data found</Text>
        </View>
      </SafeAreaView>
    );
  }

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
    present: attendanceRecord.records.filter(r => r.status === 'present').length,
    absent: attendanceRecord.records.filter(r => r.status === 'absent').length,
    sickLeave: attendanceRecord.records.filter(r => r.status === 'sick_leave').length,
  };

  const dateObj = new Date(date + 'T00:00:00');
  const formattedDate = dateObj.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const renderAttendance = ({ item }) => {
    const student = course.students.find(s => s.roll === item.roll);
    const statusColor = getStatusColor(item.status);
    const statusText = getStatusText(item.status);

    return (
      <View style={styles.attendanceRow}>
        <View style={styles.studentInfo}>
          <Text style={styles.rollNumber}>{item.roll}</Text>
          <Text style={styles.studentName}>{student?.name || 'N/A'}</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: statusColor }]}>
          <Text style={styles.statusText}>{statusText}</Text>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Attendance Record</Text>
        <Text style={styles.headerSubtitle}>📅 {formattedDate}</Text>
      </View>

      <View style={styles.content}>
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

        <FlatList
          data={attendanceRecord.records}
          renderItem={renderAttendance}
          keyExtractor={(item, index) => `${item.roll}-${index}`}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </SafeAreaView>
  );
};

export default ViewAttendanceScreen;
