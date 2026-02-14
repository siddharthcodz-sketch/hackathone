// backend/models/Entry.js
const mongoose = require('mongoose');

const entrySchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Place name is required'],
    trim: true,
    maxlength: [200, 'Name cannot be longer than 200 characters']
  },
  lat: {
    type: Number,
    required: [true, 'Latitude is required'],
    min: [-90, 'Invalid latitude'],
    max: [90, 'Invalid latitude']
  },
  lng: {
    type: Number,
    required: [true, 'Longitude is required'],
    min: [-180, 'Invalid longitude'],
    max: [180, 'Invalid longitude']
  },
  year: {
    type: String,
    required: [true, 'Year / Era is required'],
    trim: true,
    maxlength: [50, 'Year/Era too long']
  },
  era: {
    type: String,
    enum: ['ancient', 'medieval', 'colonial', 'modern', 'other'],
    default: 'other',
    lowercase: true
  },
  desc: {
    type: String,
    required: [true, 'Description is required'],
    trim: true,
    maxlength: [2000, 'Description cannot exceed 2000 characters']
  },
  imageUrl: {
    type: String,
    default: null
  },
  verified: {
    type: Boolean,
    default: false
  },
  contributorId: {    // optional — can store user ID/email later
    type: String,
    default: null
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true   // automatically adds updatedAt too
});

// Create and export the model
module.exports = mongoose.model('Entry', entrySchema);