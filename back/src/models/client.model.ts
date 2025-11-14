import mongoose, { Schema, Document } from "mongoose";

export interface IClient extends Document {
  clientType: string;
  name?: string;
  totalSold: number;
  soldProducts: string[];
  description?: string;
  createdAt: Date;
}

const ClientSchema = new Schema<IClient>(
  {
    clientType: {
      type: String,
      enum: ["consumidor_final", "responsable_inscripto", "otro"],
      required: true
    },
    name: { type: String },
    totalSold: { type: Number, required: true },
    soldProducts: { type: [String], required: true },
    description: { type: String },
    createdAt: { type: Date, default: Date.now }
  },
  { versionKey: false }
);

export default mongoose.model<IClient>("Client", ClientSchema);

