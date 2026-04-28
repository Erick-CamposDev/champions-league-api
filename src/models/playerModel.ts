import { Statistics } from "./statisticsModel";

export interface PlayerModel {
  id: number;
  name: string;
  club: string;
  nationality: string;
  position: string;
  statistics: Statistics;
}
