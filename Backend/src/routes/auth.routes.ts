import express from "express";
import { auth } from "../middlewares/auth";
import { validate } from "../middlewares/validate";
import { registerSchema } from "../schemas/auth.schema";
import { loginSchema } from "../schemas/auth.schema";
import { registerController, loginController, meController, logoutController } from "../controllers/auth.controller";

const authRouter = express.Router();

authRouter.post("/register", validate(registerSchema), registerController);
authRouter.post("/login", validate(loginSchema), loginController);
authRouter.post("/logout", logoutController);
authRouter.get("/me", auth, meController);

export default authRouter;