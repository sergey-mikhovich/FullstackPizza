import { cn } from '@/shared/lib/utils';
import React from 'react';
import {CountIconButton, IconButtonProps} from './count-icon-button';

export type CountButtonType = 'plus' | 'minus'

interface CountButtonProps {
  value?: number;
  size?: IconButtonProps['size'];
  onClick?: (type: CountButtonType) => void;
  className?: string;
}

export const CountButton: React.FC<CountButtonProps> = ({
  className,
  onClick,
  value = 1,
  size = 'sm',
}) => {
  return (
    <div className={cn('inline-flex items-center justify-between gap-3', className)}>
      <CountIconButton
        onClick={() => onClick?.('minus')}
        disabled={value === 1}
        size={size}
        type="minus"
      />

      <b className={size === 'sm' ? 'text-sm' : 'text-md'}>{value}</b>

      <CountIconButton onClick={() => onClick?.('plus')} size={size} type="plus" />
    </div>
  );
};
