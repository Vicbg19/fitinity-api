const pool = require('../config/database');

async function create({ userId, postId, content }) {
  const [result] = await pool.query(
    'INSERT INTO comments (user_id, post_id, content) VALUES (?, ?, ?)',
    [userId, postId, content]
  );
  return findById(result.insertId);
}

async function findByPost(postId) {
  const [rows] = await pool.query(`
    SELECT 
      c.id, c.user_id, c.post_id, c.content, c.created_at, c.updated_at,
      u.name AS author_name, u.avatar_url AS author_avatar
    FROM comments c
    INNER JOIN users u ON u.id = c.user_id
    WHERE c.post_id = ?
    ORDER BY c.created_at ASC
  `, [postId]);
  return rows;
}

async function findById(id) {
  const [rows] = await pool.query('SELECT * FROM comments WHERE id = ?', [id]);
  return rows[0];
}

async function update(id, content) {
  await pool.query('UPDATE comments SET content = ? WHERE id = ?', [content, id]);
  return findById(id);
}

async function remove(id) {
  await pool.query('DELETE FROM comments WHERE id = ?', [id]);
}

module.exports = { create, findByPost, findById, update, remove };
