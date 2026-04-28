import { Router } from "express";
import {
  getAllPlayers,
  getPlayerById,
  postPlayer,
} from "../controllers/players-controllers";

const router = Router();

router.get("/players", getAllPlayers);
router.get("/players/:id", getPlayerById);

router.post("/players", postPlayer);

export default router;
