import { createReview, getAllReviews } from '../models/review.js';

function createHttpError(statusCode, message) {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
}

async function createReviewController(req, res, next) {
  try {
    const { user_id, fighter_id, comment } = req.body;
    if (!user_id || !fighter_id || !comment) {
      return next(createHttpError(400, 'All fields are required'));
    }
    const review = await createReview(user_id, fighter_id, comment);
    res.status(201).json(review);
  } catch (error) {
    next(error);
  }
}

async function getAllReviewsController(req, res, next) {
  try {
    const reviews = await getAllReviews();
    res.status(200).json(reviews);
  } catch (error) {
    next(error);
  }
}

export { createReviewController, getAllReviewsController };