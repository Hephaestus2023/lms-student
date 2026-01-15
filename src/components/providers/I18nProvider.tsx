'use client';

import { useEffect, useState } from 'react';
import { getI18n, I18nextProvider } from 'react-i18next';
import type { i18n as I18n } from 'i18next';

interface I18nProviderProps {
  children: React.ReactNode;
}

export function I18nProvider({ children }: I18nProviderProps) {
  const [instance, setInstance] = useState<I18n | null>(null);

  useEffect(() => {
    const i18n = getI18n();
    setInstance(i18n);
  }, []);

  if (!instance) {
    return null;
  }

  return <I18nextProvider i18n={instance}>{children}</I18nextProvider>;
}
