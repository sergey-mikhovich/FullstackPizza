import {pizzaSizes, PizzaType} from "@/shared/constants";
import {ProductItem} from "@prisma/client";
import {Variant} from "@/shared/components/composed";

export const getAvailablePizzaSizes = (type: PizzaType, productsItems: ProductItem[]): Variant[] => {
    const filteredPizzasByType = productsItems.filter(item => item.pizzaType === type)

    return pizzaSizes.map(pizzaSize => ({
        name: pizzaSize.name,
        value: pizzaSize.value,
        disabled: !filteredPizzasByType.some(pizza => Number(pizza.size) === Number(pizzaSize.value))
    }))
}