import React from 'react';
import { SlideWrapper } from './SlideWrapper';

export const Page11ProjectAIS: React.FC = () => {
    return (
        <SlideWrapper
            pageNumber={11}
            backgroundColor="#0F3C65"
            ariaLabel="Page 10: Project AIS"
        >
            <img
                src="/assets/portfolio/ais.png"
                alt="Project AIS"
                draggable={false}
                className="w-full h-full object-cover block select-none"
            />
        </SlideWrapper>
    );
};