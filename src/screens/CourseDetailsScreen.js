import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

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
    flex: 1,
    padding: 20,
  },
  infoCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  courseCode: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
  },
  courseName: {
    fontSize: 16,
    color: '#666',
    marginTop: 6,
  },
  courseDetail: {
    fontSize: 13,
    color: '#999',
    marginTop: 12,
    lineHeight: 20,
  },
  actionsContainer: {
    gap: 10,
  },
  actionButton: {
    backgroundColor: '#007AFF',
    borderRadius: 8,
    paddingVertical: 14,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  actionButtonSecondary: {
    backgroundColor: '#f0f0f0',
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
  actionButtonTextSecondary: {
    color: '#333',
  },
  icon: {
    fontSize: 18,
    marginRight: 8,
  },
});

const CourseDetailsScreen = ({ route, navigation }) => {
  const { course } = route.params;

  const handleNavigate = (screenName, params) => {
    navigation.navigate(screenName, params);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Course Details</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.infoCard}>
          <Text style={styles.courseCode}>{course.courseCode}</Text>
          <Text style={styles.courseName}>{course.courseName}</Text>
          <Text style={styles.courseDetail}>
            Session: {course.session} • Semester: {course.semester}
          </Text>
          {course.department && (
            <Text style={styles.courseDetail}>
              Department: {course.department}
            </Text>
          )}
          <Text style={styles.courseDetail}>
            Students: {course.endRoll - course.startRoll + 1} ({course.startRoll}-{course.endRoll})
          </Text>
          <Text style={styles.courseDetail}>
            Attendance Records: {course.attendanceDates?.length || 0}
          </Text>
        </View>

        <View style={styles.actionsContainer}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => handleNavigate('TakeAttendance', { courseId: course.id })}
            activeOpacity={0.8}
          >
            <Text style={styles.actionButtonText}>📋 Take Attendance</Text>
            <Text style={styles.actionButtonText}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => handleNavigate('AttendanceHistory', { courseId: course.id })}
            activeOpacity={0.8}
          >
            <Text style={styles.actionButtonText}>📊 Attendance History</Text>
            <Text style={styles.actionButtonText}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionButton, styles.actionButtonSecondary]}
            onPress={() => handleNavigate('StudentNameEntry', { courseId: course.id })}
            activeOpacity={0.8}
          >
            <Text style={[styles.actionButtonText, styles.actionButtonTextSecondary]}>✏️ Edit Student Names</Text>
            <Text style={[styles.actionButtonText, styles.actionButtonTextSecondary]}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionButton, styles.actionButtonSecondary]}
            onPress={() => handleNavigate('GenerateReport', { courseId: course.id })}
            activeOpacity={0.8}
          >
            <Text style={[styles.actionButtonText, styles.actionButtonTextSecondary]}>📄 Generate Report</Text>
            <Text style={[styles.actionButtonText, styles.actionButtonTextSecondary]}>›</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default CourseDetailsScreen;