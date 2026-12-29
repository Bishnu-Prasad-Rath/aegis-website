import { useEffect, useState } from 'react';

export function useActiveAnchor(headingIds: string[]) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const key = headingIds.join('|');

  useEffect(() => {
    if (headingIds.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-88px 0px -75% 0px' }
    );

    const elements = headingIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return activeId && headingIds.includes(activeId) ? activeId : (headingIds[0] ?? null);
}
