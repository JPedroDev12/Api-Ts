import { Markets } from "../Interface/markets.interface";

export type createMarketDto = Pick<Markets, "name" | "cnpj">

export type updateMarketDto = Partial<Pick<Markets, "name" | "cnpj">>