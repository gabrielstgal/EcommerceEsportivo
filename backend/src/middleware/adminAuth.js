module.exports = (req, res, next) => {
  // Verifica se o usuário existe e se o papel é ADMIN
  if (req.user && req.user.role === 'ADMIN') {
    next(); // Permite a continuação para o próximo middleware/controller
  } else {
    // 403 Forbidden - O usuário está autenticado, mas não tem permissão.
    return res.status(403).json({ message: 'Acesso negado. Requer papel de ADMIN.' });
  }
};