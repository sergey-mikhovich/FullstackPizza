import React from "react";
import qs from "qs";
import {Filters} from "@/shared/hooks/index";
import {useRouter} from "next/navigation";

export const useQueryFilters = ({prices, sizes, pizzaTypes, selectedIngredients}: Filters) => {
    const isMounted = React.useRef(false);
    const router = useRouter()

    React.useEffect(() => {
        if (isMounted.current) {
            const params = {
                ...prices,
                sizes: Array.from(sizes),
                pizzaTypes: Array.from(pizzaTypes),
                ingredients: Array.from(selectedIngredients),
            }

            const query = qs.stringify(params, {arrayFormat: 'comma'})
            router.push(`?${query}`, {scroll: false})
        }

        isMounted.current = true;
    }, [sizes, pizzaTypes, prices, selectedIngredients, router])
}