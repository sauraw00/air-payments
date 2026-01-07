import express from 'express';
import mongoose from 'mongoose';
import morgan from 'morgan';
import dotenv from 'dotenv';
import cors from 'cors';
import transactionRoutes from './routes/transactions.routes.js';
import authRoutes from './routes/auth.route.js';

// ================= LOAD ENV =================
dotenv.config();
import { ENV } from './config/env.js';

const PORT = ENV.PORT;
const MONGODB_URI = ENV.MONGODB_URI;
console.log(MONGODB_URI)

// ================= EXPRESS APP =================
const app = express();

app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// ================= HEALTH CHECK =================
app.get('/health', (req, res) => {
  console.log('👉 Health API hit');
  res.status(200).json({ status: 'OK' });
});

// ================= ROUTES =================
app.use('/api/auth', authRoutes);
app.use('/api/transaction', transactionRoutes);

// ================= MONGODB CONNECTION =================
mongoose
  .connect(MONGODB_URI, {
    autoIndex: false // production best practice
  })
  .then(() => {
    console.log('✅ MongoDB connected');

    // ================= START SERVER =================
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ==> ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('❌ MongoDB connection failed:', error.message);
    process.exit(1);
  });
