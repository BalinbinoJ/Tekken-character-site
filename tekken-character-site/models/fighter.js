import pool from './db.js';

async function createFighter(name, fighting_style, country, description, image_url) {
  const result = await pool.query(
    'INSERT INTO fighters (name, fighting_style, country, description, image_url) VALUES ($1, $2, $3, $4, $5) RETURNING *',
    [name, fighting_style, country, description, image_url]
  );
  return result.rows[0];
}

async function getAllFighters() {
  const result = await pool.query('SELECT * FROM fighters');
  return result.rows;
}

async function getFighterById(id) {
  const result = await pool.query('SELECT * FROM fighters WHERE id = $1', [id]);
  return result.rows[0];
}

async function getFightersByFightingStyle(fighting_style) {
  const result = await pool.query('SELECT * FROM fighters WHERE fighting_style ILIKE $1', [`%${fighting_style}%`]);
  return result.rows;
}

async function getFightersByCountry(country) {
  const result = await pool.query('SELECT * FROM fighters WHERE country ILIKE $1', [`%${country}%`]);
  return result.rows;
}

async function getFightersByFightingStyleAndCountry(fighting_style, country) {
  const result = await pool.query(
    'SELECT * FROM fighters WHERE fighting_style ILIKE $1 AND country ILIKE $2',
    [`%${fighting_style}%`, `%${country}%`]
  );
  return result.rows;
}

async function updateFighter(id, name, fighting_style, country, description, image_url) {
  const result = await pool.query(
    'UPDATE fighters SET name = $1, fighting_style = $2, country = $3, description = $4, image_url = $5 WHERE id = $6 RETURNING *',
    [name, fighting_style, country, description, image_url, id]
  );
  return result.rows[0];
}

async function deleteFighter(id) {
  const result = await pool.query('DELETE FROM fighters WHERE id = $1 RETURNING *', [id]);
  return result.rows[0];
}

export { createFighter, getAllFighters, getFighterById, getFightersByFightingStyle, getFightersByCountry, getFightersByFightingStyleAndCountry, updateFighter, deleteFighter };