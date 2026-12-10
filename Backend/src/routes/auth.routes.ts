import express from "express";
import { validate } from "../middlewares/validate";
import { registerSchema } from "../schemas/auth.schema";
import { registerController } from "../controllers/auth.controller";

export const authRouter = express.Router();

authRouter.route('/register').post( validate(registerSchema), registerController);
export default authRouter;