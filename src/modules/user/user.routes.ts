import { Router } from "express";

import { authenticate, authorize } from "../auth/auth.middleware.ts";
import { validate } from "../../shared/validate.ts";
import { asyncHandler } from "../../shared/async-handler.ts";
import { createManagedUserSchema } from "./user.schemas.ts";
import * as controller from "./user.controller.ts";

const router = Router();

router.use(authenticate, authorize("admin"));

router.post("/", validate(createManagedUserSchema), asyncHandler(controller.create));


export default router;
