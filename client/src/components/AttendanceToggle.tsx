import api from '../lib/axios';
import type { Student } from '../types';

interface Props {
  student: Student;
  onToggle: (updated: Student) => void;
}

function AttendanceToggle({ student, onToggle }: Props) {
  const handleClick = async () => {
    try {
      const res = await api.put<Student>(`/api/students/${student._id}/attendance`, {
        isPresent: !student.isPresent,
      });
      onToggle(res.data);
    } catch (err) {
      console.error('Failed to update attendance', err);
    }
  };

  return (
    <button
      className={`btn ${student.isPresent ? 'btn-absent' : 'btn-present'}`}
      onClick={handleClick}
    >
      Mark {student.isPresent ? 'Absent' : 'Present'}
    </button>
  );
}

export default AttendanceToggle;
