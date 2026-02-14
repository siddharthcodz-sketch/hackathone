// backend/routes/entries.js
const express = require('express');
const multer = require('multer');
const path = require('path');
const Entry = require('../models/Entry');

const router = express.Router();

// --- Image upload setup (saves files to backend/uploads/) ---
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const filename = Date.now() + '-' + Math.round(Math.random() * 1e9) + ext;
    cb(null, filename);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB max
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png|webp/;
    const extOk = allowed.test(path.extname(file.originalname).toLowerCase());
    const mimeOk = allowed.test(file.mimetype);
    if (extOk && mimeOk) {
      cb(null, true);
    } else {
      cb(new Error('Only .jpg, .jpeg, .png, .webp files allowed'));
    }
  }
});

// GET /api/entries → all APPROVED (verified) places for the map
router.get('/', async (req, res) => {
  try {
    const entries = await Entry.find({ verified: true })
      .select('name lat lng year era desc imageUrl _id') // only needed fields
      .sort({ createdAt: -1 })
      .lean(); // faster

    res.json(entries);
  } catch (err) {
    console.error('GET /entries error:', err);
    res.status(500).json({ success: false, error: 'Server error' });
  }
});

// GET /api/entries/:id → single place details
router.get('/:id', async (req, res) => {
  try {
    const entry = await Entry.findById(req.params.id)
      .select('name lat lng year era desc imageUrl verified createdAt _id')
      .lean();

    if (!entry) {
      return res.status(404).json({ success: false, error: 'Place not found' });
    }

    res.json(entry);
  } catch (err) {
    console.error('GET /entries/:id error:', err);
    res.status(500).json({ success: false, error: 'Server error' });
  }
});

// POST /api/entries → submit new contribution (with optional image)
router.post('/', upload.single('image'), async (req, res) => {
  try {
    const { name, lat, lng, year, desc, era } = req.body;

    // Basic validation
    if (!name || !lat || !lng || !year || !desc) {
      return res.status(400).json({ success: false, error: 'Missing required fields' });
    }

    const newEntry = new Entry({
      name: name.trim(),
      lat: parseFloat(lat),
      lng: parseFloat(lng),
      year: year.trim(),
      era: (era || 'other').toLowerCase(),
      desc: desc.trim(),
      imageUrl: req.file ? `/uploads/${req.file.filename}` : null,
      // verified: false by default → admin/historian approves later
    });

    await newEntry.save();

    res.status(201).json({
      success: true,
      message: 'Contribution submitted! It will be reviewed and appear soon.',
      entryId: newEntry._id
    });
  } catch (err) {
    console.error('POST /entries error:', err);
    res.status(500).json({ success: false, error: err.message || 'Server error' });
  }
});

module.exports = router;