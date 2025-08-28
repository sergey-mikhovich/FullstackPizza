import {instance} from "@/shared/services/instance";
import {CartDto, CreateCartItemDto} from "@/shared/services";

export const fetchCart = async (): Promise<CartDto> => {
    return (await instance.get<CartDto>('/cart')).data
}

export const updateCartItemQuantity = async (cartItemId: number, quantity: number): Promise<CartDto> => {
    return (await instance.patch<CartDto>('/cart/' + cartItemId, { quantity })).data
}

export const deleteCartItem = async (cartItemId: number): Promise<CartDto> => {
    return (await instance.delete<CartDto>('/cart/' + cartItemId)).data
}

export const addCartItem = async (values: CreateCartItemDto): Promise<CartDto> => {
    return (await instance.post<CartDto>('/cart', values)).data
}