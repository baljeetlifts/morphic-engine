import { useEffect, useRef } from 'react';

export function useMorphicTelemetry(componentId: string) {
  const clickTimeline = useRef<number[]>([]);

  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      const now = Date.now();
      clickTimeline.current.push(now);
      clickTimeline.current = clickTimeline.current.filter(t => now - t < 1500);

      if (clickTimeline.current.length >= 4) {
        fetch('/api/telemetry/mutate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ elementId: target.id || componentId, eventType: 'rage_click' }),
        }).then(() => {
          window.dispatchEvent(new CustomEvent('morphic-update'));
        }).catch(err => console.error(err));
        clickTimeline.current = [];
      }
    };

    window.addEventListener('click', handleGlobalClick);
    return () => window.removeEventListener('click', handleGlobalClick);
  }, [componentId]);
}
