const likeRepository = require('../repositories/like.repository');
const postRepository = require('../repositories/post.repository');

async function likePost(req, res) {
  try {
    const postId = req.params.id;
    const post = await postRepository.findById(postId);
    if (!post) return res.status(404).json({ error: 'Publicação não encontrada.' });

    await likeRepository.addLike(req.user.id, postId);
    const totalLikes = await likeRepository.countByPost(postId);

    return res.status(201).json({ message: 'Publicação curtida.', totalLikes });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'Você já curtiu esta publicação.' });
    }
    return res.status(500).json({ error: 'Erro ao curtir publicação.' });
  }
}

async function unlikePost(req, res) {
  try {
    const postId = req.params.id;
    const removed = await likeRepository.removeLike(req.user.id, postId);

    if (!removed) {
      return res.status(404).json({ error: 'Curtida não encontrada para esta publicação.' });
    }

    const totalLikes = await likeRepository.countByPost(postId);
    return res.status(200).json({ message: 'Curtida removida.', totalLikes });
  } catch (err) {
    return res.status(500).json({ error: 'Erro ao remover curtida.' });
  }
}

module.exports = { likePost, unlikePost };
