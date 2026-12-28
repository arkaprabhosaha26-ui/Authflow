
import jwt from "jsonwebtoken";

const authMiddleware = async (req, res, next) => {
  try {
    // Get token from cookie
    const token = req.cookies.token;

    // Check whether token exists
    if (!token) {
      return res.status(401).json({
        message: "Token not found. Please login.",
      });
    }

    // Verify token
    const verifyToken = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    // Store user ID in request
    req.userId = verifyToken.id;

    next();

  } catch (error) {
    return res.status(401).json({
      message: "Invalid token. Please login again.",
    });
  }
};

export default authMiddleware;
