import React from 'react';
import { SlideWrapper } from './SlideWrapper';

export const Page03WorkExperience: React.FC = () => {
  return (
    <SlideWrapper pageNumber={3} backgroundColor="#0F3C65" ariaLabel="Page 3: Work Experience">
      {/* Calligraphic Heading */}
      <h2
        className="absolute m-0 font-normal"
        style={{
          top: '32px',
          left: '62px',
        }}
      >
        <span className="sr-only">Work Experience</span>
        <img
          src="/assets/portfolio/work_exp_title.png"
          alt="Work Experience"
          draggable={false}
          className="h-[96px] w-auto block select-none"
        />
      </h2>

      {/* Main Experience Card */}
      <div
        className="absolute"
        style={{
          top: '176px',
          left: '68px',
          width: '718px',
        }}
      >
        {/* Top Cream Header + Role & Date Sub-header */}
        <div style={{ width: '380px' }}>
          <span className="sr-only">Noohtify Digital Agency — Project Manager Intern | 2026–Present</span>
          <img
            src="/assets/portfolio/work_exp_header.png"
            alt="Noohtify — Project Manager Intern | 2026–Present"
            draggable={false}
            className="w-full h-auto block select-none"
          />
        </div>

        {/* Experience Bullet List with Cream Border Frame */}
        <div className="relative px-[24px] py-[16px]" style={{ minHeight: '223px' }}>
          <img
            src="/assets/portfolio/border.png"
            alt=""
            aria-hidden="true"
            draggable={false}
            className="absolute inset-0 w-full h-full pointer-events-none select-none"
          />
          <ul
            className="relative z-10 font-source-serif font-light text-[#FFF2BD] m-0 pl-[18px] list-disc space-y-[6px]"
            style={{ fontSize: '14.5px', lineHeight: 1.38 }}
          >
            <li>
              Entrusted as the hands-on Project Manager for high-profile client accounts under Wings
              Group, to lead digital initiatives for major consumer brands including Milku and Bumbu
              Kaldu Sedaap.
            </li>
            <li>
              Spearheaded the system maintenance and operational backlog management for an internal
              Marketing Tools dashboard, coordinating technical workflows for Snowflake data
              integration.
            </li>
            <li>
              Managed project backlogs, and cross-functionally led UI/UX, development, and QA teams
              to ensure all deliverables aligned with client requirements.
            </li>
            <li>
              Maintained client-agency relationships by acting as the primary point of contact for
              project tracking, risk mitigation, and regular timeline updates.
            </li>
          </ul>
        </div>
      </div>

      {/* Right Visual Collage (Blurred Dashboard + Desk Photo + Starburst) */}
      <div
        className="absolute"
        style={{
          top: '268px',
          left: '786px',
          width: '438px',
          height: '226px',
        }}
      >
        <img
          src="/assets/portfolio/dashboard_bg.jpg"
          alt="Internal marketing tools dashboard preview"
          className="w-full h-full object-cover block"
        />
        <img
          src="/assets/portfolio/leyli_desk.jpg"
          alt="Leyli Noor Afifa working at Noohtify Digital Agency"
          className="absolute object-cover shadow-[0_8px_22px_rgba(0,0,0,0.45)]"
          style={{
            top: '59px',
            left: '122px',
            width: '202px',
            height: '120px',
          }}
        />
        <img
          src="/assets/portfolio/starburst_p3.png"
          alt=""
          aria-hidden="true"
          className="absolute pointer-events-none"
          style={{
            right: '-36px',
            bottom: '-42px',
            width: '84px',
            height: '84px',
          }}
        />
      </div>

      {/* Skill Pill Badges Below Left Card */}
      <div className="absolute" style={{ top: '516px', left: '68px', width: '550px' }}>        <span className="sr-only">
        Project Management, Scope Management, Stakeholder Management, Waterfall, Resource Allocation, Agile, Risk Management
      </span>
        <img
          src="/assets/portfolio/work_exp_pills.png"
          alt="Skills: Project Management, Scope Management, Stakeholder Management, Waterfall, Resource Allocation, Agile, Risk Management"
          draggable={false}
          className="w-full h-auto block select-none"
        />
      </div>
    </SlideWrapper>
  );
};
