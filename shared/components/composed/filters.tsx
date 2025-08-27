'use client'

import React from 'react'
import {cn} from '@/shared/lib/utils'
import {Input} from "@/shared/components/ui";
import {RangeSlider, CheckboxFiltersGroup, Title} from "@/shared/components/composed";
import {useFilters, useIngredients, useQueryFilters} from '@/shared/hooks';

interface Props {
    className?: string
}

export const Filters: React.FC<Props> = ({className}) => {
    const {ingredients, loading} = useIngredients()
    const filters = useFilters()

    useQueryFilters(filters)

    const items = ingredients.map((item) => ({value: String(item.id), text: item.name}))

    return (
        <div className={cn(className)}>
            <Title text={'Фильтрация'} size={'sm'} className='mb-5 font-bold'/>

            {/* Фильтр типа пиццы */}
            <CheckboxFiltersGroup
                title={'Тип теста'}
                name={'pizzaTypes'}
                className={'mb-5'}
                onClickCheckbox={filters.setPizzaType}
                selectedValues={filters.pizzaTypes}
                items={[
                    {text: 'Тонкое', value: '1'},
                    {text: 'Традиционное', value: '2'}
                ]}
            />

            {/* Фильтр размера пиццы */}
            <CheckboxFiltersGroup
                title={'Размеры'}
                name={'sizes'}
                className={'mb-5'}
                onClickCheckbox={filters.setSize}
                selectedValues={filters.sizes}
                items={[
                    {text: '20 см', value: '20'},
                    {text: '30 см', value: '30'},
                    {text: '40 см', value: '40'},
                ]}
            />

            {/* Фильтр цен */}
            <div className='mt-5 border-y border-y-neutral-100 py-6 pb-7'>
                <p className='font-bold mb-3'>Цена от и до:</p>
                <div className='flex gap-3 mb-5'>
                    <Input type={'number'}
                        placeholder={'0'}
                        min={0}
                        max={1000}
                        value={String(filters.prices.priceFrom)}
                        onChange={(e) => filters.setPrice('priceFrom', Number(e.target.value))}
                    />

                    <Input
                        type={'number'}
                        placeholder={'1000'}
                        min={100}
                        max={1000}
                        value={String(filters.prices.priceTo)}
                        onChange={(e) => filters.setPrice('priceTo', Number(e.target.value))}
                    />
                </div>

                <RangeSlider
                    min={0}
                    max={1000}
                    step={10}
                    value={[filters.prices.priceFrom || 0, filters.prices.priceTo || 1000]}
                    onValueChange={([priceFrom, priceTo]) => filters.setPrices({priceFrom, priceTo})}
                />
            </div>

            <CheckboxFiltersGroup
                className='mt-5'
                name={'Ingredients'}
                title={'Ингредиенты'}
                limit={6}
                items={items}
                defaultItems={items.slice(0, 6)}
                loading ={loading}
                onClickCheckbox={filters.setSelectedIngredient}
                selectedValues={filters.selectedIngredients}
            />
        </div>
    )
}
