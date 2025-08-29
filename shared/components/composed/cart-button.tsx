'use client'

import React from 'react'
import {cn} from '@/shared/lib/utils'
import {Button} from "@/shared/components/ui";
import {ArrowRight, ShoppingCart} from "lucide-react";
import {CartDrawer} from "@/shared/components/composed";
import {useCartStore} from "@/shared/store";
import {useShallow} from "zustand/react/shallow";

interface Props {
    className?: string
}

export const CartButton: React.FC<Props> = ({className}) => {
    const [totalAmount, cartItems, loading] = useCartStore(useShallow((state) => [
        state.totalAmount,
        state.cartItems,
        state.loading,
    ]));

    return (
        <CartDrawer>
            <Button loading={loading} className={cn('group relative', {'w-[105px]': loading}, className)}>
                <b>{totalAmount} руб</b>
                <span className='h-full w-[1px] bg-white/30 mx-3'></span>
                <div className='flex items-center gap-1 transition duration-300 group-hover:opacity-0'>
                    <ShoppingCart className='size-4 relative' strokeWidth={2}/>
                    <b>{cartItems.length}</b>
                </div>
                <ArrowRight
                    className='absolute right-5 transition duration-300 -translate-x-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-0'/>
            </Button>
        </CartDrawer>
    )
}
