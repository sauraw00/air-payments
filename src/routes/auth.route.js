import express from 'express';
import  {loginMerchant ,getLoggedInMerchantController ,updateCallbackUrlController }  from '../controllers/auth.controller.js';
import authMiddleware from "../middlewares/auth.middleware.js"
const router = express.Router();

router.post('/login', loginMerchant);
router.use(authMiddleware)
.get('/me',getLoggedInMerchantController )
.put("/callback-url", updateCallbackUrlController)

export default router;
