import pool from './db.js';

async function createReview(user_id, fighter_id, comment) {
  const result = await pool.query(
    'INSERT INTO reviews (user_id, fighter_id, comment) VALUES ($1, $2, $3) RETURNING *',
    [user_id, fighter_id, comment]
  );
  return result.rows[0];
}

async function getAllReviews() {
  const result = await pool.query('SELECT * FROM reviews');
  return result.rows;
}

export { createReview, getAllReviews };