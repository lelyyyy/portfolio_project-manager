import React from 'react';
import { SlideWrapper } from './SlideWrapper';

export const Page07ProjectMarketingTools: React.FC = () => {
  return (
    <SlideWrapper
      pageNumber={7}
      backgroundColor="#0F3C65"
      ariaLabel="Page 7: Project Marketing Tools"
    >
      <img
        src="/assets/portfolio/marketing_tools.png"
        alt="Project Marketing Tools"
        draggable={false}
        className="w-full h-full object-cover block select-none"
      />
    </SlideWrapper>
  );
};