import { Router } from "express";
import {
  createBusiness,
  getBusinesses,
  getBusinessById,
  updateBusiness,
  deleteBusiness
} from "../controllers/business.controller.js";

const router = Router();

router.post("/", createBusiness);
router.get("/", getBusinesses);
router.get("/:id", getBusinessById);
router.put("/:id", updateBusiness);
router.delete("/:id", deleteBusiness);

export default router;
