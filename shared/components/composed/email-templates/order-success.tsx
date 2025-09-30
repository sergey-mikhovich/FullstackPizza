import { CartItemDto } from '@/shared/services';
import React from 'react';

interface Props {
    orderId: number;
    items: CartItemDto[];
}

export const OrderSuccessTemplate = ({ orderId, items }: Props) => (
    <div>
        <h1>Спасибо за покупку! 🎉</h1>

        <p>Ваш заказ #{orderId} оплачен. Список товаров:</p>

        <hr />

        <ul>
            {items.map((item) => (
                <li key={item.id}>
                    {item.productItem.product.name} | {item.productItem.price} руб x {item.quantity} шт. ={' '}
                    {item.productItem.price * item.quantity} руб
                </li>
            ))}
        </ul>
    </div>
);
