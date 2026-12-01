import { Schema, model, type InferSchemaType, type HydratedDocument } from "mongoose";

export const userRoles = ["admin", "manager", "user"] as const;
export type UserRole = typeof userRoles[number];

const userSchema = new Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
            maxlength: 120
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },

        passwordHash: {
            type: String,
            required: true,
            select: false
        },

        role: {
            type: String,
            enum: userRoles,
            default: "user",
            required: true
        },

        lastActivity: {
            type: Date
        },

        isActive: {
            type: Boolean,
            default: false
        },

        // isVerified: {
        //     type: Boolean,
        //     default: false
        // }
    },
    {
        timestamps: true
    }
);

export type UserDocument = HydratedDocument<InferSchemaType<typeof userSchema>>;
export const UserModel = model("user", userSchema);
