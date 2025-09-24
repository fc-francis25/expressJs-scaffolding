import { Request, Response } from "express";
import Analytics from "../models/Analytics";
import expressAsyncHandler from "express-async-handler";


export const createAnalytics = expressAsyncHandler(async (req: Request, res: Response) => {
  const { metric, value } = req.body;
  if (!metric || !value) {
    res.status(400);
    throw new Error("All fields are incomplete");
  }
  const analytics = await Analytics.create({
    metric,value,
  });
  res.json(analytics);
});

export const getAnalytics = expressAsyncHandler(async (req: Request, res: Response) => {
  const analytics = await Analytics.find();
  res.json(analytics);
});

export const getAnalyticsById = expressAsyncHandler(async (req: Request, res: Response) => {
  const analytics = await Analytics.findById(req.params.id);
  if (!analytics) {
    res.status(404);
    throw new Error("Analytics Not Found");
  }

  res.status(200).json(analytics);
});

export const updateAnalyticsById = expressAsyncHandler(async (req: Request, res: Response) => {
  const analytics = await Analytics.findById(req.params.id);
  if (!analytics) {
    res.status(404);
    throw new Error("Analytics Not Found");
  }
  const updatedAnalytics = await Analytics.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.status(200).json(updatedAnalytics);
});

export const deleteAnalytics = expressAsyncHandler(async (req: Request, res: Response) => {
  const analytics = await Analytics.findById(req.params.id);
  if (!analytics) {
    res.status(404);
    throw new Error("Analytics Not Found");
  }
  await analytics.deleteOne();
  res.status(200).json({ message: "Analytics deleted successfully" });
});
