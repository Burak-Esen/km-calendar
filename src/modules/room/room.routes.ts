import { Router } from "express";

import * as controller from "./room.controller.ts";
import { asyncHandler } from "../../shared/async-handler.ts";
import { validate } from "../../shared/validate.ts";
import { authenticate, authorize } from "../auth/auth.middleware.ts";
import { createRoomSchema, roomIdSchema, updateRoomSchema } from "./room.schemas.ts";

const router = Router();

router.use(authenticate);

router.get("/", asyncHandler(controller.list));
router.post("/", authorize("admin"), validate(createRoomSchema), asyncHandler(controller.create));
router.patch("/:roomId", authorize("admin"), validate(updateRoomSchema), asyncHandler(controller.update));
router.delete("/:roomId", authorize("admin"), validate(roomIdSchema), asyncHandler(controller.remove));

export default router;
