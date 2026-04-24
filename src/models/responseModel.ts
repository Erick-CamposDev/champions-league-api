import { StatusCode } from "../utils/status-codes";

export interface HttpResponse {
  status: StatusCode;
  body: any;
}
