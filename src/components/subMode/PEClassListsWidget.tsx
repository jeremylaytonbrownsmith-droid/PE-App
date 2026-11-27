import { useEffect, useRef } from 'react';

/**
 * Embeds the teacher's self-contained "PE Class Lists and Groups" tool - class rosters by
 * A/B/C/D rotation day, student search, and random small-group maker. It's served as static
 * CSS/JS (public/pe-class-lists-widget.css|js) rather than inlined here, since the widget's own
 * script is full of JS template literals that would conflict with a TS template-literal string.
 * It manages its own DOM (#egc) and state (localStorage) independently of React.
 */
export function PEClassListsWidget() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const div = document.createElement('div');
    div.id = 'egc';
    container.appendChild(div);

    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = '/pe-class-lists-widget.css';
    container.appendChild(link);

    const script = document.createElement('script');
    script.src = '/pe-class-lists-widget.js';
    container.appendChild(script);

    return () => {
      container.innerHTML = '';
    };
  }, []);

  return <div ref={containerRef} />;
}
