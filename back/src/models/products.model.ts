import mongoose, { Schema, Document } from "mongoose";

export interface IProduct extends Document {
  name: string;
  image?: string;
  quantity: number;
  provider?: string;
  expiration?: Date;
  costPrice: number;
  salePrice: number;
  description?: string;
  createdAt: Date;
}

const ProductSchema = new Schema<IProduct>(
  {
    name: { type: String, required: true },
    image: { type: String },
    quantity: { type: Number, required: true },
    provider: { type: String },
    expiration: { type: Date },
    costPrice: { type: Number, required: true },
    salePrice: { type: Number, required: true },
    description: { type: String },
    createdAt: { type: Date, default: Date.now }
  },
  { versionKey: false }
);

export default mongoose.model<IProduct>("Product", ProductSchema);