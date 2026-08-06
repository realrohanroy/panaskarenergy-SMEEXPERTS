import { motion, type Variants } from 'framer-motion';

interface AnimatedHeadingProps {
  text: string;
  className?: string;
}

export const AnimatedHeading: React.FC<AnimatedHeadingProps> = ({ text, className }) => {
  const lines = text.split('\n');

  const container: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.03, delayChildren: 0.1 },
    },
  };

  const child: Variants = {
    hidden: {
      opacity: 0,
      x: -20,
      transition: {
        type: 'spring',
        damping: 12,
        stiffness: 100,
      },
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        type: 'spring',
        damping: 12,
        stiffness: 100,
      },
    },
  };

  return (
    <motion.h1
      className={className}
      variants={container}
      initial="hidden"
      animate="visible"
    >
      {lines.map((line, lineIndex) => (
        <span key={lineIndex} className="block overflow-hidden">
          {line.split(' ').map((word, wordIndex, array) => (
            <span key={`${lineIndex}-${wordIndex}`} className="inline-block whitespace-nowrap">
              {word.split('').map((char, charIndex) => (
                <motion.span
                  variants={child}
                  key={`${lineIndex}-${wordIndex}-${charIndex}`}
                  className="inline-block"
                >
                  {char}
                </motion.span>
              ))}
              {wordIndex !== array.length - 1 && (
                <motion.span variants={child} className="inline-block">
                  {'\u00A0'}
                </motion.span>
              )}
            </span>
          ))}
        </span>
      ))}
    </motion.h1>
  );
};
