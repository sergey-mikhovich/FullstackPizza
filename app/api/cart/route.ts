import {NextRequest, NextResponse} from "next/server";
import {prisma} from "@/prisma/prisma-client";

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
        console.error(e);
        return NextResponse.json({message: 'Не удалось получить корзину'}, { status: 500 })
    }
}