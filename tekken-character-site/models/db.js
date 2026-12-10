import pg from 'pg';
export const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
});

await pool.query(`CREATE TABLE IF NOT EXISTS fighters (
id SERIAL PRIMARY KEY,
name TEXT NOT NULL,
fighting_style TEXT NOT NULL,
country TEXT NOT NULL,
description VARCHAR(500) NOT NULL,
image_url TEXT
)`);

await pool.query(`CREATE TABLE IF NOT EXISTS users (
id SERIAL PRIMARY KEY,
username TEXT NOT NULL UNIQUE,
password_hash TEXT NOT NULL
)`);

await pool.query(`CREATE TABLE IF NOT EXISTS reviews (
id SERIAL PRIMARY KEY,
user_id INT NOT NULL REFERENCES users(id),
fighter_id INT NOT NULL REFERENCES fighters(id),
comment TEXT
)`);

export default pool;