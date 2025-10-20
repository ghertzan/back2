import express from "express";
import { engine } from "express-handlebars";
import { join, __dirname } from "./utils/index.js";
import session from "express-session";
import MongoStore from "connect-mongo";
import cookieParser from "cookie-parser";
import { initConnectionMongo } from "./Data/connection.db.js";
import userRoutes from "./routes/session.routes.js";
import viewRoutes from "./routes/views.routes.js";
import passport from "passport";
import initializePassport from "./config/passport.config.js";

//settings
const app = express();
app.set("PORT", 8080);
app.engine("handlebars", engine());
app.set("view engine", "handlebars");
app.set("views", join(__dirname, "views"));

// console.log(join(__dirname, "views"));
// console.log(join(__dirname, "../public"));

// middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(join(__dirname, "../public")));
app.use(
	session({
		store: MongoStore.create({
			mongoUrl: process.env.MONGO_LOCAL_URL,
			ttl: 60000,
		}),
		secret: process.env.SECRET,
		resave: false,
		saveUninitialized: false,
	})
);

app.use(cookieParser());

//passport
initializePassport();
app.use(passport.initialize());

//routes
app.get("/", (req, res) => {
	res.render("home", { title: "HOME" });
});

app.use("/api/sessions", userRoutes);
app.use("/", viewRoutes);

initConnectionMongo()
	.then((res) => console.log("Connected to MongoDB"))
	.catch((err) => console.error(err));
//listeners
app.listen(app.get("PORT"), () => {
	console.log(`Server on port http://localhost:${app.get("PORT")}`);
});
