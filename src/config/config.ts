import dotenv from "dotenv";
import path from "path";

dotenv.config();

const envFile = `.env.${process.env.NODE_ENV || "development"}`;

dotenv.config({ path: path.resolve(process.cwd(), envFile) });

export default { ...process.env };
