'use client'

import React from 'react'
import {cn} from '@/shared/lib/utils'
import {Dialog, DialogContent, DialogTitle} from "@/shared/components/ui";
import { useRouter } from 'next/navigation';
import {VisuallyHidden} from "@radix-ui/react-visually-hidden";
import {ChooseProductForm, ChoosePizzaForm} from "@/shared/components/composed";
import {ProductWithRelations} from "@/@types/prisma";
import {useCartStore} from "@/shared/store";
import toast from "react-hot-toast";
import {useShallow} from "zustand/react/shallow";

interface Props {
    product: ProductWithRelations
    className?: string
}

export const ChooseProductModal: React.FC<Props> = ({product ,className}) => {
    const router = useRouter()
    const firstItem = product.productItems[0]
    const isPizzaForm = Boolean(product.productItems[0].pizzaType)
    const [addCartItem, loading] = useCartStore(useShallow(state => [state.addCartItem, state.loading]))

    const onSubmit = async (productItemId?: number, ingredients?: number[]) => {
        try {
            const id = productItemId ?? firstItem.id
            await addCartItem({productItemId: id, ingredients})
            toast.success(`Добавлено: ${product.name}`)
            router.back()
        } catch (e) {
            toast('Не удалось добавить пиццу в корзину')
            console.error(e)
        }
    }

    return (
        <Dialog open={Boolean(product)} onOpenChange={() => router.back()}>
            <DialogContent className={cn('flex p-0 w-full max-w-[1060px] max-h-[calc(100vh-20px)] bg-white overflow-hidden', className)}>
                <VisuallyHidden>
                    <DialogTitle>Dialog Title</DialogTitle>
                </VisuallyHidden>
                {
                    isPizzaForm
                        ? (
                            <ChoosePizzaForm
                                imageUrl={product.imageUrl}
                                name={product.name}
                                ingredients={product.ingredients}
                                productsItems={product.productItems}
                                onSubmit={onSubmit}
                                loading={loading}
                            />
                        )
                        : (
                            <ChooseProductForm
                                name={product.name}
                                price={firstItem.price}
                                imageUrl={product.imageUrl}
                                onSubmit={onSubmit}
                                loading={loading}
                            />
                        )
                }
            </DialogContent>
        </Dialog>
    )
}
