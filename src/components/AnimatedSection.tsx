import React, { useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';

export type AnimationVariant =
  | 'rise'
  | 'fade-up'
  | 'fade-down'
  | 'fade-left'
  | 'fade-right'
  | 'scale'
  | 'blur-in'
  | 'clip-up'
  | 'tilt-rise';

interface AnimatedSectionProps {
  children: React.ReactNode;
  animation?: AnimationVariant;
  delay?: number; // in milliseconds
  className?: string;
  amount?: number | 'some' | 'all';
}

export const EASE_PREMIUM: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const AnimatedSection: React.FC<AnimatedSectionProps> = ({
  children,
  animation = 'rise',
  delay = 0,
  className = '',
  amount = 0.12
}) => {
  const getVariants = () => {
    switch (animation) {
      case 'fade-down':
        return {
          hidden: { opacity: 0, y: -28 },
          visible: { opacity: 1, y: 0 }
        };
      case 'fade-left':
        return {
          hidden: { opacity: 0, x: -36 },
          visible: { opacity: 1, x: 0 }
        };
      case 'fade-right':
        return {
          hidden: { opacity: 0, x: 36 },
          visible: { opacity: 1, x: 0 }
        };
      case 'scale':
        return {
          hidden: { opacity: 0, scale: 0.93, y: 14 },
          visible: { opacity: 1, scale: 1, y: 0 }
        };
      case 'blur-in':
        return {
          hidden: { opacity: 0, filter: 'blur(10px)', y: 16 },
          visible: { opacity: 1, filter: 'blur(0px)', y: 0 }
        };
      case 'clip-up':
        return {
          hidden: { opacity: 0, clipPath: 'inset(14% 0% 0% 0%)', y: 20 },
          visible: { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', y: 0 }
        };
      case 'tilt-rise':
        return {
          hidden: { opacity: 0, y: 34, rotateX: 8, scale: 0.97 },
          visible: { opacity: 1, y: 0, rotateX: 0, scale: 1 }
        };
      case 'rise':
      case 'fade-up':
      default:
        return {
          hidden: { opacity: 0, y: 30 },
          visible: { opacity: 1, y: 0 }
        };
    }
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
      variants={getVariants()}
      transition={{
        duration: 0.7,
        delay: delay / 1000,
        ease: EASE_PREMIUM
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface TextRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export const TextReveal: React.FC<TextRevealProps> = ({
  children,
  delay = 0,
  className = ''
}) => {
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: '105%', opacity: 0 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: 0.72,
          delay: delay / 1000,
          ease: EASE_PREMIUM
        }}
      >
        {children}
      </motion.div>
    </div>
  );
};

interface ParallaxFrameProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  overlay?: React.ReactNode;
}

export const ParallaxFrame: React.FC<ParallaxFrameProps> = ({
  src,
  alt,
  className = '',
  imgClassName = '',
  overlay
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  });

  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1.04, 1.1]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        style={{ y, scale }}
        className={`w-full h-full object-cover will-change-transform ${imgClassName}`}
        referrerPolicy="no-referrer"
      />
      {overlay}
    </div>
  );
};

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  onClick
}) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      className={`relative overflow-hidden ${className}`}
    >
      {/* Subtle reactive radial spotlight */}
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(520px circle at ${mousePos.x}px ${mousePos.y}px, rgba(225, 29, 72, 0.08), transparent 45%)`
        }}
      />
      <div className="relative z-10 h-full flex flex-col justify-between">
        {children}
      </div>
    </motion.div>
  );
};

interface StaggerGridProps {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
}

export const StaggerGrid: React.FC<StaggerGridProps> = ({
  children,
  className = '',
  staggerDelay = 0.09
}) => {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay
          }
        }
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const StaggerItem: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = ''
}) => {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 26, scale: 0.97 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: {
            duration: 0.65,
            ease: EASE_PREMIUM
          }
        }
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const ReadingProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#BE123C] via-[#E11D48] to-amber-500 origin-left z-[60] pointer-events-none"
      style={{ scaleX }}
    />
  );
};
