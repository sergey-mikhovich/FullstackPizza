import {prisma} from "@/prisma/prisma-client";
import {notFound} from "next/navigation";
import {Container, ProductForm} from "@/shared/components/composed";
import React from "react";

export default async function ProductPage({params}: { params: Promise<{ id: string }> }) {
    const {id} = await params

    const product = await prisma.product.findFirst({
        where: {
            id: Number(id)
        },
        include: {
            ingredients: true,
            category: {
                include: {
                    products: {
                        include: {
                            productItems: true,
                        },
                    },
                },
            },
            productItems: true,
        },
    });

    if (!product) {
        return notFound();
    }

    return (
        <Container className={'flex flex-col my-10'}>
            <ProductForm product={product}/>
        </Container>
    )
}