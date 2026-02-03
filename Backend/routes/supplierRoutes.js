const express = require('express');
const router = express.Router();
const { getSuppliers, addSupplier, updateSupplier, deleteSupplier } = require('../controllers/supplierController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').get(protect, getSuppliers).post(protect, addSupplier);
router.route('/:id').put(protect, updateSupplier).delete(protect, deleteSupplier);

module.exports = router;
