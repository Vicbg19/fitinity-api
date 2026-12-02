const pool = require('../config/database');

async function addLike(userId, postId) {
  await pool.query(
    'INSERT INTO likes (user_id, post_id) VALUES (?, ?)',
    [userId, postId]
  );
}

async function removeLike(userId, postId) {
  const [result] = await pool.query(
    'DELETE FROM likes WHERE user_id = ? AND post_id = ?',
    [userId, postId]
  );
  return result.affectedRows > 0;
}

async function countByPost(postId) {
  const [rows] = await pool.query(
    'SELECT COUNT(*) AS total FROM likes WHERE post_id = ?',
    [postId]
  );
  return rows[0].total;
}

module.exports = { addLike, removeLike, countByPost };
