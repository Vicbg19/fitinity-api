const fs = require('fs');
const path = require('path');
const userRepository = require('../repositories/user.repository');

function removeLocalFile(avatarUrl) {
  if (!avatarUrl) return;
  const filename = path.basename(avatarUrl);
  const filePath = path.resolve(__dirname, '..', '..', 'uploads', filename);
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
  }
}

async function getProfile(req, res) {
  try {
    const user = await userRepository.findById(req.user.id);
    if (!user) return res.status(404).json({ error: 'Usuário não encontrado.' });
    return res.status(200).json(user);
  } catch (err) {
    return res.status(500).json({ error: 'Erro ao consultar perfil.' });
  }
}

async function updateProfile(req, res) {
  try {
    const { name, email } = req.body;

    if (email) {
      const existing = await userRepository.findByEmail(email);
      if (existing && existing.id !== req.user.id) {
        return res.status(409).json({ error: 'Este e-mail já está em uso.' });
      }
    }

    const updated = await userRepository.updateProfile(req.user.id, { name, email });
    return res.status(200).json(updated);
  } catch (err) {
    return res.status(500).json({ error: 'Erro ao atualizar perfil.' });
  }
}

async function uploadAvatar(req, res) {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'Nenhuma imagem foi enviada.' });
    }

    const currentUser = await userRepository.findById(req.user.id);
    if (currentUser && currentUser.avatar_url) {
      removeLocalFile(currentUser.avatar_url);
    }

    const avatarUrl = `/uploads/${req.file.filename}`;
    const updatedUser = await userRepository.updateAvatar(req.user.id, avatarUrl);

    return res.status(200).json({
      message: 'Foto de perfil atualizada com sucesso.',
      avatar_url: updatedUser.avatar_url,
      user: updatedUser,
    });
  } catch (err) {
    return res.status(500).json({ error: 'Erro ao salvar foto de perfil.' });
  }
}

async function deleteAvatar(req, res) {
  try {
    const currentUser = await userRepository.findById(req.user.id);
    if (!currentUser || !currentUser.avatar_url) {
      return res.status(404).json({ error: 'Usuário não possui foto de perfil.' });
    }

    removeLocalFile(currentUser.avatar_url);
    await userRepository.updateAvatar(req.user.id, null);

    return res.status(204).send();
  } catch (err) {
    return res.status(500).json({ error: 'Erro ao excluir foto de perfil.' });
  }
}

module.exports = { getProfile, updateProfile, uploadAvatar, deleteAvatar };
