import { Request, Response } from "express";
import getAllClubsService from "../services/clubs/get-all-clubs-service";

export default async function getAllClubs(req: Request, res: Response) {
  const data = await getAllClubsService();

  res.status(data.status).json(data.body);
}
