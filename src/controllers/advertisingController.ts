import { Request, Response } from "express";
import Advertising from "../models/Advertising";
import expressAsyncHandler from "express-async-handler";


export const createAdvertising = expressAsyncHandler ( async (req:Request, res:Response) => {
  const {name, budget} = req.body;
  if(!name || !budget) {
    res.status(400);
    throw new Error("All Field is uncomplete");
  }
  const advertising = await Advertising.create({
    name,budget,
  });
  res.json(advertising);
})

export const getAdvertising = expressAsyncHandler( async (req: Request, res: Response) => {
    const advertising = await Advertising.find();
    res.json(advertising);
});

export const getAdvertisingId = expressAsyncHandler (async (req: Request, res: Response) => {
  const advertising = await Advertising.findById(req.params.id);
  if(!advertising) {
    res.status(404);
    throw new Error("Advertising Not Found");
  }

  res.status(200).json(advertising);
})

export const updateAdvertisingId = expressAsyncHandler (async (req: Request, res: Response) => {
  const advertising = await Advertising.findById(req.params.id);
  if(!advertising) {
    res.status(404);
    throw new Error("Advertising Not Found");
  }
  const updatedAdvertising = await Advertising.findByIdAndUpdate(
    req.params.id,
    req.body,
    {new:true}
  );
  res.status(200).json(updatedAdvertising);
})

export const deleteAdvertising = expressAsyncHandler (async (req: Request, res: Response) => {
  const advertising = await Advertising.findById(req.params.id);
  if(!advertising) {
    res.status(404);
    throw new Error("Advertising Not Found");
  }
  await advertising.deleteOne()
  res.status(200).json( {message: "Advertising deleted successfully"});
})