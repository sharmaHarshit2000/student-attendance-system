import { Document, Schema, model } from 'mongoose';

export interface IStudent extends Document {
  name: string;
  rollNo: string;
  isPresent: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const studentSchema = new Schema<IStudent>(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
    },
    rollNo: {
      type: String,
      required: [true, 'Roll number is required'],
      unique: true,
      trim: true,
    },
    isPresent: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

export default model<IStudent>('Student', studentSchema);
