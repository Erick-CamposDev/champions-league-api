import { PlayerModel } from "../../models/playerModel";
import { playerData } from "../../repositories/player-repository";
import { StatusCode } from "../../utils/status-codes";
import { HttpResponse } from "../../models/responseModel";

export async function getPlayerByIdService(
  id: string | string[],
): Promise<HttpResponse> {
  const data = playerData;
  const player = data.find(
    (player: PlayerModel) => player.id.toString() === id,
  );

  const status = !player ? StatusCode.NOT_FOUND : StatusCode.OK;

  return {
    status: status,
    body: player,
  };
}
