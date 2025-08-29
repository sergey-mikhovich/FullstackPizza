'use client'

import React from 'react'
import {useCartStore} from "@/shared/store";
import {useShallow} from "zustand/react/shallow";
import toast from "react-hot-toast";
import {ProductWithRelations} from "@/@types/prisma";
import {ChoosePizzaForm} from "@/shared/components/composed/choose-pizza-form";
import {ChooseProductForm} from "@/shared/components/composed/choose-product-form";

interface Props {
    product: ProductWithRelations
    onSubmit?: () => void
    className?: string
}

export const ProductForm: React.FC<Props> = ({product, onSubmit, className}) => {
    const firstItem = product.productItems[0]
    const isPizzaForm = Boolean(product.productItems[0].pizzaType)
    const [addCartItem, loading] = useCartStore(useShallow(state => [state.addCartItem, state.loading]))

    const onHandleSubmit = async (productItemId?: number, ingredients?: number[]) => {
        try {
            const id = productItemId ?? firstItem.id
            await addCartItem({productItemId: id, ingredients})
            toast.success(`Добавлено: ${product.name}`)
            onSubmit?.()
        } catch (e) {
            toast('Не удалось добавить пиццу в корзину')
            console.error(e)
        }
    }

    if (isPizzaForm) {
        return (
            <ChoosePizzaForm
                imageUrl={product.imageUrl}
                name={product.name}
                ingredients={product.ingredients}
                productsItems={product.productItems}
                onSubmit={onHandleSubmit}
                loading={loading}
            />
        )
    }

    return (
        <ChooseProductForm
            name={product.name}
            price={firstItem.price}
            imageUrl={product.imageUrl}
            onSubmit={onHandleSubmit}
            loading={loading}
        />
    )
}
