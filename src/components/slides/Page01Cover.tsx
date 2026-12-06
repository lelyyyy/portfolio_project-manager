import React, { useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import { SlideWrapper } from './SlideWrapper';
import { FolderWithCursor, SparklePair, Star5, Starburst8 } from './Icons';

interface InteractiveStarProps {
  wrapperClassName: string;
  iconClassName?: string;
  delay?: number;
  twinkle?: boolean;
}

const InteractiveStar: React.FC<InteractiveStarProps> = ({
  wrapperClassName,
  iconClassName = 'w-full h-full',
  delay = 0,
  twinkle = false,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [spinCount, setSpinCount] = useState(0);

  return (
    <motion.div
      className={`${wrapperClassName} cursor-pointer select-none`}
      initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.7 }}
      animate={
        shouldReduceMotion
          ? { opacity: 1, scale: 1 }
          : {
              opacity: 1,
              scale: twinkle ? [1, 1.12, 1] : 1,
              rotate: spinCount * 72,
            }
      }
      transition={{
        opacity: { duration: 0.4, delay },
        scale: twinkle
          ? {
              duration: 3.4,
              delay: delay + 0.5,
              repeat: Infinity,
              repeatType: 'reverse',
              ease: 'easeInOut',
            }
          : { type: 'spring', stiffness: 260, damping: 18, delay },
        rotate: { type: 'spring', stiffness: 240, damping: 16 },
      }}
      whileHover={shouldReduceMotion ? undefined : { scale: 1.16, rotate: spinCount * 72 + 18 }}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
      onClick={() => setSpinCount((count) => count + 1)}
    >
      <Star5 className={iconClassName} />
    </motion.div>
  );
};

export const Page01Cover: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [isYearHovered, setIsYearHovered] = useState(false);
  const [folderBounce, setFolderBounce] = useState(0);
  const [ovalPulse, setOvalPulse] = useState(0);

  // Subtle pointer-follow tilt & glint on the central Portfolio oval
  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);
  const smoothX = useSpring(pointerX, { stiffness: 180, damping: 22 });
  const smoothY = useSpring(pointerY, { stiffness: 180, damping: 22 });

  const rotateY = useTransform(smoothX, [0, 1], [-3, 3]);
  const rotateX = useTransform(smoothY, [0, 1], [2.5, -2.5]);
  const glintX = useTransform(smoothX, [0, 1], [15, 85]);
  const glintY = useTransform(smoothY, [0, 1], [15, 85]);
  const glintBackground = useMotionTemplate`radial-gradient(circle at ${glintX}% ${glintY}%, rgba(255, 242, 189, 0.16) 0%, rgba(255, 242, 189, 0) 55%)`;

  const handleOvalMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    pointerX.set((event.clientX - rect.left) / rect.width);
    pointerY.set((event.clientY - rect.top) / rect.height);
  };

  const handleOvalMouseLeave = () => {
    pointerX.set(0.5);
    pointerY.set(0.5);
  };

  return (
    <SlideWrapper pageNumber={1} backgroundColor="#FFF2BD" ariaLabel="Page 1: Cover">
      {/* Thin inset navy frame */}
      <motion.div
        className="absolute pointer-events-none"
        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.99 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        style={{
          top: '21px',
          left: '22px',
          right: '22px',
          bottom: '21px',
          border: '1.5px solid #0F3C65',
        }}
      />

      {/* Corner large stars (clipped at slide boundary) + small accent stars */}
      <InteractiveStar
        wrapperClassName="absolute -top-[56px] -left-[52px] w-[140px] h-[140px]"
        iconClassName="w-full h-full -rotate-[12deg]"
        delay={0.08}
      />
      <InteractiveStar
        wrapperClassName="absolute top-[40px] left-[38px] w-[22px] h-[22px]"
        delay={0.22}
        twinkle
      />

      <InteractiveStar
        wrapperClassName="absolute -top-[34px] -right-[46px] w-[140px] h-[140px]"
        iconClassName="w-full h-full rotate-[16deg]"
        delay={0.12}
      />
      <InteractiveStar
        wrapperClassName="absolute top-[33px] right-[38px] w-[20px] h-[20px]"
        delay={0.28}
        twinkle
      />

      <InteractiveStar
        wrapperClassName="absolute -bottom-[52px] -left-[40px] w-[144px] h-[144px]"
        iconClassName="w-full h-full rotate-[14deg]"
        delay={0.14}
      />
      <InteractiveStar
        wrapperClassName="absolute bottom-[43px] left-[64px] w-[20px] h-[20px]"
        delay={0.34}
        twinkle
      />

      <InteractiveStar
        wrapperClassName="absolute -bottom-[56px] -right-[50px] w-[140px] h-[140px]"
        iconClassName="w-full h-full -rotate-[14deg]"
        delay={0.18}
      />
      <InteractiveStar
        wrapperClassName="absolute bottom-[36px] right-[44px] w-[20px] h-[20px]"
        delay={0.4}
        twinkle
      />

      {/* Decorative hand-drawn sparkles */}
      <motion.div
        className="absolute top-[118px] right-[128px] w-[54px] h-[46px] cursor-pointer"
        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.7 }}
        animate={
          shouldReduceMotion
            ? { opacity: 1, scale: 1 }
            : { opacity: [0.85, 1, 0.85], scale: [1, 1.07, 1] }
        }
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : {
                opacity: { duration: 3.2, delay: 0.3, repeat: Infinity, ease: 'easeInOut' },
                scale: { duration: 3.2, delay: 0.3, repeat: Infinity, ease: 'easeInOut' },
              }
        }
        whileHover={shouldReduceMotion ? undefined : { scale: 1.2, rotate: 10 }}
      >
        <SparklePair className="w-full h-full" />
      </motion.div>

      <motion.div
        className="absolute bottom-[80px] left-[176px] w-[42px] h-[36px] cursor-pointer"
        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.7 }}
        animate={
          shouldReduceMotion
            ? { opacity: 1, scale: 1 }
            : { opacity: [0.85, 1, 0.85], scale: [1, 1.08, 1] }
        }
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : {
                opacity: { duration: 3.8, delay: 0.7, repeat: Infinity, ease: 'easeInOut' },
                scale: { duration: 3.8, delay: 0.7, repeat: Infinity, ease: 'easeInOut' },
              }
        }
        whileHover={shouldReduceMotion ? undefined : { scale: 1.2, rotate: -10 }}
      >
        <SparklePair className="w-full h-full scale-x-[-1]" />
      </motion.div>

      {/* 8-point starburst above-left of the Portfolio oval */}
      <motion.div
        className="absolute top-[210px] left-[311px] w-[72px] h-[72px] cursor-pointer"
        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.6, rotate: -20 }}
        animate={
          shouldReduceMotion
            ? { opacity: 1, scale: 1 }
            : { opacity: 1, scale: [1, 1.06, 1], rotate: 360 }
        }
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : {
                opacity: { duration: 0.45, delay: 0.2 },
                scale: { duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 },
                rotate: { duration: 14, repeat: Infinity, ease: 'linear' },
              }
        }
        whileHover={shouldReduceMotion ? undefined : { scale: 1.2, rotate: 45 }}
        whileTap={shouldReduceMotion ? undefined : { scale: 0.9, rotate: 90 }}
      >
        <Starburst8 className="w-full h-full" />
      </motion.div>

      {/* Central Portfolio Oval Emblem */}
      <div
        className="absolute inset-x-0 top-[268px] flex justify-center"
        style={{ perspective: '900px' }}
      >
        <motion.div
          className="relative flex items-center justify-center rounded-[50%] p-[5px] cursor-pointer"
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 22, delay: 0.1 }}
          whileHover={shouldReduceMotion ? undefined : { scale: 1.015, y: -2 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
          onMouseMove={handleOvalMouseMove}
          onMouseLeave={handleOvalMouseLeave}
          onClick={() => setOvalPulse((count) => count + 1)}
          style={{
            width: '726px',
            height: '188px',
            border: '2px solid #0F3C65',
            backgroundColor: '#FFF2BD',
            boxShadow: '0 10px 22px rgba(15, 60, 101, 0.2)',
            rotateX: shouldReduceMotion ? 0 : rotateX,
            rotateY: shouldReduceMotion ? 0 : rotateY,
          }}
        >
          {/* Subtle ripple ring when clicked */}
          {ovalPulse > 0 && !shouldReduceMotion && (
            <motion.div
              key={ovalPulse}
              className="absolute inset-0 rounded-[50%] pointer-events-none"
              style={{ border: '2px solid #0F3C65' }}
              initial={{ opacity: 0.55, scale: 1 }}
              animate={{ opacity: 0, scale: 1.08 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
            />
          )}

          <div
            className="w-full h-full rounded-[50%] relative overflow-hidden"
            style={{
              background: 'radial-gradient(ellipse at center, #0F3C65 65%, #092845 100%)',
              border: '2px solid #0F3C65',
              boxShadow: 'inset 0 4px 10px rgba(2, 12, 24, 0.45), inset 0 0 12px rgba(2, 12, 24, 0.3)',
            }}
          >
            {/* Interactive soft cursor glint inside the navy oval */}
            {!shouldReduceMotion && (
              <motion.div
                className="absolute inset-0 pointer-events-none"
                style={{ background: glintBackground }}
              />
            )}
          </div>

          {/* Inline SVG filter for crisp #0F3C65 contour where P overlaps the oval border */}
          <svg aria-hidden="true" className="absolute w-0 h-0 pointer-events-none">
            <defs>
              <filter id="portfolio-navy-outline" x="-8%" y="-8%" width="116%" height="116%">
                <feComponentTransfer in="SourceAlpha" result="letterMask">
                  <feFuncA type="linear" slope="8" intercept="-3" />
                </feComponentTransfer>
                <feMorphology in="letterMask" operator="dilate" radius="2.2" result="dilated" />
                <feFlood floodColor="#0F3C65" floodOpacity="1" result="navyColor" />
                <feComposite in="navyColor" in2="dilated" operator="in" result="navyOutline" />
                <feMerge>
                  <feMergeNode in="navyOutline" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
          </svg>

          <h1 className="absolute inset-0 flex items-center justify-center m-0 leading-none z-10 pointer-events-none select-none">
            <span className="sr-only">Portfolio</span>
            <motion.div
              className="flex items-center justify-center pointer-events-none"
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18, ease: 'easeOut' }}
            >
              <img
                src="/assets/portfolio/portfolio_title.png"
                alt="Portfolio"
                draggable={false}
                style={{
                  width: '717px',
                  height: 'auto',
                  maxWidth: 'none',
                  transform: 'translate(-59px, -2px)',
                  filter: 'url(#portfolio-navy-outline)',
                }}
              />
            </motion.div>
          </h1>
        </motion.div>
      </div>

      {/* Stacked 20 / 26 flanked by two 5-point stars */}
      <motion.div
        className="absolute inset-x-0 top-[461px] flex items-center justify-center gap-[18px]"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.28, ease: 'easeOut' }}
      >
        <div
          className="flex items-center justify-center gap-[18px] cursor-default px-2 py-1"
          onMouseEnter={() => setIsYearHovered(true)}
          onMouseLeave={() => setIsYearHovered(false)}
        >
          <motion.div
            animate={
              shouldReduceMotion
                ? undefined
                : { rotate: isYearHovered ? -24 : 0, scale: isYearHovered ? 1.18 : 1 }
            }
            transition={{ type: 'spring', stiffness: 280, damping: 18 }}
          >
            <Star5 className="w-[18px] h-[18px] translate-y-[2px]" />
          </motion.div>

          <div
            className="font-sans-pdf font-extrabold text-[#0F3C65] leading-[0.86] flex flex-col items-center"
            style={{ fontSize: '42px', letterSpacing: '-0.03em' }}
          >
            <motion.span
              animate={shouldReduceMotion ? undefined : { x: isYearHovered ? -12 : -8 }}
              transition={{ type: 'spring', stiffness: 280, damping: 20 }}
            >
              20
            </motion.span>
            <motion.span
              animate={shouldReduceMotion ? undefined : { x: isYearHovered ? 14 : 10 }}
              transition={{ type: 'spring', stiffness: 280, damping: 20 }}
            >
              26
            </motion.span>
          </div>

          <motion.div
            animate={
              shouldReduceMotion
                ? undefined
                : { rotate: isYearHovered ? 24 : 0, scale: isYearHovered ? 1.18 : 1 }
            }
            transition={{ type: 'spring', stiffness: 280, damping: 18 }}
          >
            <Star5 className="w-[18px] h-[18px] translate-y-[2px]" />
          </motion.div>
        </div>
      </motion.div>

      {/* Tilted folder with sparkles & cursor arrow */}
      <motion.button
        type="button"
        aria-label="Go to Project Milku (Page 6)"
        onClick={() => {
          setFolderBounce((count) => count + 1);
          document.querySelector('[data-page="6"]')?.scrollIntoView({ behavior: 'smooth' });
        }}
        className="absolute top-[425px] right-[176px] w-[174px] h-[136px] cursor-pointer bg-transparent border-0 p-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F3C65] rounded-lg"
        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.9, y: 12 }}
        animate={
          shouldReduceMotion
            ? { opacity: 1, scale: 1, y: 0 }
            : {
                opacity: 1,
                scale: 1,
                y: [0, -3, 0],
                rotate: folderBounce % 2 === 1 ? [0, -6, 4, 0] : [0, 5, -3, 0],
              }
        }
        transition={{
          opacity: { duration: 0.45, delay: 0.34 },
          scale: { type: 'spring', stiffness: 240, damping: 18, delay: 0.34 },
          y: { duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 0.8 },
          rotate: { duration: 0.45, ease: 'easeInOut' },
        }}
        whileHover={shouldReduceMotion ? undefined : { scale: 1.06, y: -5, rotate: -3 }}
        whileTap={shouldReduceMotion ? undefined : { scale: 0.94, rotate: 4 }}
      >
        <FolderWithCursor className="w-full h-full" />
      </motion.button>

      {/* Bottom center role badge */}
      <motion.div
        className="absolute inset-x-0 bottom-[38px] flex justify-center"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.4, ease: 'easeOut' }}
      >
        <motion.button
          type="button"
          className="relative overflow-hidden px-[22px] py-[4px] rounded-full font-serif-pdf italic tracking-[0.04em] cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F3C65]"
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  boxShadow: [
                    '0 0 0 rgba(15, 60, 101, 0)',
                    '0 0 14px rgba(15, 60, 101, 0.28)',
                    '0 0 0 rgba(15, 60, 101, 0)',
                  ],
                }
          }
          whileHover={
            shouldReduceMotion
              ? undefined
              : {
                  y: -2,
                  scale: 1.04,
                  backgroundColor: '#0F3C65',
                  color: '#FFF2BD',
                  boxShadow: '0 8px 18px rgba(15, 60, 101, 0.3)',
                }
          }
          whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
          transition={{
            type: 'spring',
            stiffness: 320,
            damping: 22,
            boxShadow: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
          }}
          onClick={() => {
            document.querySelector('[data-page="2"]')?.scrollIntoView({ behavior: 'smooth' });
          }}
          style={{
            fontSize: '21px',
            border: '1.4px solid #0F3C65',
            backgroundColor: '#FFF2BD',
            color: '#0F3C65',
          }}
        >
          {!shouldReduceMotion && (
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 skew-x-[-20deg]"
              style={{
                background:
                  'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.65), transparent)',
              }}
              animate={{ x: ['-100%', '400%'] }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
                repeatDelay: 2.8,
                ease: 'easeInOut',
              }}
            />
          )}
          <span className="relative z-10">JUNIOR PROJECT MANAGER</span>
        </motion.button>
      </motion.div>
    </SlideWrapper>
  );
};
