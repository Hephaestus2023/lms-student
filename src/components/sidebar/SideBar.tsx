'use client';

import { Book, PanelRightOpen, PanelRightClose } from 'lucide-react';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCommonTranslation } from '@/hooks/useTranslation';

const navigation = [{ name: 'courses', href: '/courses', icon: Book }];

const Sidebar = () => {
  const [collapsed, setSidebarCollapsed] = useState(true);
  const pathname = usePathname();
  const { t: tCommon } = useCommonTranslation();

  const handleToggleSidebar = () => setSidebarCollapsed((s) => !s);

  return (
    <aside
      className={`relative flex flex-col h-[calc(100vh-3.5rem)] overflow-hidden
                  backdrop-blur-md bg-glass shadow-xl transition-all duration-300 z-30
                  ${collapsed ? 'w-20' : 'w-80'}`}
    >
      <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar">
        {/* Navigation */}
        <nav className="p-3 space-y-2 h-full">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`group hover:text-[#3b81fb] relative flex items-center space-x-3 px-3 py-2.5 rounded-xl overflow-hidden transition-all duration-300 ease-in-out
                ${
                  pathname === item.href
                    ? 'bg-theme-secondary text-theme-secondary shadow-lg'
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                }`}
            >
              <item.icon
                className={`w-5 h-5 shrink-0 transform transition-transform duration-300 ${
                  pathname === item.href ? 'text-white' : 'text-theme-primary'
                } ${collapsed ? 'mx-auto' : ''}`}
              />
              {!collapsed && (
                <span
                  className={`font-medium truncate transition-all duration-500 ${
                    pathname === item.href ? 'text-white' : 'text-theme-primary'
                  }`}
                >
                  {tCommon(`sidebar.${item.name}`)}
                </span>
              )}
            </Link>
          ))}
        </nav>

        {/* ===== Toggle sidebar ===== */}
        <div className="sticky bottom-0 inset-x-0 z-10 bg-white/40 backdrop-blur border-t border-gray-200">
          <div className={`py-2 px-4 w-full flex ${collapsed ? 'justify-center' : 'justify-end'} items-center`}>
            <button
              onClick={handleToggleSidebar}
              className="inline-flex items-center justify-center p-2 rounded-md hover:bg-white/20 transition"
              aria-label={collapsed ? 'Open sidebar' : 'Collapse sidebar'}
            >
              {!collapsed ? <PanelRightOpen /> : <PanelRightClose />}
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
