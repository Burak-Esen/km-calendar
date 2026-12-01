import { Router } from "express";
import * as controller from "./auth.controller.ts";
import { asyncHandler } from "../../shared/async-handler.ts";
import { validate } from "../../shared/validate.ts";
import { loginSchema, registerSchema } from "./auth.schemas.ts";
import { authenticate } from "./auth.middleware.ts";

const router = Router();

router.post("/register", validate(registerSchema), asyncHandler(controller.register));
router.post("/login", validate(loginSchema), asyncHandler(controller.login));
router.get("/me", authenticate, asyncHandler(controller.me));

export default router;
