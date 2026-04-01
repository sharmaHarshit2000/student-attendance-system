import type { Student } from '../types';

interface Props {
  students: Student[];
}

function AttendanceSummary({ students }: Props) {
  const total = students.length;
  const present = students.filter((s) => s.isPresent).length;
  const absent = total - present;

  return (
    <div className="summary">
      <div className="summary-card total">
        <span className="summary-count">{total}</span>
        <span className="summary-label">Total</span>
      </div>
      <div className="summary-card present">
        <span className="summary-count">{present}</span>
        <span className="summary-label">Present</span>
      </div>
      <div className="summary-card absent">
        <span className="summary-count">{absent}</span>
        <span className="summary-label">Absent</span>
      </div>
    </div>
  );
}

export default AttendanceSummary;
