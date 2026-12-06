import React from 'react';
import { SlideWrapper } from './SlideWrapper';

export const Page08ProjectSedaap: React.FC = () => {
  return (
    <SlideWrapper
      pageNumber={8}
      backgroundColor="#0F3C65"
      ariaLabel="Page 7: Project BKS"
    >
      <img
        src="/assets/portfolio/bks.png"
        alt="Project Marketing Tools"
        draggable={false}
        className="w-full h-full object-cover block select-none"
      />
    </SlideWrapper>
  );
};