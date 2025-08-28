import {pluralizeRu} from "@/shared/lib";

export const getPluralizeCartItemsCount = (count: number) => {
    const countStr = pluralizeRu(count)

    switch (countStr) {
        case 'one':
            return `${count} товар`
        case "two":
        case "few":
            return `${count} товара`
        case "many":
        case "zero":
            return `${count} товаров`
    }
}