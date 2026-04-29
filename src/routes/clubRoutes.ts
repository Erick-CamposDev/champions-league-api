import { Router } from "express";
import getAllClubs from "../controllers/clubs-controllers";

const router = Router();

router.get("/clubs", getAllClubs);

export default router;
