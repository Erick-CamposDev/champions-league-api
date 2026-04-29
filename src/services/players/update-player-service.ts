import { PlayerModel } from "../../models/playerModel";
import { HttpResponse } from "../../models/responseModel";
import { Statistics } from "../../models/statisticsModel";
import { playerData } from "../../repositories/player-repository";
import { StatusCode } from "../../utils/status-codes";

export default async function updatePlayerService(
  id: string | string[],
  statistic: Statistics,
): Promise<HttpResponse> {
  let status = null;
  let response = null;

  const player = playerData.find(
    (player: PlayerModel) => player.id.toString() === id,
  );

  if (!player) {
    status = StatusCode.BAD_REQUEST;
    response = "ERROR: BAD REQUEST";
  } else {
    player.statistics = statistic;
    status = StatusCode.OK;
    response = "Updated Sucessfully";
  }

  return {
    status: status,
    body: response,
  };
}
