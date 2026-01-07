import express from 'express';
import {
     getTodaysTotalTransaction, 
     getTransactions,
     hourlySuccessAmountController ,
     getTransactionByIdController
    } from "../controllers/transaction.controller.js";
    
const router = express.Router();
import authMiddleware from "../middlewares/auth.middleware.js"

router.use(authMiddleware)
.get('/todays', getTodaysTotalTransaction )
.get("/", getTransactions)
.get("/chart", hourlySuccessAmountController)
.get("/:id",  getTransactionByIdController)

export default router;
