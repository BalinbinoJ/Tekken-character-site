import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { createReview,
    getAllReviews
 } from '../controllers/reviewController.js'
 import { requireAuth } from '../middleware/auth.js'

const router = (
  <Routes>
    <Route path="/" element={<getAllReviews />} />
    <Route path="/" element={<requireAuth />} />
    <Route path="/" element={<createReview />} />
  </Routes>
);

export default router