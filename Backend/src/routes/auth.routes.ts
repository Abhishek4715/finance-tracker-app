import express from "express";
import { validate } from "../middlewares/validate";
import { registerSchema } from "../schemas/auth.schema";
import { loginSchema } from "../schemas/auth.schema";
import { registerController, loginController } from "../controllers/auth.controller";

const authRouter = express.Router();

authRouter.post("/register", validate(registerSchema), registerController);
authRouter.post("/login", validate(loginSchema), loginController);

export default  authRouter;