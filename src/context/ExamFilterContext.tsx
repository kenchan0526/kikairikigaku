import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { EXAM_FILTER_STORAGE_KEY } from '../config/siteConfig';
import type { ExamFilterMode } from '../types/content';

function readStoredExamFilter(): ExamFilterMode {
  try {
    const raw = window.localStorage.getItem(EXAM_FILTER_STORAGE_KEY);
    if (raw === 'midterm' || raw === 'final' || raw === 'all') return raw;
    return 'all';
  } catch {
    return 'all';
  }
}

function writeStoredExamFilter(mode: ExamFilterMode): void {
  try {
    window.localStorage.setItem(EXAM_FILTER_STORAGE_KEY, mode);
  } catch {
    // プライベートブラウズ等でストレージ書込不可の場合は無視
  }
}

interface ExamFilterContextValue {
  examFilter: ExamFilterMode;
  setExamFilter: (mode: ExamFilterMode) => void;
}

const ExamFilterContext = createContext<ExamFilterContextValue | undefined>(
  undefined
);

export const ExamFilterProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [examFilter, setExamFilterState] = useState<ExamFilterMode>(() =>
    readStoredExamFilter()
  );

  useEffect(() => {
    writeStoredExamFilter(examFilter);
  }, [examFilter]);

  const setExamFilter = useCallback((mode: ExamFilterMode) => {
    setExamFilterState(mode);
  }, []);

  const value = useMemo<ExamFilterContextValue>(
    () => ({ examFilter, setExamFilter }),
    [examFilter, setExamFilter]
  );

  return (
    <ExamFilterContext.Provider value={value}>
      {children}
    </ExamFilterContext.Provider>
  );
};

export function useExamFilter(): ExamFilterContextValue {
  const ctx = useContext(ExamFilterContext);
  if (!ctx) {
    throw new Error('useExamFilter must be used within an ExamFilterProvider');
  }
  return ctx;
}
