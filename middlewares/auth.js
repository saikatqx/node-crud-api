// middlewares/auth.js
function auth(req, res, next) {
  const authHeader = req.headers["authorization"];

  // Example: Expecting "Bearer <token>"
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Unauthorized - No token provided" });
  }

  const token = authHeader.split(" ")[1];

  // Here you can verify the token or authorization code
  // e.g., compare with env secret, or use jwt.verify if JWT
  if (token !== process.env.API_SECRET) {
    return res.status(403).json({ message: "Forbidden - Invalid token" });
  }

  next(); // ✅ Pass control to next route handler if authorized
}

module.exports = auth;
