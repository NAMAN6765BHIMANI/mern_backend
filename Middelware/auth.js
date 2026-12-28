const jwt = require("jsonwebtoken");

const JWT_SECRET =
  process.env.JWT_SECRET || "dev-service-request-jwt-secret-change-in-prod";

if (
  process.env.NODE_ENV === "production" &&
  !process.env.JWT_SECRET
) {
  console.warn(
    "WARNING: JWT_SECRET environment variable is not set in production."
  );
}

function authMiddlwar(req, res, next) {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res
        .status(401)
        .json({ error: true, message: "Unauthorized: missing token" });
    }
    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    return next();
  } catch (err) {
    return res
      .status(401)
      .json({ error: true, message: "Unauthorized: invalid or expired token" });
  }
}

function requireRole(...allowedRoles) {
  return (req, res, next) => {
    const userRole = req.user?.role;
    if (!userRole || !allowedRoles.includes(userRole)) {
      return res.status(403).json({
        error: true,
        message: `Forbidden: requires ${allowedRoles.join(" or ")} role`,
      });
    }
    return next();
  };
}

module.exports = { authMiddlwar, requireRole, JWT_SECRET };
