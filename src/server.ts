import express, { Request, Response } from "express";

const app = express();

app.get("/", async (req: Request, res: Response) => {
  res.send("Nada").status(200);
});

app.listen(3333, () => {
  console.log("SERVIDOR ABERTO NA PORTA 3333!");
});
