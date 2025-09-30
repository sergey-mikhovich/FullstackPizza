import React from "react";
import {useCartStore} from "@/shared/store";
import { CartStateItem } from "@/shared/lib";
import {CreateCartItemDto} from "@/shared/services";

type ReturnProps = {
    totalAmount: number;
    cartItems: CartStateItem[];
    loading: boolean;
    updateCartItemQuantity: (id: number, quantity: number) => void;
    deleteCartItem: (id: number) => void;
    addCartItem: (values: CreateCartItemDto) => void;
};

export const useCart = (): ReturnProps => {
    const cartState = useCartStore((state) => state)

    React.useEffect(() => {
        void cartState.fetchCartItems();
    }, []);

    return cartState;
};