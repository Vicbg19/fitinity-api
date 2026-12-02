const express = require('express');
const commentController = require('../controllers/comment.controller');
const authMiddleware = require('../middlewares/auth.middleware');

const router = express.Router();

router.patch('/:id', authMiddleware, commentController.update);
router.delete('/:id', authMiddleware, commentController.remove);

module.exports = router;
