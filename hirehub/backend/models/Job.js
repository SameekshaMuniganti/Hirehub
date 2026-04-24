const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  company: { type: String, required: true },
  location: { type: String, required: true },
  type: { type: String, enum: ['full-time', 'part-time', 'internship', 'remote', 'contract'], required: true },
  category: {
    type: String,
    enum: ['Engineering', 'Design', 'Marketing', 'Sales', 'Finance', 'HR', 'Operations', 'Other'],
    required: true
  },
  description: { type: String, required: true },
  requirements: [String],
  salaryMin: { type: Number },
  salaryMax: { type: Number },
  skills: [String],
  postedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  isActive: { type: Boolean, default: true },
  applicationCount: { type: Number, default: 0 },
}, { timestamps: true });

jobSchema.index({ title: 'text', company: 'text', description: 'text' });

module.exports = mongoose.model('Job', jobSchema);
