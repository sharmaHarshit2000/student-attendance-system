import api from '../lib/axios';
import type { Student } from '../types';
import AttendanceToggle from './AttendanceToggle';

interface Props {
  students: Student[];
  onAttendanceToggle: (updated: Student) => void;
  onStudentDeleted: (id: string) => void;
}

function StudentList({ students, onAttendanceToggle, onStudentDeleted }: Props) {
  const handleDelete = async (id: string): Promise<void> => {
    try {
      await api.delete(`/api/students/${id}`);
      onStudentDeleted(id);
    } catch (err) {
      console.error('Failed to delete student', err);
    }
  };

  if (students.length === 0) {
    return (
      <div className="card">
        <p className="empty-msg">No students added yet. Add one above!</p>
      </div>
    );
  }

  return (
    <div className="card">
      <h2>Students List</h2>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Roll No</th>
              <th>Student Name</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student, index) => (
              <tr key={student._id} className={student.isPresent ? 'row-present' : 'row-absent'}>
                <td>{index + 1}</td>
                <td>{student.rollNo}</td>
                <td>{student.name}</td>
                <td>
                  <span className={`badge ${student.isPresent ? 'badge-present' : 'badge-absent'}`}>
                    {student.isPresent ? 'Present' : 'Absent'}
                  </span>
                </td>
                <td className="actions">
                  <AttendanceToggle student={student} onToggle={onAttendanceToggle} />
                  <button
                    className="btn btn-delete"
                    onClick={() => handleDelete(student._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default StudentList;
