import { Products } from "../Interface/products.interface";

export type createProducts = Pick<Products, "name" | "price" | "id_market">;

export type updateProducts = Partial<Pick<Products, "name" | "price" | "id_market">>;