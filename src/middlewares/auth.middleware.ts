import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";


export const authenticateToken = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).json({ message: "Token missing" });
    }

    const decoded: any = jwt.verify(token, process.env.JWT_SECRET!);

    req.user_id = decoded.id; // now TS accepts this
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid Token" });
  }
};
