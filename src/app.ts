import express, { Request, Response, json, response } from "express";
import { getAllPlayers } from "./controllers/players-controllers";

export default function createApp() {
  const app = express();

  app.use(json());

  app.get("/", getAllPlayers);

  return app;
}
