import React from 'react';
import { SlideWrapper } from './SlideWrapper';

export const Page09ProjectAquviva: React.FC = () => {
    return (
        <SlideWrapper
            pageNumber={9}
            backgroundColor="#FFF2BD"
            ariaLabel="Page 9: Project Aquviva"
        >
            <img
                src="/assets/portfolio/aquviva.png"
                alt="Project Aquviva"
                draggable={false}
                className="w-full h-full object-cover block select-none"
            />
        </SlideWrapper>
    );
};