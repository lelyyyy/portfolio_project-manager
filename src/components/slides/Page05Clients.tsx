import React from 'react';
import { SlideWrapper } from './SlideWrapper';

interface ClientItem {
    id: number;
    name: string;
    logoSrc: string;
}

const CLIENTS: ClientItem[] = [
    {
        id: 1,
        name: 'Wings Group',
        logoSrc: '/assets/portfolio/wings.svg',
    },
    {
        id: 2,
        name: 'Sunpride',
        logoSrc: '/assets/portfolio/Sunpride.webp',
    },
    {
        id: 3,
        name: 'Australian Independent School (AIS)',
        logoSrc: '/assets/portfolio/aislogo.png',
    },
];

export const Page05Clients: React.FC = () => {
    return (
        <SlideWrapper pageNumber={5} backgroundColor="#0F3C65" ariaLabel="Page 5: Clients">
            {/* Centered Heading */}
            <div
                className="absolute inset-x-0 flex flex-col items-center"
                style={{ top: '26px' }}
            >
                <img
                    src="/assets/portfolio/fontklien.png"
                    alt="Clients & Partners"
                    draggable={false}
                    className="h-auto block select-none"
                    style={{ width: '250px' }}
                />

                <p
                    className="font-source-serif font-light text-[#FAF3D6]/85 mt-[40px] tracking-wide"
                    style={{ fontSize: '15.5px' }}
                >
                    Brands and organizations I have led end-to-end digital delivery such as web revamps, internal platforms, and product launches.
                </p>
            </div>



            {/* 3-Column Client Logo Grid */}
            <div
                className="absolute inset-x-0 flex justify-center"
                style={{ top: '245px' }}
            >
                <div
                    className="grid grid-cols-3 gap-[32px]"
                    style={{ width: '920px' }}
                >
                    {CLIENTS.map((client) => (
                        <div
                            key={client.id}
                            className="flex flex-col items-center justify-center p-[22px]"
                            style={{ height: '290px' }}
                        >
                            {/* Logo Area */}
                            <div className="flex-1 w-full flex items-center justify-center px-[16px]">
                                <img
                                    src={client.logoSrc}
                                    alt={client.name}
                                    draggable={false}
                                    className="max-h-[160px] max-w-[235px] object-contain select-none"
                                />
                            </div>

                            {/* Client Name */}
                            <div className="w-full pt-[14px] flex flex-col items-center text-center">
                                <span
                                    className="font-source-serif font-medium text-[#FAF3D6] leading-tight"
                                    style={{ fontSize: '17px' }}
                                >
                                    {client.name}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </SlideWrapper>
    );
};