'use client'

import {
    CheckoutAddressForm,
    CheckoutCart,
    CheckoutPersonalForm,
    CheckoutSidebar,
    Container,
    CountButtonType,
    Title
} from "@/shared/components/composed";
import {checkoutFormSchema, CheckoutFormValues} from "@/shared/constants";
import {useCart} from "@/shared/hooks";
import {FormProvider, SubmitHandler, useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {createOrder} from "@/app/actions";
import toast from "react-hot-toast";
import React from "react";
import { Api } from "@/shared/services";
import { useSession } from "next-auth/react";

export default function CheckoutPage() {
    const [submitting, setSubmitting] = React.useState(false);
    const {totalAmount, cartItems, updateCartItemQuantity, deleteCartItem, loading} = useCart()

    const form = useForm<CheckoutFormValues>({
        resolver: zodResolver(checkoutFormSchema),
        defaultValues: {
            email: '',
            firstName: '',
            lastName: '',
            phone: '',
            address: '',
            comment: ''
        }
    })

    const handleOnClickCountButton = (id: number, quantity: number, type: CountButtonType) => {
        const updatedQuantity = type === 'plus' ? quantity + 1 : quantity - 1
        void updateCartItemQuantity(id, updatedQuantity)
    }

    const onSubmit: SubmitHandler<CheckoutFormValues> = async (data) => {
        try {
            setSubmitting(true);
            const url = await createOrder(data)

            toast.error('Заказ успешно оформлен! 📝 Переход на оплату... ', {
                icon: '✅',
            });

            if (url) {
                location.href = url
            }
        } catch (e) {
            console.error(e)
            setSubmitting(false);
            toast.error('Не удалось создать заказ', {
                icon: '❌',
            });
        }
    }

    return (
        <Container className={'mt-10'}>
            <Title text={'Оформление заказа'} size={'lg'} className={'font-extrabold mb-8'}/>

            <FormProvider {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)}>
                    <div className={'flex gap-10'}>
                        <div className={'flex flex-col gap-10 flex-1 mb-20'}>

                            <CheckoutCart
                                loading={loading}
                                cartItems={cartItems}
                                onClickCountButton={handleOnClickCountButton}
                                deleteCartItem={deleteCartItem}/>

                            <CheckoutPersonalForm className={ loading ? 'opacity-40 pointer-events-none': ''}/>

                            <CheckoutAddressForm className={ loading ? 'opacity-40 pointer-events-none': ''}/>
                        </div>

                        <div className={'w-[450px]'}>
                            <CheckoutSidebar
                                totalAmount={totalAmount}
                                loading={submitting || loading}/>
                        </div>
                    </div>
                </form>

            </FormProvider>

        </Container>
    )
}