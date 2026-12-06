import React, { useEffect, useState } from 'react';
import { SlideWrapper } from './SlideWrapper';
import {
  ToolAnalyticsIcon,
  ToolClickUpIcon,
  ToolFigmaIcon,
  ToolJiraIcon,
  ToolNotionIcon,
  ToolTrelloIcon,
} from './Icons';

const MOBILE_MEDIA_QUERY = '(max-width: 767px)';

const AboutSlideContent: React.FC<{ isMobile: boolean }> = ({ isMobile }) => {
  const sectionHeadingStyle: React.CSSProperties = {
    fontSize: isMobile ? '24px' : '27px',
    lineHeight: 1.15,
    color: '#FFF2BD',
  };

  const bodyTextStyle: React.CSSProperties = {
    fontSize: isMobile ? '15px' : '15.5px',
    lineHeight: 1.36,
    color: '#FFF2BD',
  };

  return (
    <div
      className={
        isMobile
          ? 'w-full flex flex-col gap-[24px]'
          : 'w-full h-full flex flex-col px-[34px] pt-[26px] pb-[32px]'
      }
    >
      {/* Calligraphic Page Heading */}
      <h2 className={isMobile ? 'm-0 font-normal' : 'm-0 font-normal mb-[52px]'}>
        <span className="sr-only">About Me</span>
        <img
          src="/assets/portfolio/about_me_title.png"
          alt="About Me"
          draggable={false}
          className={
            isMobile
              ? 'h-[62px] w-auto block select-none'
              : 'h-[92px] w-auto block select-none'
          }
        />
      </h2>

      {/* Two-Column Main Layout (Left ~20% Sidebar, Right Remaining Width) */}
      <div
        className={
          isMobile
            ? 'flex flex-col gap-[28px] w-full'
            : 'flex flex-row items-start gap-[52px] w-full'
        }
      >
        {/* Left Sidebar: Profile Information, Portrait & Role Badges (~20% width on desktop) */}
        <aside
          className={
            isMobile
              ? 'w-full flex flex-col items-start'
              : 'w-[20%] shrink-0 flex flex-col'
          }
        >
          <p
            className="font-source-serif font-normal uppercase m-0 mb-[3px]"
            style={{
              fontSize: isMobile ? '13px' : '14px',
              color: '#FFF2BD',
              letterSpacing: '0.02em',
            }}
          >
            MY NAME IS...
          </p>
          <h3
            className="font-source-serif italic font-normal m-0 mb-[14px] whitespace-nowrap"
            style={{
              fontSize: isMobile ? '28px' : '31px',
              color: '#FFF2BD',
              lineHeight: 1.15,
            }}
          >
            Leyli Noor Afifa
          </h3>

          <div
            className={
              isMobile
                ? 'w-[184px] aspect-[294/314] rounded-[18px] overflow-hidden mb-[12px]'
                : 'w-[214px] aspect-[294/314] rounded-[20px] overflow-hidden mb-[14px]'
            }
          >
            <img
              src="/assets/portfolio/foto.png"
              alt="Leyli Noor Afifa portrait"
              className="w-full h-full object-cover block"
            />
          </div>

          {/* Staggered Cream Role Pill Badges */}
          <div
            className={
              isMobile
                ? 'flex flex-col gap-[8px] w-[196px]'
                : 'flex flex-col gap-[9px] w-[214px]'
            }
          >
            <div className="flex justify-start">
              <img
                src="/assets/portfolio/pill_it_project_manager.png"
                alt="IT Project Manager"
                draggable={false}
                className="h-[24px] w-auto block select-none"
              />
            </div>
            <div className="flex justify-end">
              <img
                src="/assets/portfolio/pill_uiux_designer.png"
                alt="UI/UX Designer"
                draggable={false}
                className="h-[24px] w-auto block select-none"
              />
            </div>
            <div className="flex justify-start pl-[28px]">
              <img
                src="/assets/portfolio/pill_product_manager.png"
                alt="Product Manager"
                draggable={false}
                className="h-[24px] w-auto block select-none"
              />
            </div>
          </div>
        </aside>

        {/* Right Section: Introduction + 3-Column Information Grid */}
        <div className={isMobile ? 'w-full min-w-0' : 'flex-1 min-w-0 pr-[8px]'}>
          {/* Introduction Paragraphs */}
          <div
            className="font-source-serif font-normal text-[#FFF2BD] text-justify mb-[28px]"
            style={{
              fontSize: isMobile ? '16px' : '17px',
              lineHeight: isMobile ? 1.4 : 1.35,
            }}
          >
            <p className="m-0 mb-[10px]">
              I am a junior project manager experienced in leading end-to-end digital projects, from
              consumer-facing websites to internal dashboards for high-profile clients.
            </p>
            <p className="m-0">
              Combining strategic planning, stakeholder management, and a strong understanding of
              cross-functional workflows, I focus on translating complex business requirements into
              actionable roadmaps that ensure seamless execution and high-quality digital outcomes.
            </p>
          </div>

          {/* 3-Column Details Grid */}
          <div
            className={
              isMobile
                ? 'grid grid-cols-1 sm:grid-cols-2 gap-x-[24px] gap-y-[26px] text-[#FFF2BD]'
                : 'grid grid-cols-[220px_252px_1fr] gap-x-[30px] text-[#FFF2BD]'
            }
          >
            {/* Column 1: Education & Language */}
            <div className={isMobile ? 'flex flex-col gap-[26px]' : 'flex flex-col gap-[52px]'}>
              <div>
                <h4
                  className="font-source-serif italic font-normal m-0 mb-[10px]"
                  style={sectionHeadingStyle}
                >
                  Education
                </h4>
                <p
                  className="font-source-serif font-semibold m-0 mb-[3px]"
                  style={{
                    fontSize: isMobile ? '15.5px' : '16px',
                    lineHeight: 1.28,
                    color: '#FFF2BD',
                  }}
                >
                  UIN Syarif Hidayatullah
                  <br />
                  Jakarta
                </p>
                <p className="font-source-serif font-light m-0" style={bodyTextStyle}>
                  Information System
                  <br />
                  2023–Present
                </p>
              </div>

              <div>
                <h4
                  className="font-source-serif italic font-normal m-0 mb-[10px]"
                  style={sectionHeadingStyle}
                >
                  Language
                </h4>
                <div className="font-source-serif font-light space-y-[2px]" style={bodyTextStyle}>
                  <p className="m-0">Indonesia (Native)</p>
                  <p className="m-0">English (Upper-Intermediate)</p>
                  <p className="m-0">Mandarin (HSK 2)</p>
                </div>
              </div>
            </div>

            {/* Column 2: Skills & Tools */}
            <div className={isMobile ? 'flex flex-col gap-[26px]' : 'flex flex-col gap-[26px]'}>
              <div>
                <h4
                  className="font-source-serif italic font-normal m-0 mb-[10px]"
                  style={sectionHeadingStyle}
                >
                  Skills
                </h4>
                <ul
                  className="font-source-serif font-light m-0 pl-[17px] list-disc space-y-[2px]"
                  style={bodyTextStyle}
                >
                  <li>Project &amp; Scope Management</li>
                  <li>Project Planning</li>
                  <li>Client &amp; Partner Relations</li>
                  <li>UI/UX Design</li>
                  <li>Software Engineering</li>
                </ul>
              </div>

              <div>
                <h4
                  className="font-source-serif italic font-normal m-0 mb-[12px]"
                  style={sectionHeadingStyle}
                >
                  Tools
                </h4>
                <div className="flex items-center gap-[8px]">
                  <ToolJiraIcon className="w-[30px] h-[30px] shrink-0" />
                  <ToolClickUpIcon className="w-[30px] h-[30px] shrink-0" />
                  <ToolNotionIcon className="w-[30px] h-[30px] shrink-0" />
                  <ToolAnalyticsIcon className="w-[30px] h-[30px] shrink-0" />
                  <ToolFigmaIcon className="w-[30px] h-[30px] shrink-0" />
                  <ToolTrelloIcon className="w-[30px] h-[30px] shrink-0" />
                </div>
              </div>
            </div>

            {/* Column 3: Certifications */}
            <div className={isMobile ? 'sm:col-span-2' : undefined}>
              <h4
                className="font-source-serif italic font-normal m-0 mb-[10px]"
                style={sectionHeadingStyle}
              >
                Certifications
              </h4>
              <ul
                className="font-source-serif font-light m-0 pl-[17px] list-disc space-y-[2px]"
                style={bodyTextStyle}
              >
                <li className="text-justify">
                  Fundamentals of Predictive Project Management{' '}
                  <span className="italic">(Project Management Institute)</span>
                </li>
                <li className="text-justify">
                  Fundamentals of Agile Project Management{' '}
                  <span className="italic">(Project Management Institute)</span>
                </li>
                <li className="text-justify">
                  Basic Python Programming <span className="italic">(Pacmann.ai)</span>
                </li>
                <li className="text-justify">
                  Python for Software Engineering <span className="italic">(Pacmann.ai)</span>
                </li>
                <li className="text-justify">
                  SQL Database Design <span className="italic">(Oracle Academy)</span>
                </li>
                <li className="text-justify">
                  SQL Database Programming <span className="italic">(Oracle Academy)</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const Page02About: React.FC = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia(MOBILE_MEDIA_QUERY);
    const updateMatch = () => setIsMobile(mediaQuery.matches);
    updateMatch();
    mediaQuery.addEventListener('change', updateMatch);
    return () => mediaQuery.removeEventListener('change', updateMatch);
  }, []);

  if (isMobile) {
    return (
      <section
        aria-label="Page 2: About Me"
        data-page={2}
        className="pdf-slide-outer w-full overflow-x-hidden px-[20px] py-[28px]"
        style={{ backgroundColor: '#0F3C65' }}
      >
        <AboutSlideContent isMobile />
      </section>
    );
  }

  return (
    <SlideWrapper pageNumber={2} backgroundColor="#0F3C65" ariaLabel="Page 2: About Me">
      <AboutSlideContent isMobile={false} />
    </SlideWrapper>
  );
};
