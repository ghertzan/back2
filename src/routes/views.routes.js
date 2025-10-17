import { Router } from "express";
import { tokenVerify } from "../utils/index.js";

const router = Router();

router.get("/register", (req, res) => {
	res.render("register", { title: "Registro de Usuario" });
});

router.get("/login", (req, res) => {
	res.render("login", { title: "Login" });
});

router.get("/profile", (req, res) => {
	const cookieToken = req.cookies.get("authCookie");
	const user = tokenVerify(cookieToken);
	res.render("profile", { title: "Perfil", user: user.user });
});

router.get("/recupero", (req, res) => {
	res.render("recupero", { title: "Recuperar contraseña" });
});

export default router;
