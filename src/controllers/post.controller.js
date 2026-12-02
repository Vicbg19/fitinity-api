const postRepository = require('../repositories/post.repository');

async function create(req, res) {
  try {
    const { content } = req.body;
    const imageUrl = req.file ? `/uploads/${req.file.filename}` : req.body.image_url || null;

    if (!content || !content.trim()) {
      return res.status(400).json({ error: 'O conteúdo da publicação é obrigatório.' });
    }

    const post = await postRepository.create({
      userId: req.user.id,
      content: content.trim(),
      imageUrl,
    });

    return res.status(201).json(post);
  } catch (err) {
    return res.status(500).json({ error: 'Erro ao criar publicação.' });
  }
}

async function list(req, res) {
  try {
    const posts = await postRepository.findAll();
    return res.status(200).json(posts);
  } catch (err) {
    return res.status(500).json({ error: 'Erro ao listar publicações.' });
  }
}

async function getById(req, res) {
  try {
    const post = await postRepository.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ error: 'Publicação não encontrada.' });
    }
    return res.status(200).json(post);
  } catch (err) {
    return res.status(500).json({ error: 'Erro ao buscar publicação.' });
  }
}

async function update(req, res) {
  try {
    const post = await postRepository.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ error: 'Publicação não encontrada.' });
    }

    if (post.user_id !== req.user.id) {
      return res.status(403).json({ error: 'Você não tem permissão para editar esta publicação.' });
    }

    const { content } = req.body;
    const imageUrl = req.file ? `/uploads/${req.file.filename}` : req.body.image_url;

    if (content !== undefined && !content.trim()) {
      return res.status(400).json({ error: 'O conteúdo não pode ficar vazio.' });
    }

    const updatedPost = await postRepository.update(req.params.id, {
      content: content ? content.trim() : undefined,
      imageUrl,
    });

    return res.status(200).json(updatedPost);
  } catch (err) {
    return res.status(500).json({ error: 'Erro ao atualizar publicação.' });
  }
}

async function remove(req, res) {
  try {
    const post = await postRepository.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ error: 'Publicação não encontrada.' });
    }

    if (post.user_id !== req.user.id) {
      return res.status(403).json({ error: 'Você não tem permissão para excluir esta publicação.' });
    }

    await postRepository.remove(req.params.id);
    return res.status(204).send();
  } catch (err) {
    return res.status(500).json({ error: 'Erro ao excluir publicação.' });
  }
}

module.exports = { create, list, getById, update, remove };
