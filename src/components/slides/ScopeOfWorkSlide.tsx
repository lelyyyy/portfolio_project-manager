import React from 'react';
import { SlideWrapper } from './SlideWrapper';
import {
  ScopeCheckIcon,
  ScopeDocIcon,
  ScopeListIcon,
  ScopePeopleIcon,
  ScopeSearchIcon,
  SparklePair,
} from './Icons';

export interface ScopeOfWorkData {
  pageNumber: number;
  ariaLabel: string;
  discoveryBullets: React.ReactNode[];
  planningParagraphs?: React.ReactNode[];
  planningBullets?: React.ReactNode[];
  executionIntro: React.ReactNode;
  executionSections: {
    heading: string;
    paragraphs?: React.ReactNode[];
    bullets?: React.ReactNode[];
  }[];
  alignmentParagraphs?: React.ReactNode[];
  alignmentBullets?: React.ReactNode[];
  qcBullets: React.ReactNode[];
  showSparkles?: boolean;
}

export const ScopeOfWorkSlide: React.FC<{ data: ScopeOfWorkData }> = ({ data }) => {
  return (
    <SlideWrapper
      pageNumber={data.pageNumber}
      backgroundColor="#FFF2BD"
      ariaLabel={data.ariaLabel}
    >
      {/* Top Centered Title */}
      <h2
        className="font-serif-pdf italic font-bold text-[#0F3C65] text-center m-0 absolute inset-x-0 uppercase"
        style={{ top: '26px', fontSize: '36px', lineHeight: 1.12 }}
      >
        SCOPE
        <br />
        OF WORK
      </h2>

      {/* Dashed Curved Connector Arrows SVG Layer */}
      <svg
        viewBox="0 0 1280 720"
        className="absolute inset-0 w-[1280px] h-[720px] pointer-events-none"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <marker
            id={`arrow-${data.pageNumber}`}
            viewBox="0 0 10 10"
            refX="7"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 1 1 L 8 5 L 1 9" stroke="#0F3C65" strokeWidth="1.6" fill="none" />
          </marker>
        </defs>

        {/* Left Top -> Left Bottom */}
        <path
          d="M 224 452 C 224 475, 185 478, 185 503"
          stroke="#0F3C65"
          strokeWidth="1.4"
          strokeDasharray="4 4"
          markerEnd={`url(#arrow-${data.pageNumber})`}
        />

        {/* Left Bottom -> Center */}
        <path
          d="M 396 588 C 425 566, 412 505, 452 476"
          stroke="#0F3C65"
          strokeWidth="1.4"
          strokeDasharray="4 4"
          markerEnd={`url(#arrow-${data.pageNumber})`}
        />

        {/* Center -> Right Top */}
        <path
          d="M 825 328 C 852 308, 838 258, 880 245"
          stroke="#0F3C65"
          strokeWidth="1.4"
          strokeDasharray="4 4"
          markerEnd={`url(#arrow-${data.pageNumber})`}
        />

        {/* Right Top -> Right Bottom */}
        <path
          d="M 1094 345 C 1094 372, 1144 372, 1144 395"
          stroke="#0F3C65"
          strokeWidth="1.4"
          strokeDasharray="4 4"
          markerEnd={`url(#arrow-${data.pageNumber})`}
        />
      </svg>

      {/* Extra sparkle accent present on Page 10 */}
      {data.showSparkles && (
        <SparklePair className="absolute top-[318px] left-[842px] w-[42px] h-[36px]" />
      )}

      {/* Left Column: Discovery & Strategic Planning */}
      <div
        className="absolute flex flex-col justify-between"
        style={{ top: '146px', left: '48px', width: '348px', height: '502px' }}
      >
        {/* Product Discovery & Requirement Gathering */}
        <div style={{ border: '1.4px solid #0F3C65', backgroundColor: '#FFF2BD' }}>
          <div
            className="flex items-center justify-between px-[14px] py-[8px] text-[#FFF2BD]"
            style={{ backgroundColor: '#0F3C65' }}
          >
            <h3 className="font-serif-pdf font-normal m-0" style={{ fontSize: '18px', lineHeight: 1.18 }}>
              Product Discovery &amp;
              <br />
              Requirement Gathering
            </h3>
            <ScopeSearchIcon className="w-[22px] h-[22px] shrink-0" />
          </div>
          <div
            className="px-[16px] py-[14px] font-serif-pdf text-[#0F3C65]"
            style={{ fontSize: '14.5px', lineHeight: 1.34 }}
          >
            <ul className="m-0 pl-[16px] list-disc space-y-[6px]">
              {data.discoveryBullets.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Strategic Planning & Scoping */}
        <div style={{ border: '1.4px solid #0F3C65', backgroundColor: '#FFF2BD' }}>
          <div
            className="flex items-center justify-between px-[14px] py-[8px] text-[#FFF2BD]"
            style={{ backgroundColor: '#0F3C65' }}
          >
            <h3 className="font-serif-pdf font-normal m-0" style={{ fontSize: '18px', lineHeight: 1.2 }}>
              Strategic Planning &amp; Scoping
            </h3>
            <ScopeListIcon className="w-[21px] h-[21px] shrink-0" />
          </div>
          <div
            className="px-[16px] py-[14px] font-serif-pdf text-[#0F3C65]"
            style={{ fontSize: '14.5px', lineHeight: 1.35 }}
          >
            {data.planningParagraphs && (
              <div className="space-y-[8px]">
                {data.planningParagraphs.map((p, idx) => (
                  <p key={idx} className="m-0">
                    {p}
                  </p>
                ))}
              </div>
            )}
            {data.planningBullets && (
              <ul className="m-0 pl-[16px] list-disc space-y-[6px]">
                {data.planningBullets.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      {/* Center Column: Project Execution & Operations */}
      <div
        className="absolute"
        style={{ top: '190px', left: '454px', width: '372px' }}
      >
        <div style={{ border: '1.4px solid #0F3C65', backgroundColor: '#FFF2BD' }}>
          <div
            className="flex items-center justify-between px-[14px] py-[8px] text-[#FFF2BD]"
            style={{ backgroundColor: '#0F3C65' }}
          >
            <h3 className="font-serif-pdf font-normal m-0" style={{ fontSize: '18px', lineHeight: 1.2 }}>
              Project Execution &amp; Operations
            </h3>
            <ScopeDocIcon className="w-[21px] h-[21px] shrink-0" />
          </div>
          <div
            className="px-[16px] py-[14px] font-serif-pdf text-[#0F3C65] space-y-[12px]"
            style={{ fontSize: '14.4px', lineHeight: 1.34 }}
          >
            <p className="m-0">{data.executionIntro}</p>
            {data.executionSections.map((sec, idx) => (
              <div key={idx}>
                <div className="font-bold mb-[2px]">{sec.heading}</div>
                {sec.paragraphs?.map((p, pIdx) => (
                  <p key={pIdx} className="m-0">
                    {p}
                  </p>
                ))}
                {sec.bullets && (
                  <ul className="m-0 pl-[16px] list-disc space-y-[3px]">
                    {sec.bullets.map((b, bIdx) => (
                      <li key={bIdx}>{b}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Column: Stakeholder Alignment & Quality Control */}
      <div
        className="absolute flex flex-col justify-between"
        style={{ top: '146px', left: '882px', width: '348px', height: '496px' }}
      >
        {/* Stakeholder & Team Alignment */}
        <div style={{ border: '1.4px solid #0F3C65', backgroundColor: '#FFF2BD' }}>
          <div
            className="flex items-center justify-between px-[14px] py-[8px] text-[#FFF2BD]"
            style={{ backgroundColor: '#0F3C65' }}
          >
            <h3 className="font-serif-pdf font-normal m-0" style={{ fontSize: '18px', lineHeight: 1.2 }}>
              Stakeholder &amp; Team Alignment
            </h3>
            <ScopePeopleIcon className="w-[22px] h-[22px] shrink-0" />
          </div>
          <div
            className="px-[16px] py-[14px] font-serif-pdf text-[#0F3C65]"
            style={{ fontSize: '14.5px', lineHeight: 1.35 }}
          >
            {data.alignmentParagraphs && (
              <div className="space-y-[8px]">
                {data.alignmentParagraphs.map((p, idx) => (
                  <p key={idx} className="m-0">
                    {p}
                  </p>
                ))}
              </div>
            )}
            {data.alignmentBullets && (
              <ul className="m-0 pl-[16px] list-disc space-y-[6px]">
                {data.alignmentBullets.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Quality Control & Risk Mitigation */}
        <div style={{ border: '1.4px solid #0F3C65', backgroundColor: '#FFF2BD' }}>
          <div
            className="flex items-center justify-between px-[14px] py-[8px] text-[#FFF2BD]"
            style={{ backgroundColor: '#0F3C65' }}
          >
            <h3 className="font-serif-pdf font-normal m-0" style={{ fontSize: '18px', lineHeight: 1.18 }}>
              Quality Control &amp;
              <br />
              Risk Mitigation
            </h3>
            <ScopeCheckIcon className="w-[21px] h-[21px] shrink-0" />
          </div>
          <div
            className="px-[16px] py-[14px] font-serif-pdf text-[#0F3C65]"
            style={{ fontSize: '14.5px', lineHeight: 1.35 }}
          >
            <ul className="m-0 pl-[16px] list-disc space-y-[6px]">
              {data.qcBullets.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </SlideWrapper>
  );
};
