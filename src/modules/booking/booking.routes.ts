import { Router } from "express";

import * as controller from "./booking.controller.ts";
import { asyncHandler } from "../../shared/async-handler.ts";
import { validate } from "../../shared/validate.ts";
import { authenticate, authorize } from "../auth/auth.middleware.ts";
import { availabilitySchema, bookingIdSchema, createBookingSchema, reviewSchema } from "./booking.schemas.ts";

const router = Router();

router.use(authenticate);

router.get("/availability", validate(availabilitySchema), asyncHandler(controller.availability));
router.post("/", authorize("user", "manager", "admin"), validate(createBookingSchema), asyncHandler(controller.create));
router.get("/mine", asyncHandler(controller.mine));
router.get("/pending", authorize("manager", "admin"), asyncHandler(controller.pending));
router.patch("/:bookingId/review", authorize("manager", "admin"), validate(reviewSchema), asyncHandler(controller.review));
router.delete("/:bookingId", authorize("user"), validate(bookingIdSchema), asyncHandler(controller.cancel));

export default router;
