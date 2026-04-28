import { playerData } from "../../repositories/player-repository";
import { PlayerModel } from "../../models/playerModel";
import { StatusCode } from "../../utils/status-codes";
import { HttpResponse } from "../../models/responseModel";

export default async function deletePlayerById(
  id: string | string[],
): Promise<HttpResponse> {
  const index = playerData.findIndex(
    (player: PlayerModel) => player.id.toString() === id,
  );
  let response = null;
  let status = null;

  if (index === -1) {
    status = StatusCode.NOT_FOUND;
    response = "Player Not Found";
  } else {
    playerData.splice(index, 1);
    response = "Deleted Sucessfully";
    status = StatusCode.OK;
  }

  return {
    status: status,
    body: response,
  };
}
