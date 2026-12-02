const commentRepository = require('../repositories/comment.repository');
const postRepository = require('../repositories/post.repository');

async function create(req, res) {
  try {
    const postId = req.params.id;
    const { content } = req.body;

    if (!content || !content.trim()) {
      return res.status(400).json({ error: 'O conteúdo do comentário é obrigatório.' });
    }

    const post = await postRepository.findById(postId);
    if (!post) return res.status(404).json({ error: 'Publicação não encontrada.' });

    const comment = await commentRepository.create({
      userId: req.user.id,
      postId,
      content: content.trim(),
    });

    return res.status(201).json(comment);
  } catch (err) {
    return res.status(500).json({ error: 'Erro ao criar comentário.' });
  }
}

async function listByPost(req, res) {
  try {
    const post = await postRepository.findById(req.params.id);
    if (!post) return res.status(404).json({ error: 'Publicação não encontrada.' });

    const comments = await commentRepository.findByPost(req.params.id);
    return res.status(200).json(comments);
  } catch (err) {
    return res.status(500).json({ error: 'Erro ao listar comentários.' });
  }
}

async function update(req, res) {
  try {
    const { content } = req.body;
    if (!content || !content.trim()) {
      return res.status(400).json({ error: 'O conteúdo do comentário é obrigatório.' });
    }

    const comment = await commentRepository.findById(req.params.id);
    if (!comment) return res.status(404).json({ error: 'Comentário não encontrado.' });

    if (comment.user_id !== req.user.id) {
      return res.status(403).json({ error: 'Você não tem permissão para editar este comentário.' });
    }

    const updated = await commentRepository.update(req.params.id, content.trim());
    return res.status(200).json(updated);
  } catch (err) {
    return res.status(500).json({ error: 'Erro ao atualizar comentário.' });
  }
}

async function remove(req, res) {
  try {
    const comment = await commentRepository.findById(req.params.id);
    if (!comment) return res.status(404).json({ error: 'Comentário não encontrado.' });

    if (comment.user_id !== req.user.id) {
      return res.status(403).json({ error: 'Você não tem permissão para excluir este comentário.' });
    }

    await commentRepository.remove(req.params.id);
    return res.status(204).send();
  } catch (err) {
    return res.status(500).json({ error: 'Erro ao excluir comentário.' });
  }
}

module.exports = { create, listByPost, update, remove };
