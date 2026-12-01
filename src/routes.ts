import { Router } from "express";

import userRoutes from "./modules/user/user.routes.ts";
import authRoutes from "./modules/auth/auth.routes.ts";
import roomRoutes from "./modules/room/room.routes.ts";
import bookingRoutes from "./modules/booking/booking.routes.ts";

const router = Router();

router.use("/users", userRoutes);
router.use("/auth", authRoutes);
router.use("/rooms", roomRoutes);
router.use("/bookings", bookingRoutes);


export default router;
