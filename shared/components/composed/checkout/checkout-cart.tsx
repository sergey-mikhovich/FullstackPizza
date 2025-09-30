import React from 'react'
import {cn} from '@/shared/lib/utils'
import {CheckoutItem, CheckoutItemSkeleton, WhiteBlock} from "@/shared/components/composed";
import {CartStateItem, getCartItemDetails} from "@/shared/lib";
import {PizzaSize, PizzaType} from "@/shared/constants";

interface Props {
    cartItems: CartStateItem[];
    onClickCountButton: (id: number, quantity: number, type: 'plus' | 'minus') => void;
    deleteCartItem: (id: number) => void;
    loading?: boolean;
    className?: string;
}

export const CheckoutCart: React.FC<Props> = (
    {cartItems, onClickCountButton, deleteCartItem, loading, className}
) => {
    return (
        <WhiteBlock title={'1. Корзина'} className={className}>
            <div className={'flex flex-col divide-y divide-gray-100 gap-5'}>
                { loading
                    ? [...Array(4)].map((_, i) => (<CheckoutItemSkeleton key={i} className={'pb-5 last:pb-0'}/>))
                    : cartItems.map((item) => (
                        <CheckoutItem
                            className={'pb-5 last:pb-0'}
                            key={item.id}
                            id={item.id}
                            imageUrl={item.imageUrl}
                            details={getCartItemDetails(
                                item.pizzaType as PizzaType,
                                item.pizzaSize as PizzaSize,
                                item.ingredients
                            )}
                            name={item.name}
                            price={item.price}
                            quantity={item.quantity}
                            disabled={item.disabled}
                            onClickCountButton={(type) => onClickCountButton(item.id, item.quantity, type)}
                            onClickRemove={() => deleteCartItem(item.id)}
                        />
                    ))}
            </div>
        </WhiteBlock>
    )
}
