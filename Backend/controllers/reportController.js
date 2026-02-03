const Medicine = require('../models/Medicine');
const Supplier = require('../models/Supplier');
const Sale = require('../models/Sale');

// @desc    Get dashboard stats
// @route   GET /api/reports/dashboard
// @access  Private
const getDashboardStats = async (req, res) => {
    try {
        const totalMedicines = await Medicine.countDocuments();
        const totalSuppliers = await Supplier.countDocuments();
        const totalSales = await Sale.countDocuments();
        
        // Low Stock
        const lowStock = await Medicine.countDocuments({ quantity: { $lt: 10 } });

        // Expired or Near Expiry (Simple check)
        const expired = await Medicine.countDocuments({ expiryDate: { $lt: new Date() } });

        res.status(200).json({
            totalMedicines,
            totalSuppliers,
            totalSales,
            lowStock,
            expired
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getDashboardStats };
