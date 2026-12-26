import express from "express";
import { auth } from "../middlewares/auth";
import { validate } from "../middlewares/validate";
import { registerSchema } from "../schemas/auth.schema";
import { loginSchema } from "../schemas/auth.schema";
import { registerController, loginController, meController, logoutController } from "../controllers/auth.controller";
import { rateLimit } from "express-rate-limit";

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,   // 15 minutes
  max: 10,                    // 10 attempts per IP in that window
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many login attempts, try again later" },
}); 

const authRouter = express.Router();

authRouter.post("/register", validate(registerSchema), registerController);
authRouter.post("/login",loginLimiter, validate(loginSchema), loginController);
authRouter.post("/logout", logoutController);
authRouter.get("/me", auth, meController);

export default authRouter;