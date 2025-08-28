import {NextRequest, NextResponse} from "next/server";
import {prisma} from "@/prisma/prisma-client";
import {updateCartTotalAmount} from "@/shared/lib";

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const id = Number((await params).id)
        const body = (await req.json()) as { quantity: number };
        const token = req.cookies.get('cartToken')?.value

        if (!token) {
            return NextResponse.json({ error: 'Cart token not found' })
        }

        const cartItem = await prisma.cartItem.findFirst({
            where: {
                id
            }
        })

        if (!cartItem) {
            return NextResponse.json({ error: 'Cart item not found' })
        }

        await prisma.cartItem.update({
            where: {
                id
            },
            data: {
                quantity: body.quantity
            }
        })

        const updatedUserCart = await updateCartTotalAmount(token)

        return NextResponse.json(updatedUserCart)
    } catch (e) {
        console.error('[CART_PATCH] Server error', e)
        return NextResponse.json({message: 'Не удалось обновить корзину'}, { status: 500 })
    }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const id = Number((await params).id)
        const token = req.cookies.get('cartToken')?.value

        if (!token) {
            return NextResponse.json({ error: 'Cart token not found' })
        }

        const cartItem = await prisma.cartItem.findFirst({
            where: {
                id
            }
        })

        if (!cartItem) {
            return NextResponse.json({ error: 'Cart item not found' })
        }

        await prisma.cartItem.delete({
            where: {
                id
            }
        })

        const updatedUserCart = await updateCartTotalAmount(token)

        return NextResponse.json(updatedUserCart)
    } catch (e) {
        console.error('[CART_DELETE] Server error', e)
        return NextResponse.json({message: 'Не удалось удалить продукт'}, { status: 500 })
    }
}