const mongoose = require('mongoose');
const { QURAN } = require('../config/constants');

const quranProgressSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    currentSurah: {
      type: Number,
      default: 1,
      min: 1,
      max: QURAN.TOTAL_SURAHS,
    },
    currentPage: {
      type: Number,
      default: 1,
      min: 1,
      max: QURAN.TOTAL_PAGES,
    },
    currentJuz: {
      type: Number,
      default: 1,
      min: 1,
      max: QURAN.TOTAL_JUZ,
    },
    memorizedPages: [
      {
        type: Number,
        min: 1,
        max: QURAN.TOTAL_PAGES,
      },
    ],
    revisedPages: [
      {
        type: Number,
        min: 1,
        max: QURAN.TOTAL_PAGES,
      },
    ],
    completionPercentage: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    totalMemorizedPages: {
      type: Number,
      default: 0,
    },
    totalRevisedPages: {
      type: Number,
      default: 0,
    },
    lastUpdated: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

quranProgressSchema.pre('save', function (next) {
  this.totalMemorizedPages = this.memorizedPages.length;
  this.totalRevisedPages = this.revisedPages.length;
  this.completionPercentage = parseFloat(
    ((this.memorizedPages.length / QURAN.TOTAL_PAGES) * 100).toFixed(2)
  );
  this.lastUpdated = new Date();
  next();
});

module.exports = mongoose.model('QuranProgress', quranProgressSchema);
