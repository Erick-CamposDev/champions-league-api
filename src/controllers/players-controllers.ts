import { Request, Response } from "express";
import getPlayersService from "../services/players/get-players-service";
import getPlayerByIdService from "../services/players/get-player-id-service";
import createPlayerService from "../services/players/create-player-service";
import deletePlayerById from "../services/players/delete-player-service";
import updatePlayerService from "../services/players/update-player-service";
import { PlayerModel } from "../models/playerModel";
import { Statistics } from "../models/statisticsModel";

export async function getAllPlayers(req: Request, res: Response) {
  const data = await getPlayersService();

  res.status(data.status).json(data.body);
}

export async function getPlayerById(req: Request, res: Response) {
  const id = req.params.id;
  const data = await getPlayerByIdService(id);

  res.status(data.status).json(data.body);
}

export async function postPlayer(req: Request, res: Response) {
  const bodyValue: PlayerModel = req.body;
  const data = await createPlayerService(bodyValue);

  res.status(data.status).json(data.body);
}

export async function deletePlayer(req: Request, res: Response) {
  const id = req.params.id;
  const data = await deletePlayerById(id);

  res.status(data.status).json(data.body);
}

export async function updatePlayer(req: Request, res: Response) {
  const id = req.params.id;
  const bodyValue: Statistics = req.body;
  const data = await updatePlayerService(id, bodyValue);

  res.status(data.status).json(data.body);
}
