'use client';

import { useState, type ReactNode } from 'react';
import { Moon, Sun } from 'lucide-react';

export function FeatureGrid({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');

  return (
    <section id="features" className="product-previews" data-preview-theme={theme} aria-label="咕咕地球功能预览">
      <div className="preview-toolbar">
        <div className="preview-theme" role="group" aria-label="预览外观">
          <button type="button" aria-pressed={theme === 'light'} onClick={() => setTheme('light')}>
            <Sun size={14} aria-hidden="true" /> 日间
          </button>
          <button type="button" aria-pressed={theme === 'dark'} onClick={() => setTheme('dark')}>
            <Moon size={14} aria-hidden="true" /> 暗黑
          </button>
        </div>
      </div>
      <div className="mock-grid">{children}</div>
    </section>
  );
}
