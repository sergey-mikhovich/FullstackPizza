import {create} from "zustand";
import {Api, CreateCartItemDto} from "@/shared/services";
import {CartStateItem, getCartDetails} from "@/shared/lib";

export interface CartState {
    loading: boolean;
    error: boolean;
    totalAmount: number;
    cartItems: CartStateItem[];

    /* Получение товаров из корзины */
    fetchCartItems: () => Promise<void>;

    /* Запрос на обновление количества товара */
    updateCartItemQuantity: (id: number, quantity: number) => Promise<void>;

    /* Запрос на добавление товара в корзину */
    // Типизировать
    addCartItem: (values: CreateCartItemDto) => Promise<void>;

    /* Запрос на удаление товара из корзины */
    deleteCartItem: (id: number) => Promise<void>;
}

export const useCartStore = create<CartState>((set) => ({
    cartItems: [],
    error: false,
    loading: true,
    totalAmount: 0,

    fetchCartItems: async () => {
        try {
            set({ loading: true, error: false });
            const data = await Api.cart.fetchCart();
            set(getCartDetails(data));
        } catch (error) {
            console.error(error);
            set({ error: true });
        } finally {
            set({ loading: false });
        }
    },

    updateCartItemQuantity: async (id: number, quantity: number) => {
        try {
            set({ loading: true, error: false });
            const data = await Api.cart.updateCartItemQuantity(id, quantity);
            set(getCartDetails(data));
        } catch (error) {
            console.error(error);
            set({ error: true });
        } finally {
            set({ loading: false });
        }
    },

    deleteCartItem: async (id: number) => {
        try {
            set((state) => ({
                loading: true,
                error: false,
                items: state.cartItems.map((item) => (item.id === id ? { ...item, disabled: true } : item)),
            }));
            const data = await Api.cart.deleteCartItem(id);
            set(getCartDetails(data));
        } catch (error) {
            console.error(error);
            set({ error: true });
        } finally {
            set((state) => ({
                loading: false,
                items: state.cartItems.map((item) => ({ ...item, disabled: false })),
            }));
        }
    },

    addCartItem: async (values: CreateCartItemDto) => {
        try {
            set({ loading: true, error: false });
            const data = await Api.cart.addCartItem(values);
            console.log(data);
            set(getCartDetails(data));
        } catch (error) {
            console.error(error);
            set({ error: true });
        } finally {
            set({ loading: false });
        }
    },
}))