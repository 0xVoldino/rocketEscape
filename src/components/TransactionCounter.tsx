import React, { memo } from 'react';
import { useEffect, useRef } from 'react';
import { useInView, useMotionValue, useSpring } from 'motion/react';

// CountUp animation component props
interface CountUpProps {
  to: number; // Target number to count to
  from?: number; // Starting number (default: 0)
  direction?: 'up' | 'down'; // Count direction
  delay?: number; // Delay before starting (seconds)
  duration?: number; // Animation duration (seconds)
  className?: string; // CSS class name
  startWhen?: boolean; // Whether to start animation
  separator?: string; // Number separator (e.g., ",")
  onStart?: () => void; // Callback when animation starts
  onEnd?: () => void; // Callback when animation ends
}

// CountUp animation component using motion/react
function CountUp({
  to,
  from = 0,
  direction = 'up',
  delay = 0,
  duration = 2,
  className = '',
  startWhen = true,
  separator = '',
  onStart,
  onEnd
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(direction === 'down' ? to : from);

  // Spring animation settings based on duration
  const damping = 20 + 40 * (1 / duration);
  const stiffness = 100 * (1 / duration);

  const springValue = useSpring(motionValue, {
    damping,
    stiffness
  });

  const isInView = useInView(ref, { once: true, margin: '0px' });

  const getDecimalPlaces = (num: number): number => {
    const str = num.toString();
    if (str.includes('.')) {
      const decimals = str.split('.')[1];
      if (parseInt(decimals) !== 0) {
        return decimals.length;
      }
    }
    return 0;
  };

  const maxDecimals = Math.max(getDecimalPlaces(from), getDecimalPlaces(to));

  useEffect(() => {
    if (ref.current) {
      ref.current.textContent = String(direction === 'down' ? to : from);
    }
  }, [from, to, direction]);

  useEffect(() => {
    if (isInView && startWhen) {
      if (typeof onStart === 'function') {
        onStart();
      }

      const timeoutId = setTimeout(() => {
        motionValue.set(direction === 'down' ? from : to);
      }, delay * 1000);

      const durationTimeoutId = setTimeout(
        () => {
          if (typeof onEnd === 'function') {
            onEnd();
          }
        },
        delay * 1000 + duration * 1000
      );

      return () => {
        clearTimeout(timeoutId);
        clearTimeout(durationTimeoutId);
      };
    }
  }, [isInView, startWhen, motionValue, direction, from, to, delay, onStart, onEnd, duration]);

  useEffect(() => {
    const unsubscribe = springValue.on('change', latest => {
      if (ref.current) {
        const hasDecimals = maxDecimals > 0;

        const options: Intl.NumberFormatOptions = {
          useGrouping: !!separator,
          minimumFractionDigits: hasDecimals ? maxDecimals : 0,
          maximumFractionDigits: hasDecimals ? maxDecimals : 0
        };

        const formattedNumber = Intl.NumberFormat('en-US', options).format(latest);

        ref.current.textContent = separator ? formattedNumber.replace(/,/g, separator) : formattedNumber;
      }
    });

    return () => unsubscribe();
  }, [springValue, separator, maxDecimals]);

  return <span className={className} ref={ref} />;
}

// Transaction counter component props
interface TransactionCounterProps {
  txCount: number; // Current transaction count
  isVisible: boolean; // Whether to show the counter
}

// Transaction counter with animated number display
const TransactionCounter: React.FC<TransactionCounterProps> = memo(({ txCount, isVisible }) => {
  return (
    <div className={`transaction-counter ${isVisible ? 'visible' : 'hidden'}`}>
      <div className="tx-number">
        <CountUp
          from={0}
          to={txCount}
          separator=","
          direction="up"
          duration={1}
          className="count-up-text"
        />
      </div>
      <div className="tx-label">TXS</div>
    </div>
  );
});

export default TransactionCounter;
