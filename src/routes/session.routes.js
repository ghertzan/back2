import { Router } from "express";
import { createHash, isValidHash, generateToken } from "../utils/index.js";
import userModel from "../models/user.model.js";
import passport from "passport";

const router = Router();

//POST
//Ruta post sin Middleware
/* router.post("/register", async (req, res) => {
	const { first_name, last_name, email, password } = req.body;
	const passwordHash = createHash(password);
	try {
		const userExist = userModel.findOne({ email: email });
		if (userExist) {
			return res.status(400).json({ message: "El Usuario ya existe" });
		}
		const newUser = {
			first_name,
			last_name,
			email,
			password: passwordHash,
		};
		await userModel.create(newUser);
		res.status(201).redirect("/login");
	} catch (error) {
		res
			.status(500)
			.json({ message: "Internal server Error", errror: error.message });
	}
}); */

//Registro con Passport MW
router.post(
	"/register",
	passport.authenticate("register", { failureRedirect: "failRegister" }),
	async (req, res) => {
		res.redirect("/login");
	}
);

router.get("/failRegister", (req, res) => {
	res.status(400).send({ message: "Error al Registar" });
});

//Login
//Sin MW
router.post("/login", async (req, res) => {
	const { email, password } = req.body;
	try {
		const userExist = await userModel.findOne({ email: email });
		if (userExist) {
			const isValid = isValidHash(password, userExist.password);
			if (isValid) {
				const userPayload = {
					id: userExist._id,
					first_name: userExist.first_name,
					last_name: userExist.last_name,
					email: userExist.email,
				};
				const token = generateToken(userPayload);

				res.cookie("authCookie", token, { maxAge: 3600000, httpOnly: true });
				res.redirect("/profile");
			} else {
				res.status(401).json({ message: "Error de Credenciales" });
			}
		}
	} catch (error) {
		res
			.status(500)
			.json({ message: "Error Interno en el Servidor", error: error.message });
	}
});

//recupero de contraseña
router.post("/recupero", async (req, res) => {
	const { email, password } = req.body;
	try {
		if (email && password) {
			const userExist = await userModel.findOne({ email: email });
			if (userExist) {
				const passwordHash = createHash(password);
				userExist.password = passwordHash;
				await userExist.save();
				res.redirect("/login");
			} else {
				res.status(404).json({ message: "No existe el usuario" });
				res.redirect.apply("/register");
			}
		}
		res.status(400).json({ message: "Faltan datos..." });
	} catch (error) {
		res
			.status(500)
			.json({ message: "Error interno del Servidor", error: error.message });
	}
});

router.post("/logout", (req, res) => {
	if (req.session.user) {
	}
});

export default router;
