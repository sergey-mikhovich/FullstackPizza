'use server'

import {CheckoutFormValues} from "@/shared/constants";
import {prisma} from "@/prisma/prisma-client";
import {OrderStatus, Prisma} from "@prisma/client";
import {cookies} from "next/headers";
import {sendEmail} from "@/shared/lib";
import {PayOrderTemplate, VerificationUserTemplate} from "@/shared/components";
import {getUserSession} from "@/shared/lib/get-user-session";
import {hashSync} from "bcrypt";

export async function createOrder(data: CheckoutFormValues) {
    try {
        const cookieStore = await cookies()
        const token = cookieStore.get('cartToken')?.value

        if (!token) {
            throw new Error('Cart token not found')
        }

        /* Находим корзину по токену */
        const userCart = await prisma.cart.findFirst({
            include: {
                user: true,
                cartItems: {
                    include: {
                        ingredients: true,
                        productItem: {
                            include: {
                                product: true,
                            }
                        }
                    }
                }
            },
            where: {
                token
            }
        })

        /* Если корзина не найдена возращаем ошибку */
        if (!userCart) {
            throw new Error('Cart not found')
        }

        /* Если корзина пустая возращаем ошибку */
        if (userCart.totalAmount === 0) {
            throw new Error('Cart is empty')
        }

        /* Создаем заказ */
        const order = await prisma.order.create({
            data: {
                fullName: data.firstName + ' ' + data.lastName,
                email: data.email,
                phone: data.phone,
                address: data.address,
                comment: data.comment,
                totalAmount: userCart.totalAmount,
                status: OrderStatus.PENDING,
                items: JSON.stringify(userCart.cartItems),
                token,
            }
        })

        /* Очищаем корзину */
        await prisma.cart.update({
            where: {
                id: userCart.id,
            },
            data: {
                totalAmount: 0
            }
        })

        await prisma.cartItem.deleteMany({
            where: {
                cartId: userCart.id,
            }
        })

        // const paymentData = await createPayment({
        //     amount: order.totalAmount,
        //     orderId: order.id,
        //     description: 'Оплата заказа #' + order.id,
        // })
        //
        // if (!paymentData) {
        //     throw new Error('Payment data not found')
        // }

        // await prisma.order.update({
        //     where: {
        //         id: order.id,
        //     },
        //     data: {
        //         paymentId: paymentData.id,
        //     }
        // })

        const paymentUrl = process.env.NEXT_PUBLIC_BASE_URL || ''//paymentData.confirmation.confirmation_url;

        // await sendEmail(
        //     data.email,
        //     'Next Pizza / Оплатите заказ #' + order.id,
        //     PayOrderTemplate({
        //         orderId: order.id,
        //         totalAmount: order.totalAmount,
        //         paymentUrl: 'https://resend.com/docs/send-with-nextjs',
        //     })
        // )

        return process.env.NEXT_PUBLIC_BASE_URL || ''
    } catch (e) {
        console.error('[CreateOrder] Server error', e)
    }
}

export async function updateUserInfo(body: Prisma.UserUpdateInput) {
    try {
        const currentUser = await getUserSession();

        if (!currentUser) {
            throw new Error('Пользователь не найден');
        }

        const findUser = await prisma.user.findFirst({
            where: {
                id: Number(currentUser.id),
            },
        });

        await prisma.user.update({
            where: {
                id: Number(currentUser.id),
            },
            data: {
                fullName: body.fullName,
                email: body.email,
                password: body.password ? hashSync(body.password as string, 10) : findUser?.password,
            },
        });
    } catch (err) {
        console.error('Error [UPDATE_USER]', err);
        throw err;
    }
}

export async function registerUser(body: Prisma.UserCreateInput) {
    try {
        const user = await prisma.user.findFirst({
            where: {
                email: body.email,
            },
        });

        if (user) {
            if (!user.verified) {
                throw new Error('Почта не подтверждена');
            }

            throw new Error('Пользователь уже существует');
        }

        const createdUser = await prisma.user.create({
            data: {
                fullName: body.fullName,
                email: body.email,
                password: hashSync(body.password, 10),
            },
        });

        const code = Math.floor(100000 + Math.random() * 900000).toString();

        await prisma.verificationCode.create({
            data: {
                code,
                userId: createdUser.id,
            },
        });

        // await sendEmail(
        //     createdUser.email,
        //     'Next Pizza / 📝 Подтверждение регистрации',
        //     VerificationUserTemplate({
        //         code,
        //     }),
        // );
    } catch (err) {
        console.error('Error [CREATE_USER]', err);
        throw err;
    }
}