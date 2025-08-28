import {CartDto} from "@/shared/services";
import {calcCartItemTotalPrice} from "@/shared/lib/calc-cart-item-total-price";
import {CartState} from "@/shared/store";

export type CartStateItem = {
    id: number;
    quantity: number;
    name: string;
    imageUrl: string;
    price: number;
    disabled?: boolean;
    pizzaSize?: number | null;
    pizzaType?: number | null;
    ingredients: Array<{ name: string; price: number }>;
};

type ReturnProps = Pick<CartState, 'cartItems' | 'totalAmount'>

export const getCartDetails = (data: CartDto): ReturnProps => {
    const cartItems = data.cartItems.map(item => ({
        id: item.id,
        quantity: item.quantity,
        name: item.productItem.product.name,
        imageUrl: item.productItem.product.imageUrl,
        price: calcCartItemTotalPrice(item),
        pizzaSize: item.productItem.size,
        pizzaType: item.productItem.pizzaType,
        disabled: false,
        ingredients: item.ingredients.map(ingredient => ({
            name: ingredient.name,
            price: ingredient.price
        })),
    })) as CartStateItem[]

    return {
        totalAmount: data.totalAmount,
        cartItems
    }
}