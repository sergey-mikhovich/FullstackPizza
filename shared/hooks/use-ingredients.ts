import React from "react";
import {Api} from "../services";
import {Ingredient} from "@prisma/client";

export const useIngredients = () => {
    const [ingredients, setIngredients] = React.useState<Ingredient[]>([]);
    const [loading, setLoading] = React.useState(false);

    React.useEffect(() => {
        async function fetchIngredients() {
            try {
                setLoading(true);
                const ingredients = await Api.ingredients.getAll()
                setIngredients(ingredients)
            } catch (e) {
                console.error(e)
            } finally {
                setLoading(false);
            }
        }

        void fetchIngredients()
    }, [])

    return {ingredients, loading}
}