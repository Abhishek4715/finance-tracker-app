// Minimal admin-only route used to test and demonstrate role-based access control (requireRole).
// Not a full admin feature set.
import express from "express";
import { auth } from "../middlewares/auth";
import { requireRole } from "../middlewares/requireRole";
import { listUsersController } from "../controllers/admin.controller";

const adminRouter = express.Router();

adminRouter.get("/users", auth, requireRole("ADMIN"), listUsersController);

export default adminRouter;