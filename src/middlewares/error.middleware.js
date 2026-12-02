const multer = require('multer');

function errorMiddleware(err, req, res, next) {
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ error: 'Arquivo muito grande. O limite máximo é 2MB.' });
    }
    return res.status(400).json({ error: `Erro no upload: ${err.message}` });
  }

  if (err) {
    const status = err.status || 500;
    return res.status(status).json({ error: err.message || 'Erro interno do servidor.' });
  }

  return next();
}

module.exports = errorMiddleware;
