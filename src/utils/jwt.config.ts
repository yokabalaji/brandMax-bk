import dotenv from "dotenv";
import jwt from "jsonwebtoken";
dotenv.config();

export default (data: object, expiresIn: any = "60d"): string => {
  try {
    return jwt.sign(data, process.env.JWT_SECRET ?? "", { expiresIn });
  } catch (error: any) {
    throw new Error(error);
  }
};
