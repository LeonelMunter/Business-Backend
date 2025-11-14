import { Request, Response } from "express";
import Business from "../models/business.model.js";

// CREATE
export const createBusiness = async (req: Request, res: Response) => {
  try {
    const business = new Business(req.body);
    await business.save();

    res.status(201).json(business);
  } catch (error) {
    res.status(400).json({ error });
  }
};

// GET ALL
export const getBusinesses = async (req: Request, res: Response) => {
  try {
    const businesses = await Business.find();
    res.json(businesses);
  } catch (error) {
    res.status(500).json({ error });
  }
};

// GET ONE
export const getBusinessById = async (req: Request, res: Response) => {
  try {
    const business = await Business.findById(req.params.id);

    if (!business) {
      return res.status(404).json({ message: "Business not found" });
    }

    res.json(business);
  } catch (error) {
    res.status(400).json({ error });
  }
};

// UPDATE
export const updateBusiness = async (req: Request, res: Response) => {
  try {
    const business = await Business.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!business) {
      return res.status(404).json({ message: "Business not found" });
    }

    res.json(business);
  } catch (error) {
    res.status(400).json({ error });
  }
};

// DELETE
export const deleteBusiness = async (req: Request, res: Response) => {
  try {
    const business = await Business.findByIdAndDelete(req.params.id);

    if (!business) {
      return res.status(404).json({ message: "Business not found" });
    }

    res.json({ message: "Business deleted" });
  } catch (error) {
    res.status(400).json({ error });
  }
};

