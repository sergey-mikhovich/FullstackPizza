import React from 'react';

interface Props {
    code: string;
}

export const VerificationUserTemplate = ({ code }: Props) => (
    <div>
        <p>
            Код подтверждения: <h2>{code}</h2>
        </p>

        <p>
            <a href={`${process.env.NEXT_PUBLIC_BASE_URL}/api/auth/verify?code=${code}`}>Подтвердить регистрацию</a>
        </p>
    </div>
);
