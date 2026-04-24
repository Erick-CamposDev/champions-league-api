import { playerData } from "../../repositories/player-repository";
import { HttpResponse } from "../../models/responseModel";
import { StatusCode } from "../../utils/status-codes";

export default async function getPlayersService(): Promise<HttpResponse> {
  const data = playerData;

  const status = !data ? StatusCode.NO_CONTENT : StatusCode.OK;

  return {
    status: status,
    body: data,
  };
}
