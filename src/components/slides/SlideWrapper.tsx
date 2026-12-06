import React, { useEffect, useRef, useState } from 'react';

interface SlideWrapperProps {
  pageNumber: number;
  backgroundColor: string;
  children: React.ReactNode;
  ariaLabel: string;
}

const BASE_WIDTH = 1280;
const BASE_HEIGHT = 720;

export const SlideWrapper: React.FC<SlideWrapperProps> = ({
  pageNumber,
  backgroundColor,
  children,
  ariaLabel,
}) => {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState<number>(1);

  useEffect(() => {
    const el = outerRef.current;
    if (!el) return;

    const updateScale = () => {
      const width = el.clientWidth;
      if (width > 0) {
        setScale(width / BASE_WIDTH);
      }
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      aria-label={ariaLabel}
      data-page={pageNumber}
      ref={outerRef}
      className="pdf-slide-outer relative w-full overflow-hidden"
      style={{
        aspectRatio: '16 / 9',
        backgroundColor,
      }}
    >
      <div
        className="origin-top-left relative overflow-hidden select-text"
        style={{
          width: `${BASE_WIDTH}px`,
          height: `${BASE_HEIGHT}px`,
          transform: `scale(${scale})`,
          backgroundColor,
        }}
      >
        {children}
      </div>
    </section>
  );
};
