import {Cart, CartItem, Ingredient, Product, ProductItem} from "@prisma/client";

export interface ProductItemDto extends ProductItem {
    product: Product;
}

export interface CartItemDto extends CartItem {
    productItem: ProductItemDto
    ingredients: Ingredient[]
}

export interface CartDto extends Cart {
    cartItems: CartItemDto[];
}

export interface CreateCartItemDto {
    productItemId: number
    ingredients?: number[]
}