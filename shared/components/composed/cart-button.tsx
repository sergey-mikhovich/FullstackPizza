import React from 'react'
import {cn} from '@/shared/lib/utils'
import {Button} from "@/shared/components/ui";
import {ArrowRight, ShoppingCart} from "lucide-react";
import {CartDrawer} from "@/shared/components/composed";

interface Props {
    className?: string
}

export const CartButton: React.FC<Props> = ({className}) => {
    return (
        <CartDrawer>
            <Button className={cn('group relative', className)}>
                <b>520р</b>
                <span className='h-full w-[1px] bg-white/30 mx-3'></span>
                <div className='flex items-center gap-1 transition duration-300 group-hover:opacity-0'>
                    <ShoppingCart className='size-4 relative' strokeWidth={2}/>
                    <b>3</b>
                </div>
                <ArrowRight
                    className='absolute right-5 transition duration-300 -translate-x-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-0'/>
            </Button>
        </CartDrawer>
    )
}
