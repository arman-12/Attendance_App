import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, FlatList, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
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
  infoCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  infoLabel: {
    fontSize: 12,
    color: '#666',
    fontWeight: '600',
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '700',
    color: '#333',
    marginBottom: 8,
  },
  statGrid: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
  },
  statNumber: {
    fontSize: 18,
    fontWeight: '700',
    color: '#007AFF',
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 11,
    color: '#666',
    fontWeight: '500',
  },
  studentRow: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 2,
  },
  studentIndex: {
    fontSize: 12,
    fontWeight: '700',
    color: '#007AFF',
    marginBottom: 4,
  },
  studentDetails: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 6,
  },
  attendanceStats: {
    fontSize: 12,
    color: '#666',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 10,
    padding: 16,
    paddingBottom: 24,
  },
  pdfButton: {
    flex: 1,
    backgroundColor: '#007AFF',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  pdfButtonText: {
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

const GenerateReportScreen = ({ route, navigation }) => {
  const { courseId } = route.params;
  const [course, setCourse] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const courses = await loadData('courses', []);
        const loadedCourse = courses.find(c => c.id === courseId);
        setCourse(loadedCourse);
        const loadedUser = await loadData('user');
        setUser(loadedUser);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [courseId]);

  const calculateAttendance = (student) => {
    const totalClasses = course.attendanceDates.length;
    const present = course.attendanceDates.reduce((count, date) => {
      const record = date.records.find(r => r.roll === student.roll);
      return count + (record?.status === 'present' ? 1 : 0);
    }, 0);
    const sickLeave = course.attendanceDates.reduce((count, date) => {
      const record = date.records.find(r => r.roll === student.roll);
      return count + (record?.status === 'sick_leave' ? 1 : 0);
    }, 0);
    const absent = totalClasses - present - sickLeave;
    const percentage = totalClasses > 0 ? ((present / totalClasses) * 100).toFixed(2) : 0;
    return { present, absent, sickLeave, percentage };
  };

  const generatePDF = async () => {
    if (!course || !user) return;
    
    setGenerating(true);
    try {
      const totalClasses = course.attendanceDates.length;
      const tableRows = course.students.map((student, index) => {
        const { present, absent, sickLeave, percentage } = calculateAttendance(student);
        return `
          <tr>
            <td style="padding: 8px; text-align: center;">${index + 1}</td>
            <td style="padding: 8px; text-align: center;">${student.roll}</td>
            <td style="padding: 8px;">${student.name}</td>
            <td style="padding: 8px; text-align: center;">${present}</td>
            <td style="padding: 8px; text-align: center;">${absent}</td>
            <td style="padding: 8px; text-align: center;">${sickLeave}</td>
            <td style="padding: 8px; text-align: center;">${percentage}%</td>
          </tr>
        `;
      }).join('');

      const html = `
        <html>
          <body style="font-family: Arial, sans-serif; margin: 20px;">
            <h2 style="text-align: center; color: #007AFF;">${user.university}</h2>
            ${user.faculty ? `<h3 style="text-align: center;">${user.faculty}</h3>` : ''}
            ${course.department ? `<h3 style="text-align: center;">Department of ${course.department}</h3>` : ''}
            <p style="text-align: center;">
              <strong>Session:</strong> ${course.session} | <strong>Semester:</strong> ${course.semester}
            </p>
            <h3 style="text-align: center;">${course.courseCode} - ${course.courseName}</h3>
            <p style="text-align: center;">
              <strong>Instructor:</strong> ${user.teacherName}
            </p>
            <p style="text-align: center; color: #666;">
              <strong>Total Classes:</strong> ${totalClasses} | <strong>Report Generated:</strong> ${new Date().toLocaleDateString()}
            </p>
            <table border="1" style="width: 100%; border-collapse: collapse; margin-top: 20px;">
              <tr style="background-color: #f0f0f0;">
                <th style="padding: 10px; text-align: center;">Serial</th>
                <th style="padding: 10px; text-align: center;">Roll</th>
                <th style="padding: 10px;">Name</th>
                <th style="padding: 10px; text-align: center;">Present</th>
                <th style="padding: 10px; text-align: center;">Absent</th>
                <th style="padding: 10px; text-align: center;">Sick Leave</th>
                <th style="padding: 10px; text-align: center;">Percentage</th>
              </tr>
              ${tableRows}
            </table>
          </body>
        </html>
      `;

      const { uri } = await Print.printToFileAsync({ html });
      await Sharing.shareAsync(uri);
    } catch (error) {
      Alert.alert('Error', 'Failed to generate PDF: ' + error.message);
    } finally {
      setGenerating(false);
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={[styles.container, styles.loadingContainer]}>
        <ActivityIndicator size="large" color="#007AFF" />
      </SafeAreaView>
    );
  }

  if (!course || !user) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Generate Report</Text>
        </View>
        <View style={[styles.content, styles.emptyContainer]}>
          <Text style={styles.emptyText}>Failed to load data</Text>
        </View>
      </SafeAreaView>
    );
  }

  const totalClasses = course.attendanceDates.length;

  const renderStudent = ({ item, index }) => {
    const { present, absent, sickLeave, percentage } = calculateAttendance(item);
    return (
      <View style={styles.studentRow}>
        <Text style={styles.studentIndex}>#{index + 1}</Text>
        <Text style={styles.studentDetails}>{item.roll} - {item.name}</Text>
        <Text style={styles.attendanceStats}>
          Present: {present} | Absent: {absent} | Sick: {sickLeave} | {percentage}%
        </Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Generate Report</Text>
        <Text style={styles.headerSubtitle}>{course.courseCode} - {course.courseName}</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.infoCard}>
          <Text style={styles.infoLabel}>Course Details</Text>
          <Text style={styles.infoValue}>{course.courseCode}</Text>
          <Text style={styles.infoValue}>{course.courseName}</Text>
          <Text style={[styles.infoLabel, { marginTop: 8 }]}>Session & Semester</Text>
          <Text style={styles.infoValue}>{course.session} • {course.semester}</Text>
          <View style={styles.statGrid}>
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>{course.students.length}</Text>
              <Text style={styles.statLabel}>Students</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>{totalClasses}</Text>
              <Text style={styles.statLabel}>Classes</Text>
            </View>
          </View>
        </View>

        {totalClasses === 0 ? (
          <View style={[styles.emptyContainer, { flex: 0.5 }]}>
            <Text style={styles.emptyIcon}>📊</Text>
            <Text style={styles.emptyText}>No attendance records yet.{'\n'}Take attendance to generate reports.</Text>
          </View>
        ) : (
          <FlatList
            data={course.students}
            renderItem={renderStudent}
            keyExtractor={item => item.roll}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.pdfButton}
          onPress={generatePDF}
          disabled={generating || totalClasses === 0}
          activeOpacity={0.8}
        >
          <Text style={styles.pdfButtonText}>{generating ? 'Generating...' : '📄 Generate PDF'}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.cancelButton}
          onPress={() => navigation.goBack()}
          disabled={generating}
          activeOpacity={0.8}
        >
          <Text style={styles.cancelButtonText}>Back</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default GenerateReportScreen;