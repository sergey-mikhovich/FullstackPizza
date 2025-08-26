import {useRouter, useSearchParams} from "next/navigation";
import {useSet} from "react-use";
import React from "react";

interface PriceProps {
    priceFrom?: number
    priceTo?: number
}

interface QueryFilters extends PriceProps {
    pizzaTypes: string,
    sizes: string,
    ingredients: string,
}

export interface Filters {
    sizes: Set<string>
    pizzaTypes: Set<string>
    selectedIngredients: Set<string>
    prices: PriceProps
}

interface ReturnProps extends Filters {
    setPrice: (name: keyof PriceProps, value: number) => void
    setPrices: (prices: PriceProps) => void
    setPizzaType: (value: string) => void
    setSize: (value: string) => void
    setSelectedIngredient: (value: string) => void
}

export const useFilters = (): ReturnProps => {
    const searchParams = useSearchParams() as unknown as Map<keyof QueryFilters, string>

    const [selectedIngredients, {toggle: toggleIngredient}] = useSet(
        new Set<string>(searchParams.get('ingredients')?.split(','))
    )

    const [sizes, {toggle: toggleSize}] = useSet(new Set<string>(
        searchParams.get('sizes') ? searchParams.get('sizes')?.split(',') : []
    ))

    const [pizzaTypes, {toggle: togglePizzaType}] = useSet(new Set<string>(
        searchParams.get('pizzaTypes') ? searchParams.get('pizzaTypes')?.split(',') : []
    ))

    const [prices, setPrices] = React.useState<PriceProps>({
        priceFrom: Number(searchParams.get('priceFrom')) || undefined,
        priceTo: Number(searchParams.get('priceTo')) || undefined,
    })

    const updatePrice = (name: keyof PriceProps, value: number) => {
        setPrices({...prices, [name]: value})
    }

    return {
        selectedIngredients,
        sizes,
        pizzaTypes,
        prices,
        setPrice: updatePrice,
        setPrices,
        setPizzaType: togglePizzaType,
        setSize: toggleSize,
        setSelectedIngredient: toggleIngredient
    }
}