import { User } from '@prisma/client';
import {instance} from "@/shared/services/instance";

export const getMe = async (): Promise<User> => {
    return (await instance.get<User>('/auth/me')).data
};
