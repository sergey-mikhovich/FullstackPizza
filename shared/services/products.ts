import {instance} from "./instance";
import { Product } from "@prisma/client";
import {API_ROUTES} from "@/shared/services/constants";

export const search = async (query: string): Promise<Product[]> => {
    return (await instance.get<Product[]>(API_ROUTES.SEARCH_PRODUCTS, { params: { query } })).data
}