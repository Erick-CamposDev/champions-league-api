import { Router } from "express";
import {
  deletePlayer,
  getAllPlayers,
  getPlayerById,
  postPlayer,
} from "../controllers/players-controllers";

const router = Router();

router.get("/players", getAllPlayers);
router.get("/players/:id", getPlayerById);

router.post("/players", postPlayer);

router.delete("/players/:id", deletePlayer);

export default router;
