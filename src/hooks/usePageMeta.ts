import { useEffect } from 'react';
import { siteConfig } from '../config/siteConfig';

export function usePageMeta(title?: string, description?: string) {
  useEffect(() => {
    document.title = title
      ? `${title} | ${siteConfig.brandNameFa}`
      : siteConfig.seoTitle;

    if (description) {
      const meta = document.querySelector('meta[name="description"]');
      if (meta) {
        meta.setAttribute('content', description);
      }
    }
  }, [title, description]);
}
