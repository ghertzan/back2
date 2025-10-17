import { connect } from "mongoose";
import "dotenv/config";
export const initConnectionMongo = async () => {
	try {
		await connect(process.env.MONGO_LOCAL_URL);
	} catch (error) {
		throw new Error("Connection Error", error);
	}
};
