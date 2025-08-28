'use client'

import React, {PropsWithChildren} from 'react'
import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetDescription,
    SheetFooter,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/shared/components/ui"
import {Button} from "@/shared/components/ui";
import {ArrowRight} from "lucide-react";
import Link from "next/link";
import {CartDrawerItem, CountButtonType} from "@/shared/components/composed";
import {getCartItemDetails, getPluralizeCartItemsCount} from "@/shared/lib";
import {useCartStore} from "@/shared/store";
import {PizzaSize, PizzaType} from "@/shared/constants";
import {useShallow} from "zustand/react/shallow";
import {updateCartItemQuantity} from "@/shared/services/cart";

interface Props {
    className?: string
}

export const CartDrawer: React.FC<PropsWithChildren<Props>> = ({className, children}) => {
    const [
        totalAmount,
        fetchCartItems,
        updateCartItemQuantity,
        deleteCartItem,
        cartItems
    ] = useCartStore(useShallow(state => [
        state.totalAmount,
        state.fetchCartItems,
        state.updateCartItemQuantity,
        state.deleteCartItem,
        state.cartItems
    ]))

    console.log("Card items card drawer", cartItems)

    React.useEffect(() => {
        void fetchCartItems()
    }, [])

    const handleOnClickCountButton = (id: number, quantity: number, type: CountButtonType) => {
        const updatedQuantity = type === 'plus' ? quantity + 1 : quantity - 1
        void updateCartItemQuantity(id, updatedQuantity)
    }

    return (
        <Sheet>
            <SheetTrigger asChild>{children}</SheetTrigger>

            <SheetContent className={'flex flex-col justify-between pb-0 bg-[#F4F1EE] gap-0'}>
                <SheetHeader>
                    <SheetTitle>
                        В корзине <span className={'font-bold'}>{getPluralizeCartItemsCount(cartItems.length)}</span>
                    </SheetTitle>
                </SheetHeader>

                <div className={'overflow-auto scrollbar'}>
                    <div className={'mb-2'}>
                        {
                            cartItems.map(item => (
                                <CartDrawerItem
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
                                    onClickCountButton={(type) => handleOnClickCountButton(item.id, item.quantity, type)}
                                    onClickRemove={() => deleteCartItem(item.id)}
                                />
                            ))
                        }
                    </div>
                </div>


                <SheetFooter className={'bg-white p-8'}>
                    <div className={'w-full'}>
                        <div className="flex mb-4">
                            <span className="flex flex-1 text-lg text-neutral-500">
                                Итого
                                <div className="flex-1 border-b border-dashed border-b-neutral-200 relative -top-1 mx-2" />
                            </span>

                            <span className="font-bold text-lg">{totalAmount}</span>
                        </div>

                        <Link href="/cart">
                            <Button
                                type="submit"
                                className="w-full h-12 text-base">
                                Оформить заказ
                                <ArrowRight className="w-5 ml-2" />
                            </Button>
                        </Link>
                    </div>
                </SheetFooter>
            </SheetContent>
        </Sheet>
    )
}
