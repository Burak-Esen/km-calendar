import { Router } from "express";

import userRoutes from "./modules/user/user.routes.ts";
import authRoutes from "./modules/auth/auth.routes.ts";

const router = Router();

router.use("/users", userRoutes);
router.use("/auth", authRoutes);


export default router;
