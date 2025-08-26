import {Ingredient} from "@prisma/client";
import React from "react";
import {Api} from "@/services";
import {useSet} from "react-use";

type IngredientItem = Pick<Ingredient, 'id' | 'name'>

interface ReturnProps {
    ingredients: IngredientItem[];
    loading: boolean;
    selectedIds: Set<string>;
    toggleId: (id: string) => void;
}

export const useFilterIngredients = (): ReturnProps => {
    const [ingredients, setIngredients] = React.useState<ReturnProps['ingredients']>([]);
    const [loading, setLoading] = React.useState(false);

    const [selectedIds, {toggle}] = useSet(new Set<string>([]))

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

    return {ingredients, loading, selectedIds, toggleId: toggle};
}