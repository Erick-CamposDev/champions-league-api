import { Router } from "express";
import { getAllPlayers } from "../controllers/players-controllers";

const router = Router();

router.get("/", getAllPlayers);

export default router;
