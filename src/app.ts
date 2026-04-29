import express, { json } from "express";
import router from "./routes/playerRoutes";
import clubRouter from "./routes/clubRoutes";
import cors from "cors";

export default function createApp() {
  const app = express();

  app.use(json());
  app.use(cors());

  app.use("/api", router);
  app.use("/api", clubRouter);

  return app;
}
