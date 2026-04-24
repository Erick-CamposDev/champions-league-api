import { StatusCode } from "./status-codes";

export interface HttpResponse {
  status: StatusCode;
  body: any;
}
