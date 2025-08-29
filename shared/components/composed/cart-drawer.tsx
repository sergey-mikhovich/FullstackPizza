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
import {ArrowLeft, ArrowRight} from "lucide-react";
import Link from "next/link";
import {CartDrawerItem, CountButtonType, Title} from "@/shared/components/composed";
import {getCartItemDetails, getPluralizeCartItemsCount} from "@/shared/lib";
import {useCartStore} from "@/shared/store";
import {PizzaSize, PizzaType} from "@/shared/constants";
import {useShallow} from "zustand/react/shallow";
import {updateCartItemQuantity} from "@/shared/services/cart";
import Image from "next/image";
import {cn} from "@/shared/lib/utils";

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

            <SheetContent className={cn('flex flex-col justify-between pb-0 bg-[#F4F1EE] gap-0', {'justify-center': totalAmount === 0})}>
                { totalAmount > 0 && (
                    <SheetHeader>
                        <SheetTitle>
                            В корзине <span className={'font-bold'}>{`${getPluralizeCartItemsCount(cartItems.length)}`}</span>
                        </SheetTitle>
                    </SheetHeader>
                )}
                { totalAmount === 0 && <SheetTitle className={'sr-only'}>Корзина пуста</SheetTitle> }

                {
                    totalAmount === 0 && (
                        <div className={'flex flex-col items-center justify-center w-72 mx-auto'}>
                            <Image src={'/assets/images/empty-box.png'} alt={'Empty cart'} width={120} height={120}/>
                            <Title size={'sm'} text={'Корзина пуста'} className={'text-center font-bold my-2'}/>

                            <p className={'text-center text-neutral-500 mb-5'}>
                                Добавьте хотя бы одну пиццу, чтобы совершить заказ
                            </p>

                            <SheetClose asChild>
                                <Button className={'w-56 h-12 text-base'} size={'lg'}>
                                    <ArrowLeft className={'w-5 mr-2'}/>
                                    Вернуться назад
                                </Button>
                            </SheetClose>
                        </div>
                    )
                }

                {
                    totalAmount > 0 && (
                        <>
                            <div className={'overflow-auto scrollbar'}>
                                {
                                    cartItems.map(item => (
                                        <div key={item.id} className={'mb-2'}>
                                            <CartDrawerItem
                                                id={item.id}
                                                imageUrl={item.imageUrl}
                                                details={getCartItemDetails(
                                                    item.pizzaType as PizzaType,
                                                    item.pizzaSize as PizzaSize,
                                                    item.ingredients
                                                )}
                                                disabled={item.disabled}
                                                name={item.name}
                                                price={item.price}
                                                quantity={item.quantity}
                                                onClickCountButton={(type) => handleOnClickCountButton(item.id, item.quantity, type)}
                                                onClickRemove={() => deleteCartItem(item.id)}
                                            />
                                        </div>

                                    ))
                                }
                            </div>


                            <SheetFooter className={'bg-white p-8'}>
                                <div className={'w-full'}>
                                    <div className="flex mb-4">
                            <span className="flex flex-1 text-lg text-neutral-500">
                                Итого
                                <div className="flex-1 border-b border-dashed border-b-neutral-200 relative -top-1 mx-2" />
                            </span>

                                        <span className="font-bold text-lg">{totalAmount} руб</span>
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
                        </>
                    )
                }

            </SheetContent>
        </Sheet>
    )
}
