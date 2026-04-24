import { Request, Response } from "express";
import getPlayersService from "../services/players/get-players-service";

export async function getAllPlayers(req: Request, res: Response) {
  const data = await getPlayersService();

  res.status(data.status).json(data.body);
}
