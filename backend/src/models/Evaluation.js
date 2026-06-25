const mongoose = require('mongoose');
const { EVALUATION_GRADES } = require('../config/constants');

const evaluationSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    teacher: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    circle: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'QuranCircle',
      required: true,
    },
    type: {
      type: String,
      enum: ['memorization', 'revision', 'tajweed', 'general'],
      required: true,
    },
    grade: {
      type: String,
      enum: Object.values(EVALUATION_GRADES),
      required: true,
    },
    score: {
      type: Number,
      min: 0,
      max: 100,
    },
    surahName: String,
    fromAyah: Number,
    toAyah: Number,
    mistakes: {
      type: Number,
      default: 0,
      min: 0,
    },
    feedback: {
      type: String,
      trim: true,
      maxlength: [1000, 'Feedback cannot exceed 1000 characters'],
    },
    date: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

evaluationSchema.index({ student: 1, date: -1 });
evaluationSchema.index({ circle: 1, date: -1 });

module.exports = mongoose.model('Evaluation', evaluationSchema);
