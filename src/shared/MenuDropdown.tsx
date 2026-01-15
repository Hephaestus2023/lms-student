'use client';

import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import React from 'react';

export interface MenuItem {
  label: string;
  icon?: React.ReactNode;
  onClick: () => void;
  disabled?: boolean;
}

type ContentProps = React.ComponentPropsWithoutRef<typeof DropdownMenu.Content>;

interface MenuDropdownProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  items: MenuItem[];

  // Vị trí
  side?: 'top' | 'right' | 'bottom' | 'left';
  align?: 'start' | 'center' | 'end';
  sideOffset?: number;
  alignOffset?: number;

  // Né va chạm
  avoidCollisions?: boolean;
  collisionPadding?: number;

  trigger?: React.ReactNode;
  className?: string;

  // ĐÚNG KIỂU:
  onPointerDownOutside?: ContentProps['onPointerDownOutside'];
  onEscapeKeyDown?: ContentProps['onEscapeKeyDown'];

  contentRef?: React.RefObject<HTMLDivElement>;
}

const MenuDropdown: React.FC<MenuDropdownProps> = ({
  open,
  onOpenChange,
  items,
  side = 'bottom',
  align = 'start',
  sideOffset = 4,
  alignOffset = 0,
  avoidCollisions = true,
  collisionPadding = 6,
  trigger,
  className = 'z-50  rounded-lg shadow-lg py-2 min-w-[180px]',
  onPointerDownOutside,
  onEscapeKeyDown,
  contentRef,
}) => {
  return (
    <DropdownMenu.Root open={open} onOpenChange={onOpenChange}>
      <DropdownMenu.Trigger asChild>
        {trigger ?? <button className="px-3 py-1 rounded bg-gray-700 text-white">Menu</button>}
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          ref={contentRef}
          side={side}
          align={align}
          sideOffset={sideOffset}
          alignOffset={alignOffset}
          avoidCollisions={avoidCollisions}
          collisionPadding={collisionPadding}
          onPointerDownOutside={onPointerDownOutside}
          onEscapeKeyDown={onEscapeKeyDown}
          className={className}
        >
          {items.map((item, idx) => (
            <DropdownMenu.Item
              key={idx}
              disabled={item.disabled}
              onSelect={(e) => {
                e.preventDefault();
                if (!item.disabled) item.onClick();
              }}
              className="w-full flex items-center gap-2 px-3 py-2 text-sm outline-none cursor-pointer hover:bg-gray-100 select-none aria-disabled:opacity-50 aria-disabled:cursor-not-allowed"
            >
              {item.icon}
              <span>{item.label}</span>
            </DropdownMenu.Item>
          ))}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
};

export default MenuDropdown;
