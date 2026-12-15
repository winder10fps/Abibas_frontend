export type ProductSize = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL';

export type ProductColor = 'Black' | 'White' | 'Gray'

export interface ProductImage {
  productId: number;
  url: string;
  caption: string;
  sortOrder: number;
}

export interface ProductTechnicalDetail {
  productId: number;
  name: string;
  value: string;
  sortOrder: number;
}


export interface Product {
  id: number;
  title: string;
  description: string;
  shortDescription: string;
  quantity: number;
  price: number;
  averageRating: number;
  isFreeShipping: boolean;
  isFreeShippingAndReturns: boolean;
  currentCategory: string;
  color: ProductColor;
  productTypes: string[];
  productTags: string[];
  sizes: ProductSize[];
  images: ProductImage[];
  technicalDetails: ProductTechnicalDetail[];
}
