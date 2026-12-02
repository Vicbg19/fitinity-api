const express = require('express');
const postController = require('../controllers/post.controller');
const likeController = require('../controllers/like.controller');
const commentController = require('../controllers/comment.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const upload = require('../middlewares/upload.middleware');

const router = express.Router();

// Publicações
router.get('/', postController.list);
router.get('/:id', postController.getById);
router.post('/', authMiddleware, upload.single('image'), postController.create);
router.patch('/:id', authMiddleware, upload.single('image'), postController.update);
router.delete('/:id', authMiddleware, postController.remove);

// Curtidas
router.post('/:id/likes', authMiddleware, likeController.likePost);
router.delete('/:id/likes', authMiddleware, likeController.unlikePost);

// Comentários do post
router.post('/:id/comments', authMiddleware, commentController.create);
router.get('/:id/comments', commentController.listByPost);

module.exports = router;
