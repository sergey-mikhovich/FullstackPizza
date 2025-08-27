import {mapPizzaType, PizzaSize, PizzaType} from "@/shared/constants";
import {calcTotalPizzaPrice} from "@/shared/lib/calc-total-pizza-price";
import {Ingredient, ProductItem} from "@prisma/client";

export const getPizzaDetails = (
    size: PizzaSize,
    type: PizzaType,
    ingredients: Ingredient[],
    productsItems: ProductItem[],
    selectedIngredients: Set<number>
) => {
    const textDetails = `${size} см, ${mapPizzaType[type]} тесто`
    const totalPrice = calcTotalPizzaPrice(type, size, productsItems, ingredients, selectedIngredients)

    return {textDetails, totalPrice}
}