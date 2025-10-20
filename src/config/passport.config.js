import passport from "passport";
import local from "passport-local";
import userModel from "../models/user.model.js";
import { createHash, isValidHash } from "../utils/index.js";
import jwt, { ExtractJwt } from "passport-jwt";
import "dotenv/config";

//Crear la estrategia de Passport-JWT
const JWTStrategy = jwt.Strategy;
const ExtractJWT = ExtractJwt;

const LocalStrategy = local.Strategy;
const initializePassport = () => {
	passport.use(
		"register", //nombre de la estrategia
		new LocalStrategy( // instancia de la estrategia local
			{
				passReqToCallback: true, //pasa la req a la función callback de mas abajo
				usernameField: "email", // indica que el username de passport será el campo email del modelo
			},
			//la Callback
			async (req, username, password, done) => {
				const { first_name, last_name, email } = req.body;
				try {
					const userFound = await userModel.findOne({ email: username });
					if (userFound) {
						return done(null, false);
					}
					const newUser = {
						first_name,
						last_name,
						email,
						password: createHash(password),
					};

					const user = await userModel.create(newUser);
					return done(null, user);
				} catch (error) {
					return done(`Error creando el usuario ${error}`, false);
				}
			}
		)
	);

	//login

	//Creo otra estrategia para el login usando passport-jwt

	passport.use(
		"login-jwt",
		new JWTStrategy(
			//Aca van las opciones
			{
				//extrae la cookie de autorización
				jwtFromRequest: ExtractJWT.fromExtractors([cookieExtractor]),
				secretOrKey: process.env.JWT_SECRET,
			},
			// aca va la callback
			async (jwt_payload, done) => {
				try {
					return done(null, jwt_payload);
				} catch (error) {
					done(error);
				}
			}
		)
	);

	passport.serializeUser((user, done) => {
		done(null, user._id);
	});

	passport.deserializeUser(async (id, done) => {
		const user = await userModel.findById(id);
		done(null, user);
	});
};

const cookieExtractor = (req) => {
	let token = null;
	if (req && req.cookies) {
		token = req.cookies["authCookie"];
	}
	return token;
};

export default initializePassport;
