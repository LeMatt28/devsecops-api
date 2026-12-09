const jwt = require('jsonwebtoken');

// Middleware pour le tokenn 
function authentificationMiddleware(req, res, next) {

  // recup token dans le header
  const header = req.headers.authorization;
  const token = header && header.split(' ')[1];

  // verif si il y est 
  if (!token) return res.status(401).json({ error: "Token manquant" });

  // verif si il est valide
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
  next();
  } catch (error) {
    return res.status(401).json({ error: "Token invalide" });
  }
}

module.exports = authentificationMiddleware;