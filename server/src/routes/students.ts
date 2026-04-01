import { Router, Request, Response } from 'express';
import Student from '../models/Student';

const router = Router();

// GET /api/students
router.get('/', async (_req: Request, res: Response): Promise<void> => {
  try {
    const students = await Student.find().sort({ createdAt: 1 });
    res.json(students);
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/students
router.post('/', async (req: Request, res: Response): Promise<void> => {
  const { name, rollNo } = req.body as { name: string; rollNo: string };

  if (!name?.trim() || !rollNo?.trim()) {
    res.status(400).json({ message: 'Name and Roll No are required' });
    return;
  }

  try {
    const existing = await Student.findOne({ rollNo: rollNo.trim() });
    if (existing) {
      res.status(409).json({ message: 'Roll No already exists' });
      return;
    }

    const student = new Student({ name: name.trim(), rollNo: rollNo.trim() });
    const saved = await student.save();
    res.status(201).json(saved);
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
});

// PUT /api/students/:id/attendance
router.put('/:id/attendance', async (req: Request, res: Response): Promise<void> => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      res.status(404).json({ message: 'Student not found' });
      return;
    }

    student.isPresent =
      req.body.isPresent !== undefined ? req.body.isPresent : !student.isPresent;
    const updated = await student.save();
    res.json(updated);
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
});

// DELETE /api/students/:id
router.delete('/:id', async (req: Request, res: Response): Promise<void> => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) {
      res.status(404).json({ message: 'Student not found' });
      return;
    }
    res.json({ message: 'Student deleted' });
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
