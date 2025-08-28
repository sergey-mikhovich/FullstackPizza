import {prisma} from "@/prisma/prisma-client";

export const findOrCreateCart = async (token: string) => {
    let userCart = await prisma.cart.findFirst({
        where: {
            token
        }
    })

    console.log("Found user cart: ", userCart, "Token: ", token)

    if (!userCart) {
        userCart = await prisma.cart.create({
            data: {
                token
            }
        })
    }

    return userCart
}