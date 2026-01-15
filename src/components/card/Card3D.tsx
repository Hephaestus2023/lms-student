'use client';

import React, {
  createContext,
  useState,
  useContext,
  useRef,
  useEffect,
  type CSSProperties,
  type Dispatch,
  type SetStateAction,
  type ElementType,
  type ComponentPropsWithoutRef,
} from 'react';
import { cn } from '@/lib/utils';

type MouseEnterCtx = [boolean, Dispatch<SetStateAction<boolean>>];

const MouseEnterContext = createContext<MouseEnterCtx | undefined>(undefined);

interface CardContainerProps {
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
  perspective?: number;
  tiltDivide?: number;
}

export const CardContainer: React.FC<CardContainerProps> = ({
  children,
  className,
  containerClassName,
  perspective = 1000,
  tiltDivide = 30,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isMouseEntered, setIsMouseEntered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;

    const { left, top, width, height } = el.getBoundingClientRect();
    const x = (e.clientX - left - width / 2) / tiltDivide;
    const y = (e.clientY - top - height / 2) / tiltDivide;

    el.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`;
  };

  const handleMouseEnter = () => {
    setIsMouseEntered(true);
  };

  const handleMouseLeave = () => {
    const el = containerRef.current;
    setIsMouseEntered(false);
    if (el) {
      el.style.transform = `rotateY(0deg) rotateX(0deg)`;
    }
  };

  return (
    <MouseEnterContext.Provider value={[isMouseEntered, setIsMouseEntered]}>
      <div
        className={cn('flex items-center justify-center', containerClassName)}
        style={{ perspective: `${perspective}px` } as CSSProperties}
      >
        <div
          ref={containerRef}
          onMouseEnter={handleMouseEnter}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className={cn('relative flex items-center justify-center transition-all duration-200 ease-linear', className)}
          style={{ transformStyle: 'preserve-3d' } as CSSProperties}
        >
          {children}
        </div>
      </div>
    </MouseEnterContext.Provider>
  );
};
CardContainer.displayName = 'CardContainer';

/* =========================
 * CardBody
 * ========================= */
interface CardBodyProps {
  children: React.ReactNode;
  className?: string;
}

export const CardBody: React.FC<CardBodyProps> = ({ children, className }) => {
  return (
    <div className={cn('w-full [transform-style:preserve-3d] [&>*]:[transform-style:preserve-3d]', className)}>
      {children}
    </div>
  );
};
CardBody.displayName = 'CardBody';

/* =========================
 * CardItem (polymorphic)
 * ========================= */
type CardItemBaseProps = {
  className?: string;
  children?: React.ReactNode;
  /** px */
  translateX?: number;
  /** px */
  translateY?: number;
  /** px */
  translateZ?: number;
  /** deg */
  rotateX?: number;
  /** deg */
  rotateY?: number;
  /** deg */
  rotateZ?: number;
};

type PolymorphicProps<T extends ElementType> = {
  as?: T;
} & CardItemBaseProps &
  Omit<ComponentPropsWithoutRef<T>, keyof CardItemBaseProps | 'as' | 'className' | 'children'>;

export function CardItem<T extends ElementType = 'div'>({
  as,
  className,
  children,
  translateX = 0,
  translateY = 0,
  translateZ = 0,
  rotateX = 0,
  rotateY = 0,
  rotateZ = 0,
  ...rest
}: PolymorphicProps<T>) {
  const Tag = (as ?? 'div') as ElementType;
  const ref = useRef<HTMLElement | null>(null);
  const [isMouseEntered] = useMouseEnter();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (isMouseEntered) {
      el.style.transform = `translateX(${translateX}px) translateY(${translateY}px) translateZ(${translateZ}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg)`;
    } else {
      el.style.transform = 'translateX(0px) translateY(0px) translateZ(0px) rotateX(0deg) rotateY(0deg) rotateZ(0deg)';
    }
  }, [isMouseEntered, translateX, translateY, translateZ, rotateX, rotateY, rotateZ]);

  return (
    <Tag
      ref={ref as unknown as React.Ref<any>}
      className={cn('w-fit transition duration-200 ease-linear', className)}
      {...(rest as object)}
    >
      {children}
    </Tag>
  );
}
CardItem.displayName = 'CardItem';

export const useMouseEnter = (): MouseEnterCtx => {
  const ctx = useContext(MouseEnterContext);
  if (!ctx) {
    throw new Error('useMouseEnter must be used within CardContainer');
  }
  return ctx;
};
