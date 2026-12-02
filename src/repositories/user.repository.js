const pool = require('../config/database');

async function findByEmail(email) {
  const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
  return rows[0];
}

async function findById(id) {
  const [rows] = await pool.query(
    'SELECT id, name, email, avatar_url, created_at FROM users WHERE id = ?',
    [id]
  );
  return rows[0];
}

async function create({ name, email, passwordHash }) {
  const [result] = await pool.query(
    'INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)',
    [name, email, passwordHash]
  );
  return { id: result.insertId, name, email };
}

async function updateProfile(id, { name, email }) {
  await pool.query(
    'UPDATE users SET name = COALESCE(?, name), email = COALESCE(?, email) WHERE id = ?',
    [name ?? null, email ?? null, id]
  );
  return findById(id);
}

async function updateAvatar(id, avatarUrl) {
  await pool.query('UPDATE users SET avatar_url = ? WHERE id = ?', [avatarUrl, id]);
  return findById(id);
}

module.exports = { findByEmail, findById, create, updateProfile, updateAvatar };
