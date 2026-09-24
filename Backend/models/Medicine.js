const mongoose = require('mongoose');

const medicineSchema = new mongoose.Schema({
    name: { type: String, required: true },
    brand: { type: String, required: true },
    category: { type: String, required: true },
    batchNumber: { type: String, required: true },
    expiryDate: { type: Date, required: true },
    quantity: { type: Number, required: true },
    unitPrice: { type: Number, required: true },
    description: { type: String },
    supplier: { type: String }, // supplier name or ObjectId ref
    image: { type: String }, // base64 or URL
}, { timestamps: true });

module.exports = mongoose.model('Medicine', medicineSchema);
