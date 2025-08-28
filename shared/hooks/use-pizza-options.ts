import React from "react";
import {PizzaSize, PizzaType} from "@/shared/constants";
import {Variant} from "@/shared/components/composed";
import {useSet} from "react-use";
import {getAvailablePizzaSizes} from "@/shared/lib";
import {ProductItem} from "@prisma/client";

interface ReturnProps {
    size: PizzaSize
    type: PizzaType;
    selectedIngredients: Set<number>;
    availableSizes: Variant[]
    currentProductId?: number
    setSize: (size: PizzaSize) => void;
    setType: (type: PizzaType) => void;
    addIngredient: (id: number) => void;
}

export const usePizzaOptions = (productItems: ProductItem[]): ReturnProps => {
    const [size, setSize] = React.useState<PizzaSize>(20)
    const [type, setType] = React.useState<PizzaType>(1)

    const [selectedIngredients, {toggle: addIngredient}] = useSet(new Set<number>([]))

    const availableSizes = getAvailablePizzaSizes(type, productItems)

    const currentProductId = productItems.find(item => item.pizzaType === type && item.size === size)?.id

    React.useEffect(() => {
        const currentSizeExist = availableSizes.some(item => Number(item.value) === size && !item.disabled)

        if (currentSizeExist) return

        const availableSize = availableSizes.find(size => !size.disabled)

        if (availableSize && !currentSizeExist) {
            setSize(Number(availableSize.value) as PizzaSize)
        }
    }, [type])

    return {size, type, selectedIngredients, availableSizes, currentProductId, setSize, setType, addIngredient}
}