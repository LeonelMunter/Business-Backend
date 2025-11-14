import mongoose, { Schema, Document } from "mongoose";

export interface IBusiness extends Document {
  name: string;
  logo?: string;
  objective?: string;
  createdAt: Date;
}

const BusinessSchema = new Schema<IBusiness>(
  {
    name: { type: String, required: true },
    logo: { type: String },
    objective: { type: String },
    createdAt: { type: Date, default: Date.now }
  },
  {
    versionKey: false
  }
);

export default mongoose.model<IBusiness>("Business", BusinessSchema);
