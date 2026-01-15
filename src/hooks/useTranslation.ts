import { useTranslation as useI18nTranslation } from 'react-i18next';

// Custom hook with better TypeScript support
export const useTranslation = (namespace?: string) => {
  return useI18nTranslation(namespace);
};

// Specific hooks for each namespace
export const useCommonTranslation = () => useTranslation('common');
export const useCourseTranslation = () => useTranslation('course');
