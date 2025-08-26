'use client'

import React from 'react'
import {cn} from '@/lib/utils'
import {FilterCheckbox, FilterCheckboxProps } from './filter-checkbox'
import {Input} from "@/components/ui";

type Item = FilterCheckboxProps

interface Props {
    title: string
    items: Item[]
    defaultItems: Item[]
    limit?: number
    searchInputPlaceholder?: string
    onChange?: (values: string[]) => void
    defaultValues?: string[]
    className?: string
}

export const CheckboxFiltersGroup: React.FC<Props> = (
    {
        title,
        items,
        defaultItems,
        limit = 5,
        searchInputPlaceholder = 'Поиск...',
        className,
        onChange,
        defaultValues,
    }
: Props) => {
    const [showAll, setShowAll] = React.useState(false)
    const [searchValue, setSearchValue] = React.useState('')

    const handleSearchValue = (e:  React.ChangeEvent<HTMLInputElement>) => {
        setSearchValue(e.target.value)
    }

    const list = showAll ? items.filter(item => item.text.toLowerCase().includes(searchValue.toLowerCase())) : defaultItems.slice(0, limit)

    return (
        <div className={cn(className)}>
            <p className='font-bold mb-3'>{title}</p>

            { showAll && (
                <div className='mb-5'>
                    <Input
                        placeholder={searchInputPlaceholder}
                        className='bg-gray-50 border-none'
                        onChange={handleSearchValue}
                    />
                </div>
                )
            }

            <div className='flex flex-col gap-4 max-h-96 pr-2 overflow-auto scrollbar'>
                { list.map((item, i) => (
                    <FilterCheckbox
                        key={i}
                        text={item.text}
                        value={item.value}
                        onCheckedChange={(ids) => console.log(ids)}
                        endAdornment={item.endAdornment}
                        checked={false}
                    />
                ))}
            </div>

            { items.length > limit && (
                <div className={showAll ? 'border-t border-t-neutral-100 mt-4' : ''}>
                    <button onClick={() => setShowAll(!showAll)} className='text-primary mt-3'>
                        { showAll ? 'Скрыть' : '+ Показать все' }
                    </button>
                </div>
            ) }
        </div>
    )
}
