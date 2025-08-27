import React from "react";
import qs from "qs";
import {Filters} from "@/shared/hooks/index";
import {useRouter} from "next/navigation";

export const useQueryFilters = ({prices, sizes, pizzaTypes, selectedIngredients}: Filters) => {
    const router = useRouter()

    React.useEffect(() => {
        const params = {
            ...prices,
            sizes: Array.from(sizes),
            pizzaTypes: Array.from(pizzaTypes),
            selectedIngredients: Array.from(selectedIngredients),
        }

        const query = qs.stringify(params, {arrayFormat: 'comma'})
        router.push(`?${query}`, {scroll: false})
    }, [sizes, pizzaTypes, prices, selectedIngredients, router])
}