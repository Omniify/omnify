import { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';

declare global {
  namespace Express {
    interface Request {
      id?: number;
    }
  }
}

export const Middleware = (req: Request, res: Response, next: NextFunction) => {
  try {
    // Get JWT secret from environment variables
    const JWT_SECRET = process.env.JWT_SECRET;

    if (!JWT_SECRET) {
      return res.status(500).json({
        success: false,
        message: 'Authentication configuration error',
      });
    }

    // Get authorization header
    const authHeader = req.headers.authorization;

    // Check Bearer token format
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        message: 'Authorization token is required',
      });
    }

    // Extract token
    const token = authHeader.split(' ')[1];

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Invalid authorization format',
      });
    }

    // Verify JWT signature and expiry
    const decoded = jwt.verify(token, JWT_SECRET);

    // Ensure decoded payload is an object with a valid ID
    if (
      typeof decoded === 'string' ||
      typeof decoded.id !== 'number' ||
      !Number.isSafeInteger(decoded.id) ||
      decoded.id <= 0
    ) {
      return res.status(401).json({
        success: false,
        message: 'Invalid token payload',
      });
    }

    // Attach authenticated user's ID to the request
    req.id = decoded.id;

    // Continue to the next middleware or controller
    return next();
  } catch (error) {
    // Handle invalid or expired JWTs
    if (
      error instanceof jwt.JsonWebTokenError ||
      error instanceof jwt.TokenExpiredError
    ) {
      return res.status(401).json({
        success: false,
        message: 'Invalid or expired token',
      });
    }

    // Handle unexpected errors
    console.error('Authentication error:', error);

    return res.status(500).json({
      success: false,
      message: 'Internal server error',
    });
  }
};
