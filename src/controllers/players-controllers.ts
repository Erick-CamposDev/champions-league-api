import { Request, Response } from "express";
import getPlayersService from "../services/players/get-players-service";
import { StatusCode } from "../utils/status-codes";

export async function getAllPlayers(req: Request, res: Response) {
  const data = await getPlayersService();

  res.status(StatusCode.OK).json(data);
}
