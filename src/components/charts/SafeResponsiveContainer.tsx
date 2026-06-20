import { useState, useEffect, useRef, type ReactElement } from 'react';
import { ResponsiveContainer } from 'recharts';

interface SafeResponsiveContainerProps {
  children: ReactElement;
}

export default function SafeResponsiveContainer({ children }: SafeResponsiveContainerProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const node = wrapperRef.current;
    if (!node) return;

    const measure = () => {
      const { width, height } = node.getBoundingClientRect();
      if (width > 0 && height > 0) {
        setSize({ width: Math.floor(width), height: Math.floor(height) });
      }
    };

    measure();
    const observer = new ResizeObserver(() => requestAnimationFrame(measure));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={wrapperRef} className="h-full w-full min-h-0 min-w-0">
      {size.width > 0 && size.height > 0 ? (
        <ResponsiveContainer width={size.width} height={size.height} debounce={50}>
          {children}
        </ResponsiveContainer>
      ) : (
        <div className="flex h-full items-center justify-center">
          <div className="h-8 w-8 animate-pulse rounded-full bg-red-200/60" />
        </div>
      )}
    </div>
  );
}
