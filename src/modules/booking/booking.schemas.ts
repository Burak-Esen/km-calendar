import { z } from "zod";

const id = z.string().regex(/^[a-f\d]{24}$/i);

export const createBookingSchema = z.object({
  body: z.object({
    roomId: id,
    startsAt: z.iso.datetime({ offset: true }),
    endsAt: z.iso.datetime({ offset: true })
  })
});

export const bookingIdSchema = z.object({ params: z.object({ bookingId: id }) });

export const reviewSchema = z.object({
  params: z.object({ bookingId: id }),
  body: z.object({
    decision: z.enum(["approve", "reject"]),
    note: z.string().trim().max(500).optional()
  })
});

export const availabilitySchema = z.object({
  query: z.object({
    from: z.iso.datetime({ offset: true }),
    to: z.iso.datetime({ offset: true })
  })
});
