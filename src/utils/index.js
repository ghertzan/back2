import { dirname, join } from "path";
import { fileURLToPath } from "url";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import "dotenv/config";

const __filename = fileURLToPath(import.meta.url);
const __dirname = join(dirname(__filename), "..");

//Hashing the password
export const createHash = (password) => {
	return bcrypt.hashSync(password, bcrypt.genSaltSync(10));
};
export const isValidHash = (password, hash) => {
	return bcrypt.compareSync(password, hash);
};

//Tokenization

export const generateToken = (user) => {
	return jwt.sign({ user }, process.env.JWT_SECRET, { expiresIn: "1h" });
};

export const tokenVerify = (token) => {
	try {
		return jwt.verify(token, process.env.JWT_SECRET);
	} catch (error) {
		return null;
	}
};
export { join, __dirname };
