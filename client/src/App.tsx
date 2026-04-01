import { useState, useEffect } from 'react';
import api from './lib/axios';
import AddStudentForm from './components/AddStudentForm';
import StudentList from './components/StudentList';
import AttendanceSummary from './components/AttendanceSummary';
import type { Student } from './types';

function App() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async (): Promise<void> => {
    try {
      const res = await api.get<Student[]>('/api/students');
      setStudents(res.data);
    } catch {
      setError('Failed to load students. Make sure the server is running.');
    } finally {
      setLoading(false);
    }
  };

  const handleStudentAdded = (newStudent: Student): void => {
    setStudents((prev) => [...prev, newStudent]);
  };

  const handleAttendanceToggle = (updated: Student): void => {
    setStudents((prev) => prev.map((s) => (s._id === updated._id ? updated : s)));
  };

  const handleStudentDeleted = (id: string): void => {
    setStudents((prev) => prev.filter((s) => s._id !== id));
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Student Attendance System</h1>
      </header>

      <main className="app-main">
        {error && <div className="error-banner">{error}</div>}

        <AttendanceSummary students={students} />

        <AddStudentForm onStudentAdded={handleStudentAdded} />

        {loading ? (
          <p className="loading">Loading students...</p>
        ) : (
          <StudentList
            students={students}
            onAttendanceToggle={handleAttendanceToggle}
            onStudentDeleted={handleStudentDeleted}
          />
        )}
      </main>
    </div>
  );
}

export default App;
