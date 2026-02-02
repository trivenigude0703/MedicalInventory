const Sale = require('../models/Sale');
const Medicine = require('../models/Medicine');

// @desc    Get all sales
// @route   GET /api/sales
// @access  Private
const getSales = async (req, res) => {
    try {
        const sales = await Sale.find().populate('soldBy', 'name');
        res.status(200).json(sales);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create new sale (Decrease Stock)
// @route   POST /api/sales
// @access  Private
const createSale = async (req, res) => {
    const { medicines, totalAmount, paymentMethod } = req.body;

    try {
        // Decrease Stock
        for (const item of medicines) {
            const medicine = await Medicine.findById(item.medicine);
            if (medicine) {
                medicine.quantity -= item.quantity;
                await medicine.save();
            }
        }

        const sale = await Sale.create({
            medicines,
            totalAmount,
            paymentMethod,
            soldBy: req.user.id
        });

        res.status(201).json(sale);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getSales, createSale };
