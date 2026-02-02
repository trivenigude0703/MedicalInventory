const mongoose = require('mongoose');

const logSchema = new mongoose.Schema({
    action: { type: String, required: true }, // e.g., 'Medicine Added', 'Stock Updated'
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    details: { type: String },
    timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Log', logSchema);
