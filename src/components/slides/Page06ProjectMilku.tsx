import React from 'react';
import { SlideWrapper } from './SlideWrapper';

export const Page06ProjectMilku: React.FC = () => {
  return (
    <SlideWrapper
      pageNumber={6}
      backgroundColor="#0F3C65"
      ariaLabel="Page 6: Project Milku"
    >
      <img
        src="/assets/portfolio/milku.png"
        alt="Project Milku"
        draggable={false}
        className="w-full h-full object-cover block select-none"
      />
    </SlideWrapper>
  );
};