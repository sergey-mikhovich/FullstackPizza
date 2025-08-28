'use client'

import React from 'react'
import {cn} from '@/shared/lib/utils'
import {GroupVariants, IngredientItem, PizzaImage, Title} from "@/shared/components/composed";
import {Button} from "@/shared/components/ui";
import {PizzaSize, PizzaType, pizzaTypes} from "@/shared/constants";
import {Ingredient, ProductItem} from '@prisma/client';
import {usePizzaOptions} from "@/shared/hooks";
import {getPizzaDetails} from "@/shared/lib";

interface Props {
    imageUrl: string
    name: string
    loading?: boolean
    ingredients: Ingredient[]
    productsItems: ProductItem[]
    onSubmit: (productItemId: number, ingredients: number[]) => void
    className?: string
}

export const ChoosePizzaForm: React.FC<Props> = (
    {
        imageUrl,
        name,
        loading,
        ingredients,
        productsItems,
        onSubmit,
        className
    }
) => {
    const {size, type, selectedIngredients, availableSizes, currentProductId, setSize, setType, addIngredient} =
        usePizzaOptions(productsItems)

    const {textDetails, totalPrice} = getPizzaDetails(size, type, ingredients, productsItems, selectedIngredients)

    const handleOnClickAddCart = () => {
        if (currentProductId) {
            onSubmit(currentProductId, Array.from(selectedIngredients))
        }
    }

    return (
        <div className={cn('flex flex-1', className)}>
            <PizzaImage imageUrl={imageUrl} size={size}/>

            <div className={'flex flex-col'}>
                <div className={'w-[490px] bg-white p-7 pb-0 overflow-auto scrollbar'}>
                    <Title text={name} size={'md'} className={'font-extrabold mb-1'}/>

                    <p className={'text-gray-400'}>{textDetails}</p>

                    <div className={'flex flex-col gap-5 mt-5'}>
                        <GroupVariants
                            items={availableSizes}
                            value={String(size)}
                            onClick={(value) => setSize(Number(value) as PizzaSize)}/>

                        <GroupVariants
                            items={pizzaTypes}
                            value={String(type)}
                            onClick={(value) => setType(Number(value) as PizzaType)}/>
                    </div>

                    <div className={'bg-gray-50 p-5 rounded-md mt-5'}>
                        <div className={'grid grid-cols-3 gap-3'}>
                            {
                                ingredients.map(ingredient => (
                                    <IngredientItem
                                        key={ingredient.id}
                                        name={ingredient.name}
                                        price={ingredient.price}
                                        imageUrl={ingredient.imageUrl}
                                        onClick={() => addIngredient(ingredient.id)}
                                        active={selectedIngredients.has(ingredient.id)}
                                    />
                                ))
                            }
                        </div>
                    </div>
                </div>

                <div className={'w-full p-7 bg-white'}>
                    <Button
                        loading={loading}
                        onClick={handleOnClickAddCart}
                        className={'h-[55px] px-10 text-base rounded-[18px] w-full'}
                    >
                        Добавить в корзину за {totalPrice} руб
                    </Button>
                </div>

            </div>
        </div>
    )
}
