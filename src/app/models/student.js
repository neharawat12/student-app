import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema({
  studentId: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  course: { type: String, required: true },
  fee: { type: Number, required: true },
  location: { type: String, required: true },
  phone: { type: Number, required: true }
});

export default mongoose.models.Student || mongoose.model('Student', studentSchema);