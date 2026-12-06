import React from 'react';
import { SlideWrapper } from './SlideWrapper';

export const Page10ProjectIDMP: React.FC = () => {
    return (
        <SlideWrapper
            pageNumber={10}
            backgroundColor="#0F3C65"
            ariaLabel="Page 10: Project IDMP"
        >
            <img
                src="/assets/portfolio/idmp.png"
                alt="Project IDMP"
                draggable={false}
                className="w-full h-full object-cover block select-none"
            />
        </SlideWrapper>
    );
};