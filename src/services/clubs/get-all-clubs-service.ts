import { HttpResponse } from "../../models/responseModel";
import { clubData } from "../../repositories/club-repository";
import { StatusCode } from "../../utils/status-codes";

export default async function getALLClubsService(): Promise<HttpResponse> {
  const data = clubData;

  const status = data.length !== 0 ? StatusCode.OK : StatusCode.NO_CONTENT;

  return {
    status: status,
    body: data,
  };
}
