import {prisma} from "@/prisma/prisma-client";
import {calcCartItemTotalPrice} from "@/shared/lib/calc-cart-item-total-price";

export const updateCartTotalAmount = async (token: string) => {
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

    if (!userCart) {
        return
    }

    const totalAmount = userCart.cartItems.reduce((acc, cartItem) => acc + calcCartItemTotalPrice(cartItem), 0)

    return await prisma.cart.update({
        where: {
            id: userCart.id,
        },
        data: {
            totalAmount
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
}