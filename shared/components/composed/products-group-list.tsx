'use client'

import React, {RefObject} from 'react'
import {cn} from '@/shared/lib/utils'
import {ProductCard, Title} from '@/shared/components/composed'

import {useIntersection} from 'react-use'
import { useCategoryStore } from '@/shared/store'
import {ProductWithRelations} from "@/@types/prisma";

interface Props {
    title: string
    items: ProductWithRelations[]
    className?: string
    listClassName?: string
    categoryId: number
}

export const ProductsGroupList: React.FC<Props> = (
    {
        title,
        items,
        className,
        listClassName,
        categoryId,
    }
) => {
    const setActiveCategoryId = useCategoryStore((state) => state.setActiveId)
    const intersectionRef = React.useRef<RefObject<HTMLElement>>(null);

    // @ts-ignore
    const intersection = useIntersection(intersectionRef, {
        threshold: 0.6
    });

    React.useEffect(() => {
        if (intersection?.isIntersecting) {
            setActiveCategoryId(categoryId)
        }
    }, [intersection?.isIntersecting, title, categoryId])

    return (
        // @ts-ignore
        <div className={cn('scroll-mt-[var(--app-bar-height)]', className)} id={title} ref={intersectionRef} >
            <Title text={title} size={'lg'} className={'font-extrabold mb-5'}/>

            <div className={cn('grid grid-cols-3 gap-[50px]', listClassName)}>
                {
                    items.map((product, i) => (
                      <ProductCard
                          key={product.id}
                          id={product.id}
                          name={product.name}
                          price={product.productItems[0].price}
                          imageUrl={product.imageUrl}
                          ingredients={product.ingredients}
                      />
                    ))
                }
            </div>
        </div>
    )
}
