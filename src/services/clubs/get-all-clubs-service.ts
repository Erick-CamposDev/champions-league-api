import { HttpResponse } from "../../models/responseModel";
import fs from "fs/promises";
import { StatusCode } from "../../utils/status-codes";
import { ClubModel } from "../../models/clubModel";

export default async function getALLClubsService(): Promise<HttpResponse> {
  const file = await fs.readFile("src/data/clubs.json", "utf-8");
  const data: ClubModel[] = JSON.parse(file);

  const status = data.length !== 0 ? StatusCode.OK : StatusCode.NO_CONTENT;

  return {
    status: status,
    body: data,
  };
}
