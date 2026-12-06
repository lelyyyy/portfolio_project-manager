import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { SlideWrapper } from './SlideWrapper';
import {
  ContactGitHubIcon,
  ContactGmailIcon,
  ContactInstagramIcon,
  ContactLinkedInIcon,
  ContactWhatsAppIcon,
  SparklePair,
  Star5,
  Starburst8,
} from './Icons';

const CONTACT_ITEMS = [
  {
    href: 'tel:+6281290159963',
    label: '(+62)81290159963',
    icon: ContactWhatsAppIcon,
    external: false,
  },
  {
    href: 'https://instagram.com/leylinoff',
    label: 'leylinoff',
    icon: ContactInstagramIcon,
    external: true,
  },
  {
    href: 'https://www.linkedin.com/in/leyli-afifa',
    label: 'www.linkedin.com/in/leyli-afifa',
    icon: ContactLinkedInIcon,
    external: true,
  },
  {
    href: 'mailto:leyliafifa45@gmail.com',
    label: 'leyliafifa45@gmail.com',
    icon: ContactGmailIcon,
    external: false,
  },
  {
    href: 'https://github.com/lelyyyy',
    label: 'github.com/lelyyyy',
    icon: ContactGitHubIcon,
    external: true,
  },
] as const;

const SPARKLES = [
  // Outer navy background sparkles (cream/gold)
  { top: '14%', left: '10%', size: 16, color: '#FFF2BD', delay: 0, duration: 2.6, type: 'star' },
  { top: '26%', right: '11%', size: 14, color: '#FFD97D', delay: 0.7, duration: 3.1, type: 'star' },
  { bottom: '18%', left: '12%', size: 12, color: '#FFF2BD', delay: 1.2, duration: 2.8, type: 'dot' },
  { bottom: '22%', right: '9%', size: 18, color: '#FFF2BD', delay: 0.4, duration: 3.4, type: 'star' },
  // Inside cream folder card (navy/gold minimalist glitter)
  { top: '16%', left: '13%', size: 13, color: '#0F3C65', delay: 0.3, duration: 2.5, type: 'star' },
  { top: '24%', right: '14%', size: 11, color: '#BAA982', delay: 1.0, duration: 2.9, type: 'star' },
  { top: '52%', left: '9%', size: 8, color: '#0F3C65', delay: 0.6, duration: 2.4, type: 'dot' },
  { top: '62%', right: '11%', size: 9, color: '#BAA982', delay: 1.4, duration: 2.7, type: 'dot' },
  { bottom: '14%', left: '18%', size: 14, color: '#0F3C65', delay: 0.9, duration: 3.0, type: 'star' },
] as const;

const SparkleSvg: React.FC<{ size: number; color: string }> = ({ size, color }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M12 1L14.6 9.4L23 12L14.6 14.6L12 23L9.4 14.6L1 12L9.4 9.4L12 1Z"
      fill={color}
    />
  </svg>
);

export const Page12ThankYou: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <SlideWrapper pageNumber={12} backgroundColor="#0F3C65" ariaLabel="Page 12: Thank You & Contact">
      {/* Outer Minimalist Sparkles */}
      {SPARKLES.slice(0, 4).map((s, idx) => (
        <motion.div
          key={`outer-sparkle-${idx}`}
          className="absolute pointer-events-none select-none"
          style={{
            top: 'top' in s ? s.top : undefined,
            bottom: 'bottom' in s ? s.bottom : undefined,
            left: 'left' in s ? s.left : undefined,
            right: 'right' in s ? s.right : undefined,
          }}
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  opacity: [0.25, 1, 0.25],
                  scale: [0.75, 1.25, 0.75],
                  rotate: s.type === 'star' ? [0, 20, 0] : 0,
                }
          }
          transition={{
            duration: s.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: s.delay,
          }}
        >
          {s.type === 'star' ? (
            <SparkleSvg size={s.size} color={s.color} />
          ) : (
            <div
              className="rounded-full"
              style={{
                width: s.size,
                height: s.size,
                backgroundColor: s.color,
                boxShadow: `0 0 10px ${s.color}`,
              }}
            />
          )}
        </motion.div>
      ))}

      {/* Folder Tab */}
      <motion.div
        className="absolute"
        style={{
          top: '76px', left: '227px', width: '258px', height: '92px',
          backgroundColor: '#BAA982', borderTopLeftRadius: '26px', borderTopRightRadius: '30px',
          clipPath: 'polygon(0 0, 74% 0, 100% 100%, 0 100%)',
        }}
        initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
      />

      {/* Stacked Paper Sheets */}
      <motion.div
        className="absolute rounded-t-[26px]"
        style={{ top: '134px', left: '234px', width: '812px', height: '40px', backgroundColor: '#D6D6D6' }}
        initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.45, delay: 0.06, ease: 'easeOut' }}
      />
      <motion.div
        className="absolute rounded-t-[26px]"
        style={{ top: '140px', left: '231px', width: '818px', height: '40px', backgroundColor: '#ECECEC' }}
        initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.45, delay: 0.12, ease: 'easeOut' }}
      />
      <motion.div
        className="absolute rounded-t-[26px]"
        style={{ top: '146px', left: '228px', width: '824px', height: '40px', backgroundColor: '#FFFFFF' }}
        initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.45, delay: 0.18, ease: 'easeOut' }}
      />

      {/* Main Cream Folder Card */}
      <motion.div
        className="absolute flex flex-col items-center rounded-[28px]"
        style={{
          top: '154px', left: '227px', width: '826px', height: '466px',
          backgroundColor: '#FFF2BD', boxShadow: '0 22px 45px rgba(0, 0, 0, 0.45)',
        }}
        initial={shouldReduceMotion ? false : { opacity: 0, y: 24, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' }}
      >
        {/* Inner Minimalist Glitter & Sparkles */}
        {SPARKLES.slice(4).map((s, idx) => (
          <motion.div
            key={`inner-sparkle-${idx}`}
            className="absolute pointer-events-none select-none"
            style={{
              top: 'top' in s ? s.top : undefined,
              bottom: 'bottom' in s ? s.bottom : undefined,
              left: 'left' in s ? s.left : undefined,
              right: 'right' in s ? s.right : undefined,
            }}
            animate={
              shouldReduceMotion
                ? undefined
                : {
                    opacity: [0.2, 0.9, 0.2],
                    scale: [0.7, 1.2, 0.7],
                    rotate: s.type === 'star' ? [0, -18, 0] : 0,
                  }
            }
            transition={{
              duration: s.duration,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: s.delay,
            }}
          >
            {s.type === 'star' ? (
              <SparkleSvg size={s.size} color={s.color} />
            ) : (
              <div
                className="rounded-full"
                style={{
                  width: s.size,
                  height: s.size,
                  backgroundColor: s.color,
                  boxShadow: `0 0 8px ${s.color}`,
                }}
              />
            )}
          </motion.div>
        ))}

        {/* Starbursts */}
        <motion.img
          src="/assets/portfolio/Union.png"
          alt=""
          draggable={false}
          className="absolute top-[22px] left-[24px] w-[52px] h-[52px] object-contain select-none cursor-pointer"
          animate={shouldReduceMotion ? undefined : { rotate: [0, 8, -4, 0], scale: [1, 1.05, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          whileHover={shouldReduceMotion ? undefined : { rotate: 45, scale: 1.15 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.9, rotate: -15 }}
        />
        <motion.img
          src="/assets/portfolio/Union2.png"
          alt=""
          draggable={false}
          className="absolute bottom-[24px] right-[26px] w-[56px] h-[56px] object-contain select-none cursor-pointer"
          animate={shouldReduceMotion ? undefined : { rotate: [0, -8, 4, 0], scale: [1, 1.06, 1] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          whileHover={shouldReduceMotion ? undefined : { rotate: -45, scale: 1.15 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.9, rotate: 15 }}
        />

        {/* "Thank You" Image Heading + Sparkles */}
        <div className="relative mt-[54px] -mb-[14px] flex items-center justify-center">
          <motion.img
            src="/assets/portfolio/bintang.png"
            alt=""
            draggable={false}
            className="w-[40px] h-[34px] -mr-[6px] translate-y-[26px] object-contain select-none pointer-events-none"
            animate={shouldReduceMotion ? undefined : { y: [26, 21, 26], rotate: [0, -6, 0], opacity: [0.85, 1, 0.85] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.img
            src="/assets/portfolio/thank_you.png"
            alt="Thank You"
            draggable={false}
            className="h-auto block select-none pointer-events-none"
            style={{ width: '430px' }}
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.92, y: 10 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.28, type: 'spring', stiffness: 200, damping: 18 }}
          />
          <motion.img
            src="/assets/portfolio/star.png"
            alt=""
            draggable={false}
            className="w-[44px] h-[38px] ml-[4px] -translate-y-[24px] object-contain select-none pointer-events-none"
            animate={shouldReduceMotion ? undefined : { y: [-24, -29, -24], rotate: [0, 8, 0], scale: [1, 1.08, 1] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
          />
        </div>

        {/* "Looking Forward to Connect With You!" Image + Pointer */}
        <div className="relative w-[380px] h-[74px] mb-[18px] flex items-center justify-center">
          <motion.img
            src="/assets/portfolio/fonts.png"
            alt="Looking Forward to Connect With You!"
            draggable={false}
            className="h-auto block select-none pointer-events-none"
            style={{ width: '335px' }}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: 0.35, ease: 'easeOut' }}
          />
          <motion.img
            src="/assets/portfolio/mouse.png"
            alt=""
            draggable={false}
            className="absolute top-[48px] right-[32px] w-[45px] h-[55px] object-contain select-none pointer-events-none"
            animate={shouldReduceMotion ? undefined : { y: [0, -5, 0], x: [0, -3, 0], rotate: [0, -4, 0] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
          />
        </div>

        {/* Contact Details List */}
        <address className="not-italic flex flex-col gap-[6px] font-serif-pdf text-[#0F3C65]" style={{ fontSize: '15px' }}>
          {CONTACT_ITEMS.map(({ href, label, icon: Icon, external }, index) => (
            <motion.a
              key={href}
              href={href}
              target={external ? '_blank' : undefined}
              rel={external ? 'noopener noreferrer' : undefined}
              className="group flex items-center gap-[10px] text-[#0F3C65] no-underline rounded-full px-3 py-1 -mx-3 transition-colors duration-200 hover:bg-[#0F3C65]/10"
              initial={shouldReduceMotion ? false : { opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.35, delay: 0.38 + index * 0.06, ease: 'easeOut' }}
              whileHover={shouldReduceMotion ? undefined : { x: 6 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
            >
              <Icon className="w-[18px] h-[18px] shrink-0 transition-transform duration-200 group-hover:scale-115 group-hover:-rotate-6" />
              <span className="group-hover:underline">{label}</span>
              <span
                aria-hidden="true"
                className="ml-auto text-xs opacity-0 -translate-x-1 transition-all duration-200 group-hover:opacity-75 group-hover:translate-x-0"
              >
                →
              </span>
            </motion.a>
          ))}
        </address>
      </motion.div>
    </SlideWrapper>
  );
};