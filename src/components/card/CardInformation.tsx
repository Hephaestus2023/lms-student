'use client';
import React from 'react';

type BorderVariant = 'none' | 'topGradient' | 'leftAccent' | 'outline';
type TitleSize = 'sm' | 'md' | 'lg' | 'xl';
type TitleWeight = 'normal' | 'semibold' | 'bold' | 'extrabold';

export interface CardInformationProps {
  title?: string;
  description?: string;
  startIcon?: React.ReactNode;

  children?: React.ReactNode;
  borderVariant?: BorderVariant;
  titleSize?: TitleSize;
  titleWeight?: TitleWeight;
  padding?: 'sm' | 'md' | 'lg';
  className?: string;

  actions?: React.ReactNode;
}

function cx(...args: Array<string | false | undefined>) {
  return args.filter(Boolean).join(' ');
}

const titleSizeMap: Record<TitleSize, string> = {
  sm: 'text-sm md:text-base',
  md: 'text-base md:text-lg',
  lg: 'text-lg md:text-xl',
  xl: 'text-2xl md:text-2xl',
};

const paddingMap = {
  sm: 'p-4',
  md: 'p-5 md:p-6',
  lg: 'p-6 md:p-8',
};

const titleWeightMap: Record<TitleWeight, string> = {
  normal: 'font-normal',
  semibold: 'font-semibold',
  bold: 'font-bold',
  extrabold: 'font-extrabold',
};

const CardInformation: React.FC<CardInformationProps> = ({
  title,
  description,
  startIcon,
  children,
  borderVariant = 'outline',
  titleSize = 'md',
  titleWeight = 'semibold',
  padding = 'md',
  className,
  actions,
}) => {
  const base =
    'rounded-md border bg-theme-surface backdrop-blur-md shadow-lg border-theme-primary  transition-all duration-200 relative overflow-hidden';

  const borderDecor =
    borderVariant === 'topGradient'
      ? "before:content-[''] before:absolute before:top-0 before:left-0 before:w-full before:h-1 before:bg-gradient-to-r before:from-theme-primary before:to-theme-text-active"
      : borderVariant === 'leftAccent'
        ? "before:content-[''] before:absolute before:top-0 before:left-0 before:w-1 before:h-full before:bg-theme-primary/90"
        : '';

  const containerCls = cx(base, paddingMap[padding], borderDecor, className);

  return (
    <section className={containerCls}>
      <header className="flex items-center gap-2 mb-3">
        {startIcon && <span className="text-theme-secondary">{startIcon}</span>}
        <h1 className={cx('text-theme-primary tracking-tight', titleSizeMap[titleSize], titleWeightMap[titleWeight])}>
          {title}
        </h1>
      </header>
      {actions ? <div className="flex items-center gap-2">{actions}</div> : null}
      <div className=" text-sm md:text-base leading-relaxed">
        <p>{description}</p>
        {children}
      </div>
    </section>
  );
};

export default CardInformation;
