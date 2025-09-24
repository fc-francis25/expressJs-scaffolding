import mongoose, { Schema, Document } from "mongoose";

export interface IAdvertising extends Document {
  name: string;
  budget: number;
  createdAt: Date;
}

const AdvertisingSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    budget: { type: Number, required: true },
  },
  { timestamps: true }
);

export default mongoose.model<IAdvertising>("Advertising", AdvertisingSchema);
