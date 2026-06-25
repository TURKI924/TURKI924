const mongoose = require('mongoose');
const { TASK_STATUS, QURAN } = require('../config/constants');

const memorizationRecordSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    circle: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'QuranCircle',
      required: true,
    },
    assignedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    surahNumber: {
      type: Number,
      required: true,
      min: 1,
      max: QURAN.TOTAL_SURAHS,
    },
    surahName: {
      type: String,
      required: true,
    },
    fromAyah: {
      type: Number,
      required: true,
      min: 1,
    },
    toAyah: {
      type: Number,
      required: true,
      min: 1,
    },
    fromPage: {
      type: Number,
      min: 1,
      max: QURAN.TOTAL_PAGES,
    },
    toPage: {
      type: Number,
      min: 1,
      max: QURAN.TOTAL_PAGES,
    },
    juz: {
      type: Number,
      min: 1,
      max: QURAN.TOTAL_JUZ,
    },
    dueDate: {
      type: Date,
      required: true,
    },
    status: {
      type: String,
      enum: Object.values(TASK_STATUS),
      default: TASK_STATUS.PENDING,
    },
    completedAt: Date,
    notes: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

memorizationRecordSchema.index({ student: 1, status: 1 });
memorizationRecordSchema.index({ circle: 1, dueDate: 1 });

module.exports = mongoose.model('MemorizationRecord', memorizationRecordSchema);
