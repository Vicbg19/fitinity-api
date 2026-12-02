const pool = require('../config/database');

async function create({ userId, content, imageUrl = null }) {
  const [result] = await pool.query(
    'INSERT INTO posts (user_id, content, image_url) VALUES (?, ?, ?)',
    [userId, content, imageUrl]
  );
  return findById(result.insertId);
}

async function findAll() {
  const [rows] = await pool.query(`
    SELECT 
      p.id, p.user_id, p.content, p.image_url, p.created_at, p.updated_at,
      u.name AS author_name, u.avatar_url AS author_avatar
    FROM posts p
    INNER JOIN users u ON u.id = p.user_id
    ORDER BY p.created_at DESC
  `);
  return rows;
}

async function findById(id) {
  const [rows] = await pool.query(`
    SELECT 
      p.id, p.user_id, p.content, p.image_url, p.created_at, p.updated_at,
      u.name AS author_name, u.avatar_url AS author_avatar
    FROM posts p
    INNER JOIN users u ON u.id = p.user_id
    WHERE p.id = ?
  `, [id]);
  return rows[0];
}

async function update(id, { content, imageUrl }) {
  await pool.query(
    'UPDATE posts SET content = COALESCE(?, content), image_url = COALESCE(?, image_url) WHERE id = ?',
    [content ?? null, imageUrl ?? null, id]
  );
  return findById(id);
}

async function remove(id) {
  await pool.query('DELETE FROM posts WHERE id = ?', [id]);
}

module.exports = { create, findAll, findById, update, remove };
