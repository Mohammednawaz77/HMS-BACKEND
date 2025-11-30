import jwt from "jsonwebtoken";
import { prisma } from "../server.js";

// roles = [] means route is open to any authenticated user
export const auth = (roles = []) => {
  return async (req, res, next) => {
    try {
      const authHeader = req.headers.authorization;
      if (!authHeader) {
        return res.status(401).json({ message: "No authorization header" });
      }

      const token = authHeader.split(" ")[1];
      if (!token) {
        return res.status(401).json({ message: "Token missing" });
      }

      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      const user = await prisma.user.findUnique({ where: { id: decoded.id }});

      if (!user) {
        return res.status(401).json({ message: "Invalid user" });
      }

      // force password reset check
      if (user.forcePasswordReset) {
        return res
          .status(403)
          .json({ message: "Password reset required. Contact admin." });
      }

      // role check
      if (roles.length > 0 && !roles.includes(user.role)) {
        return res.status(403).json({ message: "Access denied" });
      }

      req.user = user;
      next();
    } catch (err) {
      return res.status(401).json({ error: err.message });
    }
  };
};
