import { Router } from 'express'
import { createReview,
    getAllReviews
 } from '../controllers/reviewController.js'
 import { requireAuth } from '../middleware/auth.js'

const router = Router()

router.post('/', requireAuth, createReview)
router.get('/', getAllReviews)

export default router