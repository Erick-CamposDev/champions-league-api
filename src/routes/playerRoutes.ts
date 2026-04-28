import { Router } from "express";
import {
  getAllPlayers,
  getPlayerById,
} from "../controllers/players-controllers";

const router = Router();

router.get("/players", getAllPlayers);
router.get("/players/:id", getPlayerById);

export default router;
