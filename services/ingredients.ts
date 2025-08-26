import {instance} from "@/services/instance";
import { Ingredient } from "@prisma/client";
import {API_ROUTES} from "@/services/constants";

export const getAll = async (): Promise<Ingredient[]> => {
    return (await instance.get<Ingredient[]>(API_ROUTES.INGREDIENTS)).data
}