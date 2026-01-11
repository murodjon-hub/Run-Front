import { ProductSizes } from "../enums/products.enum";

export interface CartItem {
  _id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  size: ProductSizes;
}