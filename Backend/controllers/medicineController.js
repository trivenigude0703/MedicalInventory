const Medicine = require('../models/Medicine');

// @desc    Get all medicines
// @route   GET /api/medicines
// @access  Private
const getMedicines = async (req, res) => {
    try {
        const medicines = await Medicine.find().populate('supplier', 'name');
        res.status(200).json(medicines);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Add new medicine
// @route   POST /api/medicines
// @access  Private
const addMedicine = async (req, res) => {
    const { name, brand, category, batchNumber, expiryDate, quantity, unitPrice, supplier, description, image } = req.body;

    if (!name || !batchNumber || !expiryDate || !quantity || !unitPrice) {
        return res.status(400).json({ message: 'Please fill all required fields' });
    }

    try {
        const medicine = await Medicine.create({
            name, brand, category, batchNumber, expiryDate, quantity, unitPrice, supplier, description, image
        });
        res.status(201).json(medicine);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update medicine
// @route   PUT /api/medicines/:id
// @access  Private
const updateMedicine = async (req, res) => {
    try {
        const medicine = await Medicine.findById(req.params.id);
        if (!medicine) {
            return res.status(404).json({ message: 'Medicine not found' });
        }
        const updatedMedicine = await Medicine.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.status(200).json(updatedMedicine);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete medicine
// @route   DELETE /api/medicines/:id
// @access  Private
const deleteMedicine = async (req, res) => {
    try {
        const medicine = await Medicine.findById(req.params.id);
        if (!medicine) {
            return res.status(404).json({ message: 'Medicine not found' });
        }
        await medicine.deleteOne();
        res.status(200).json({ message: 'Medicine removed' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateStock = async (req, res) => {
    const { id } = req.params;
    const { action, quantity } = req.body;

    try {
        const medicine = await Medicine.findById(id);
        if (!medicine) {
            return res.status(404).json({ message: 'Medicine not found' });
        }

        const adjustment = parseInt(quantity);
        if (action === 'Add Stock (+)') {
            medicine.quantity += adjustment;
        } else if (action === 'Remove Stock (-)') {
            medicine.quantity = Math.max(0, medicine.quantity - adjustment);
        }

        await medicine.save();
        res.status(200).json(medicine);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getMedicines, addMedicine, updateMedicine, deleteMedicine, updateStock };
