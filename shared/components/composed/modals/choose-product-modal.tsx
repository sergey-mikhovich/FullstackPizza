'use client'

import React from 'react'
import {cn} from '@/shared/lib/utils'
import {Dialog, DialogContent, DialogTitle} from "@/shared/components/ui";
import { useRouter } from 'next/navigation';
import {VisuallyHidden} from "@radix-ui/react-visually-hidden";
import {ChooseProductForm, ChoosePizzaForm} from "@/shared/components/composed";
import {ProductWithRelations} from "@/@types/prisma";

interface Props {
    product: ProductWithRelations
    className?: string
}

export const ChooseProductModal: React.FC<Props> = ({product ,className}) => {
    const router = useRouter()

    const isPizzaForm = Boolean(product.productItems[0].pizzaType)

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
                            />
                        )
                        : (
                            <ChooseProductForm
                                name={product.name}
                                imageUrl={product.imageUrl}
                            />
                        )
                }
            </DialogContent>
        </Dialog>
    )
}
