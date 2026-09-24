const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

const corsOptions = {
  origin: [
    'https://medical-inventory-rouge.vercel.app',  // Vercel frontend
    'https://medicalinventory-phvm.onrender.com',  // Render frontend
    'http://localhost:5173',                        // Local dev (Vite)
    'http://localhost:3000',                        // Local dev (CRA)
  ],
  credentials: true,
};

// Middleware
app.use(express.json());
app.use(cors(corsOptions));

// Database Connection
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/medical_inventory')
.then(() => console.log('✅ MongoDB Connected'))
.catch((err) => console.error('❌ MongoDB Connection Error:', err));

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/medicines', require('./routes/medicineRoutes'));
app.use('/api/suppliers', require('./routes/supplierRoutes'));
app.use('/api/orders', require('./routes/orderRoutes'));
app.use('/api/sales', require('./routes/saleRoutes'));
app.use('/api/reports', require('./routes/reportRoutes'));

app.get('/', (req, res) => {
    res.send('Medical Inventory API is Running with 17 Modules...');
});

// Start Server
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});
