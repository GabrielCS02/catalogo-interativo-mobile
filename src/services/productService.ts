import { api } from './api';
import { ProductResponse } from '../types/product';

export type ProductCategory =
  | 'mens-shirts'
  | 'mens-shoes'
  | 'mens-watches'
  | 'womens-bags'
  | 'womens-dresses'
  | 'womens-jewellery'
  | 'womens-shoes'
  | 'womens-watches';

export async function getProductsByCategory(
  category: ProductCategory
): Promise<ProductResponse> {
  const response = await api.get<ProductResponse>(
    `/products/category/${category}`
  );

  return response.data;
}