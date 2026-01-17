import mongoose, { Schema, Document, Model } from "mongoose";

export interface IUser extends Document {
    email: string;
    displayName: string;
    weightClass: string;          // e.g. "Lightweight", "Middleweight"
    experienceYears: number;
    preferredStance: "orthodox" | "southpaw" | "switch";
    createdAt: Date;
    updatedAt: Date;
}

const UserSchema: Schema<IUser> = new Schema<IUser>(
    {
        email: { type: String, required: true, unique: true, index: true },
        displayName: { type: String, required: true },
        weightClass: { type: String, required: true },
        experienceYears: { type: Number, required: true, min: 0 },
        preferredStance: {
            type: String,
            enum: ["orthodox", "southpaw", "switch"],
            required: true,
        },
    },
    {
        timestamps: true, // adds createdAt & updatedAt
    }
);

// Use existing model if it’s already compiled (important with ts-node / dev reload)
export const User: Model<IUser> =
    mongoose.models.User || mongoose.model<IUser>("User", UserSchema);
