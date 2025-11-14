import { Request, Response } from "express";
import Client from "../models/client.model.js";

// CREATE
export const createClient = async (req: Request, res: Response) => {
  try {
    const client = new Client(req.body);
    await client.save();

    res.status(201).json(client);
  } catch (error) {
    res.status(400).json({ error });
  }
};

// GET ALL
export const getClients = async (req: Request, res: Response) => {
  try {
    const clients = await Client.find();
    res.json(clients);
  } catch (error) {
    res.status(500).json({ error });
  }
};

// GET ONE
export const getClientById = async (req: Request, res: Response) => {
  try {
    const client = await Client.findById(req.params.id);

    if (!client) {
      return res.status(404).json({ message: "Client not found" });
    }

    res.json(client);
  } catch (error) {
    res.status(400).json({ error });
  }
};

// UPDATE
export const updateClient = async (req: Request, res: Response) => {
  try {
    const client = await Client.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!client) {
      return res.status(404).json({ message: "Client not found" });
    }

    res.json(client);
  } catch (error) {
    res.status(400).json({ error });
  }
};

// DELETE
export const deleteClient = async (req: Request, res: Response) => {
  try {
    const client = await Client.findByIdAndDelete(req.params.id);

    if (!client) {
      return res.status(404).json({ message: "Client not found" });
    }

    res.json({ message: "Client deleted" });
  } catch (error) {
    res.status(400).json({ error });
  }
};

