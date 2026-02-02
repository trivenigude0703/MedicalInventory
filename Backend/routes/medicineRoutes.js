const express = require('express');
const router = express.Router();
const { getMedicines, addMedicine, updateMedicine, deleteMedicine, updateStock } = require('../controllers/medicineController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').get(protect, getMedicines).post(protect, addMedicine);
router.route('/:id').put(protect, updateMedicine).delete(protect, deleteMedicine);
router.route('/stock/:id').patch(protect, updateStock);

module.exports = router;
