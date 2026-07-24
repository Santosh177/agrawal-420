export interface CartItem {
  productId: string;
  name: string;
  brand: string;
  slug: string;
  imageUrl: string;
  packId: string; // a line is unique per product + pack
  packLabel: string;
  price: number; // selling price per pack
  mrp: number; // MRP per pack (feeds the bill's wholesale discount)
  quantity: number;
  maxStock: number;
}
