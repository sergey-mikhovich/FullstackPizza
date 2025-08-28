import {NextRequest, NextResponse} from "next/server";
import {prisma} from "@/prisma/prisma-client";
import {findOrCreateCart, updateCartTotalAmount} from "@/shared/lib";
import {CreateCartItemDto} from "@/shared/services";
import crypto from "crypto";

export async function GET(req: NextRequest) {
    try {
        const token = req.cookies.get('cartToken')?.value

        if (!token) {
            return NextResponse.json({totalAmount: 0, productItems: []})
        }

        const userCart = await prisma.cart.findFirst({
            where: {
                token
            },
            include: {
                cartItems: {
                    orderBy: {
                        createdAt: 'desc',
                    },
                    include: {
                        productItem: {
                            include: {
                                product: true
                            }
                        },
                        ingredients: true
                    }
                }
            }
        })

        return NextResponse.json(userCart)
    } catch (e) {
        console.error('[CART_GET] Server error', e)
        return NextResponse.json({message: 'Не удалось получить корзину'}, { status: 500 })
    }
}

export async function POST(req: NextRequest) {
    try {
        let token = req.cookies.get('cartToken')?.value

        if (!token) {
            token = crypto.randomUUID()
        }

        const userCart = await findOrCreateCart(token)

        const data = (await req.json()) as CreateCartItemDto

        const foundCartItem = await prisma.cartItem.findFirst({
            where: {
                cartId: userCart.id,
                productItemId: data.productItemId,
                ingredients: {
                    every: {
                        id: {
                            in: data.ingredients
                        }
                    }
                }
            },
            include: {
                ingredients: true
            }
        })

        const ingredientsEquals = foundCartItem?.ingredients.length === data.ingredients?.length

        if (foundCartItem && ingredientsEquals) {
            // Если товар был найден - увеличиваем количество на единицу

            await prisma.cartItem.update({
                where: {
                    id: foundCartItem.id,
                },
                data: {
                    quantity: foundCartItem.quantity + 1
                }
            })
        } else {
            // Если товар не найден - создаем его

            await prisma.cartItem.create({
                data: {
                    productItemId: data.productItemId,
                    cartId: userCart.id,
                    ingredients: {
                        connect: data.ingredients?.map(id => ({id}))
                    }
                }
            })
        }

        const updatedUserCart = await updateCartTotalAmount(token)
        const response = NextResponse.json(updatedUserCart)
        response.cookies.set('cartToken', token)
        return response

    } catch (e) {
        console.error('[CART_POST] Server error', e)
        return NextResponse.json({message: 'Не удалось создать корзину'}, { status: 500 })
    }
}