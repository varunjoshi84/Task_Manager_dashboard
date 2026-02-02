import express from 'express';
import { protect } from '../middleware/auth.js';
import { getMe, updateMe } from '../controllers/userController.js';

const router = express.Router();

router.use(protect);
router.get('/', getMe);
router.put('/', updateMe);

export default router;
