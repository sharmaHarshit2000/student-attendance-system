import { useState, type FormEvent, type ChangeEvent } from 'react';
import { isAxiosError } from 'axios';
import api from '../lib/axios';
import type { Student } from '../types';

interface Props {
  onStudentAdded: (student: Student) => void;
}

function AddStudentForm({ onStudentAdded }: Props) {
  const [name, setName] = useState<string>('');
  const [rollNo, setRollNo] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    setError('');

    if (!name.trim() || !rollNo.trim()) {
      setError('Name and Roll No are required.');
      return;
    }

    setLoading(true);
    try {
      const res = await api.post<Student>('/api/students', {
        name: name.trim(),
        rollNo: rollNo.trim(),
      });
      onStudentAdded(res.data);
      setName('');
      setRollNo('');
    } catch (err) {
      if (isAxiosError(err)) {
        setError(err.response?.data?.message ?? 'Failed to add student.');
      } else {
        setError('Failed to add student.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>Add Student</h2>
      <form onSubmit={handleSubmit} className="add-form">
        <div className="form-group">
          <label htmlFor="name">Student Name</label>
          <input
            id="name"
            type="text"
            placeholder="e.g. Rahul"
            value={name}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setName(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label htmlFor="rollNo">Roll No</label>
          <input
            id="rollNo"
            type="text"
            placeholder="e.g. 101"
            value={rollNo}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setRollNo(e.target.value)}
          />
        </div>
        {error && <p className="error">{error}</p>}
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Adding...' : 'Add Student'}
        </button>
      </form>
    </div>
  );
}

export default AddStudentForm;
