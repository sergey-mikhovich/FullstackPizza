import { PaymentCallbackData } from '@/@types/yookassa';
import { prisma } from '@/prisma/prisma-client';
import { OrderSuccessTemplate } from '@/shared/components';
import { sendEmail } from '@/shared/lib';
import { CartItemDto } from '@/shared/services';
import { OrderStatus } from '@prisma/client';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
    try {
        const body = (await req.json()) as PaymentCallbackData;

        const order = await prisma.order.findFirst({
            where: {
                id: Number(body.object.metadata.order_id),
            },
        });

        if (!order) {
            return NextResponse.json({ message: 'Order not found' }, { status: 400 });
        }

        const isSucceeded = body.object.status === 'succeeded';

        await prisma.order.update({
            where: {
                id: order.id,
            },
            data: {
                status: isSucceeded ? OrderStatus.SUCCEEDED : OrderStatus.CANCELLED
            },
        });

        const items = JSON.parse(order?.items as string) as CartItemDto[];

        if (isSucceeded) {
            // await sendEmail(
            //     order.email,
            //     'Next Pizza / Ваш заказ успешно оформлен 🎉',
            //     OrderSuccessTemplate({ orderId: order.id, items }),
            // );
            return NextResponse.json({message: 'Success'})
        } else {
            return NextResponse.json({message: 'Paid failed'}, { status: 400 })
            // Письмо о неуспешной оплате
        }
    } catch (error) {
        console.error('[Checkout Callback] Error:', error);
        return NextResponse.json({ message: 'Server error' }, { status: 500 });
    }
}
