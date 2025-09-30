'use client';

import React from 'react';
import 'react-dadata/dist/react-dadata.css';
import dynamic from "next/dynamic";

const AddressSuggestions = dynamic(
    () => import ('react-dadata').then((mod) => ({
        default: mod.AddressSuggestions,
    })),
    {
        ssr: false,
        loading: () => <p>Loading...</p>,
    }
)

interface Props {
    onChange?: (value?: string) => void;
}

export const AddressInput: React.FC<Props> = ({ onChange }) => {
    return (
        <AddressSuggestions
            token={process.env.NEXT_PUBLIC_DADATA_API_KEY ?? ''}
            onChange={(data) => onChange?.(data?.value)}
        />
    );
};
