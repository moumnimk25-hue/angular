export interface ApiProduit {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
  thumbnail: string;
  rating: number;
  stock: number;
}

export interface ApiResponse {
  products: ApiProduit[];
  total: number;
  skip: number;
  limit: number;
}
