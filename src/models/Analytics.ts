import mongoose, { Schema, Document } from "mongoose";

export interface IAnalytics extends Document {
  metric: string;
  value: number;
  recordedAt: Date;
}

const AnalyticsSchema: Schema = new Schema(
  {
    metric: { type: String, required: true },
    value: { type: Number, required: true },
    recordedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default mongoose.model<IAnalytics>("Analytics", AnalyticsSchema);
