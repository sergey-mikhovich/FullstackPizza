import React from 'react'
import {cn} from '@/lib/utils'
import {Input} from "@/components/ui";
import {RangeSlider, CheckboxFiltersGroup, FilterCheckbox, Title} from "@/components/shared";

interface Props {
    className?: string
}

export const Filters: React.FC<Props> = ({className}) => {
    return (
        <div className={cn(className)}>
            <Title text={'Фильтрация'} size={'sm'} className='mb-5 font-bold'/>

            {/* Верхние чекбоксы */}
            <div className='flex flex-col gap-4'>
                <FilterCheckbox text={'Можно собирать'} value={"1"}/>
                <FilterCheckbox text={'Новинки'} value={"2"}/>
            </div>

            {/* Фильтр цен */}
            <div className='mt-5 border-y border-y-neutral-100 py-6 pb-7'>
                <p className='font-bold mb-3'>Цена от и до:</p>
                <div className='flex gap-3 mb-5'>
                    <Input type={'number'} placeholder={'0'} min={0} max={30000} defaultValue={0}/>
                    <Input type={'number'} placeholder={'30000'} min={100} max={30000} defaultValue={100}/>
                </div>

                <RangeSlider min={0} max={30000} step={10} value={[0, 30000]}/>
            </div>

            <CheckboxFiltersGroup
                className='mt-5'
                title={'Ингредиенты'}
                limit={6}
                items={[
                    {
                        text: 'Сырный соус',
                        value: "1"
                    },
                    {
                        text: 'Моцарелла',
                        value: "2"
                    },
                    {
                        text: 'Чеснок',
                        value: "3"
                    },
                    {
                        text: 'Соленые огурчики',
                        value: "4"
                    },
                    {
                        text: 'Красный лук',
                        value: "5"
                    },
                    {
                        text: 'Томаты',
                        value: "6"
                    },
                    {
                        text: 'Сырный соус',
                        value: "1"
                    },
                    {
                        text: 'Моцарелла',
                        value: "2"
                    },
                    {
                        text: 'Чеснок',
                        value: "3"
                    },
                    {
                        text: 'Соленые огурчики',
                        value: "4"
                    },
                    {
                        text: 'Красный лук',
                        value: "5"
                    },
                    {
                        text: 'Томаты',
                        value: "6"
                    },
                ]}
                defaultItems={[
                    {
                        text: 'Сырный соус',
                        value: "1"
                    },
                    {
                        text: 'Моцарелла',
                        value: "2"
                    },
                    {
                        text: 'Чеснок',
                        value: "3"
                    },
                    {
                        text: 'Соленые огурчики',
                        value: "4"
                    },
                    {
                        text: 'Красный лук',
                        value: "5"
                    },
                    {
                        text: 'Томаты',
                        value: "6"
                    },

                ]}
            />
        </div>
    )
}
