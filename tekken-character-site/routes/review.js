import { Router } from 'express';
import { createReview,
    getAllReviews
 } from '../controllers/reviewController.js'
 import { requireAuth } from '../middleware/auth.js'

const router = Router();

router.get('/', getAllReviews);
router.post('/', requireAuth, createReview);

export default router