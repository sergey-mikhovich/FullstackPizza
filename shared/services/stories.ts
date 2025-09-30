import { Story, StoryItem } from '@prisma/client';
import {instance} from "@/shared/services/instance";

export type StoryWithRelations = Story & {
    items: StoryItem[];
};

export const getAll = async () => {
    return (await instance.get<StoryWithRelations[]>('/stories')).data
};
