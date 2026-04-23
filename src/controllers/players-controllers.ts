import { Request, Response } from "express";

export async function getAllPlayers(req: Request, res: Response) {
  res.status(200).json({
    id: 1,
    name: "Everson",
    club: "Atlético-MG",
  });
}
