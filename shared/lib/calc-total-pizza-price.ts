import {PizzaSize, PizzaType} from "@/shared/constants";
import {Ingredient, ProductItem} from "@prisma/client";

/**
 * Функция для подсчета общей стоимости пиццы
 *
 * @param type - тип теста
 * @param size - размер теста
 * @param productsItems - списко вариаций
 * @param ingredients - список ингредиентов
 * @param selectedIngredients - список выбранных ингредиентов
 *
 * @return общую стоимость
 */
export const calcTotalPizzaPrice = (
    type: PizzaType,
    size: PizzaSize,
    productsItems: ProductItem[],
    ingredients: Ingredient[],
    selectedIngredients: Set<Number>
): number => {
    const pizzaPrice = productsItems.find(item => item.pizzaType === type && item.size === size)?.price || 0
    const totalIngredientsPrice = ingredients
        .filter(ingredient => selectedIngredients.has(ingredient.id))
        .reduce((acc, ingredient) => acc + ingredient.price, 0)

    return pizzaPrice + totalIngredientsPrice
}