import { PlayerModel } from "../../models/playerModel";
import { HttpResponse } from "../../models/responseModel";
import { playerData } from "../../repositories/player-repository";
import { StatusCode } from "../../utils/status-codes";

export default async function createPlayerService(
  body: PlayerModel,
): Promise<HttpResponse> {
  let status = null;
  let responseBody = null;

  if (Object.keys(body).length !== 0) {
    status = StatusCode.CREATED;
    responseBody = "Sucessful";
    playerData.push(body);
  } else {
    status = StatusCode.BAD_REQUEST;
  }

  return {
    body: responseBody,
    status: status,
  };
}
