import React from 'react';
import { SlideWrapper } from './SlideWrapper';
import { GdgLogo } from './Icons';

export const Page04CommunityExperience: React.FC = () => {
  return (

    <SlideWrapper pageNumber={4} backgroundColor="#0F3C65" ariaLabel="Page 4: Community Experience">

      {/* Centered Calligraphic Image Heading */}
      <div
        className="absolute inset-x-0 flex justify-center"
        style={{ top: '30px' }}
      >
        <img
          src="/assets/portfolio/community_experience.png"
          alt="Community Experience"
          draggable={false}
          className="h-auto block select-none"
          style={{ width: '700px' }}
        />
      </div>

      {/* Dotted Chevron Connector Line & Two Cream Circle Nodes */}
      <svg
        viewBox="0 0 1280 90"
        className="absolute top-[130px] left-0 w-[1280px] h-[90px] pointer-events-none"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M366 46 L640 16 L914 46"
          stroke="#FFF2BD"
          strokeWidth="1.6"
          strokeDasharray="3 4"
          strokeOpacity="0.85"
        />
        <circle cx="366" cy="46" r="13.5" fill="#FFF2BD" />
        <circle cx="914" cy="46" r="13.5" fill="#FFF2BD" />
      </svg>

      {/* Left Community Card */}
      <div className="absolute" style={{ top: '200px', left: '179px', width: '374px' }}>
        <div style={{ border: '1px solid rgba(255, 242, 189, 0.38)' }}>
          {/* Header */}
          <div
            className="flex items-center gap-[12px] px-[14px] py-[8px]"
            style={{ backgroundColor: '#FFF2BD' }}
          >
            <GdgLogo className="w-[46px] h-[26px] shrink-0" />
            <div className="font-source-serif text-[#0F3C65] leading-[1.22]" style={{ fontSize: '15.5px' }}>
              <div className="font-medium">Google Developer Group on Campus</div>
              <div className="font-medium">UIN Jakarta</div>
            </div>
          </div>


          {/* Role & Dates */}
          <div
            className="py-[7px] px-[12px] flex items-center justify-center"
            style={{ borderBottom: '1px solid rgba(255, 242, 189, 0.38)' }}
          >
            <span className="font-serif-pdf italic text-[#FAF3D6]" style={{ fontSize: '16.5px' }}>
              UI/UX + PM Staff
            </span>
            <span className="mx-[10px] text-[#FFF2BD]/50" style={{ fontSize: '16.5px' }}>
              |
            </span>
            <span className="font-serif-pdf text-[#7892AD]" style={{ fontSize: '15.5px' }}>
              2025–Present
            </span>
          </div>

          {/* Bullets */}
          <div className="px-[22px] py-[16px]" style={{ height: '274px' }}>
            <ul
              className="font-source-serif font-light text-[#FAF3D6] text-justify m-0 pl-[16px] list-disc space-y-[4px]"
              style={{ fontSize: '14px', lineHeight: 1.36 }}
            >
              <li>
                Served as Project Officer for the Weekly UI/UX Class, overseeing planning, execution,
                and evaluation of a semi-bootcamp program for 90+ participants.
              </li>
              <li>
                Managed class operations, curriculum assets, mentor coordination, and attendance
                tracking, ensuring 100% completion of weekly deliverables.
              </li>
              <li>
                Monitored participant engagement and final project progress, contributing to &gt;85%
                retention and &gt;90% project completion rates.
              </li>
            </ul>
          </div>
        </div>

        {/* Skill Labels Image below Left Card */}
        <div className="mt-[14px] flex justify-center">
          <img
            src="/assets/portfolio/left_square.png"
            alt="Project Management, Product Management, UI/UX Design, Stakeholder Management"
            draggable={false}
            className="w-full h-auto block select-none"
          />
        </div>
      </div>

      {/* Right Community Card */}
      <div className="absolute" style={{ top: '200px', left: '727px', width: '374px' }}>
        <div style={{ border: '1px solid rgba(255, 242, 189, 0.38)' }}>
          {/* Header */}
          <div
            className="flex items-center gap-[12px] px-[14px] py-[8px]"
            style={{ backgroundColor: '#FFF2BD' }}
          >
            <GdgLogo className="w-[46px] h-[26px] shrink-0" />
            <div className="font-source-serif text-[#0F3C65] leading-[1.22]" style={{ fontSize: '15.5px' }}>
              <div className="font-medium">Google Developer Group on Campus</div>
              <div className="font-medium">UIN Jakarta</div>
            </div>
          </div>

          {/* Role & Dates */}
          <div
            className="py-[7px] px-[12px] flex items-center justify-center"
            style={{ borderBottom: '1px solid rgba(255, 242, 189, 0.38)' }}
          >
            <span className="font-serif-pdf italic text-[#FAF3D6]" style={{ fontSize: '16.5px' }}>
              Community Engagement Staff
            </span>
            <span className="mx-[8px] text-[#FFF2BD]/50" style={{ fontSize: '16.5px' }}>
              |
            </span>
            <span className="font-serif-pdf text-[#7892AD]" style={{ fontSize: '15.5px' }}>
              2024 -2025
            </span>
          </div>

          {/* Bullets */}
          <div className="px-[22px] py-[16px]" style={{ height: '274px' }}>
            <ul
              className="font-source-serif font-light text-[#FAF3D6] text-justify m-0 pl-[16px] list-disc space-y-[4px]"
              style={{ fontSize: '14px', lineHeight: 1.34 }}
            >
              <li>
                Organized and executed 5+ community engagement programs, fostering stronger member
                connections and collaboration.
              </li>
              <li>
                Managed WhatsApp and Discord communities with 100+ weekly active engagements
              </li>
              <li>
                Coordinated member onboarding and engagement initiatives, contributing to a retention
                rate of over 60% .
              </li>
              <li>
                Collaborated with cross-functional teams to develop engagement strategies and
                feedback initiatives, achieving an average member satisfaction score (NPS) of
                8.5/10.
              </li>
            </ul>
          </div>
        </div>

        {/* Skill Labels Image below Right Card */}
        <div className="mt-[14px] flex justify-center">
          <img
            src="/assets/portfolio/right_square.png"
            alt="Customer Experience, Stakeholder Relations, Community Management, Event Management"
            draggable={false}
            className="w-full h-auto block select-none"
          />
        </div>
      </div>
    </SlideWrapper>
  );
};