import { useCallback, useEffect, useRef, useState } from "react";
import { keyframes } from "@emotion/react";
import { IconButton, useTheme } from "@mui/material";
import { ExpandLess } from "@mui/icons-material";

// ==========================================
// Animation
// ==========================================

const myEffect = keyframes`
  0% {
    transform: scale(1);
  }

  50% {
    transform: scale(1.2);
  }

  100% {
    transform: scale(1);
  }
`;

// ==========================================
// Component
// ==========================================

const BackToTop = ({ showBelow = 100 }) => {
  const theme = useTheme();

  const [show, setShow] = useState(false);
  const [strokeOffset, setStrokeOffset] = useState(100);

  const isAnimatingRef = useRef(false);
  const animationRef = useRef(null);
  const previousScrollBehaviorRef = useRef("");

  const radius = 16;
  const circumference = 2 * Math.PI * radius;

  // ==========================================
  // Calculate Scroll Progress
  // ==========================================

  const getScrollProgress = useCallback(() => {
    const scrollPosition = window.scrollY;

    const scrollHeight =
      document.documentElement.scrollHeight - window.innerHeight;

    if (scrollHeight <= 0) {
      return {
        position: scrollPosition,
        percentage: 0,
      };
    }

    const percentage = Math.min(
      100,
      Math.max(0, (scrollPosition / scrollHeight) * 100),
    );

    return {
      position: scrollPosition,
      percentage,
    };
  }, []);

  // ==========================================
  // Scroll Handler
  // ==========================================

  const handleScroll = useCallback(() => {
    // در زمان انیمیشن، خود requestAnimationFrame
    // وضعیت progress را کنترل می‌کند.
    if (isAnimatingRef.current) {
      return;
    }

    const { position, percentage } = getScrollProgress();

    setStrokeOffset(100 - percentage);
    setShow(position > showBelow);
  }, [getScrollProgress, showBelow]);

  // ==========================================
  // Back To Top
  // ==========================================

  const handleClick = useCallback(() => {
    if (isAnimatingRef.current) {
      return;
    }

    const startPosition = window.scrollY;

    // اگر از قبل بالای صفحه هستیم
    if (startPosition <= 0) {
      setStrokeOffset(100);
      setShow(false);
      return;
    }

    isAnimatingRef.current = true;

    const html = document.documentElement;

    // ذخیره وضعیت فعلی
    previousScrollBehaviorRef.current = html.style.scrollBehavior;

    // غیرفعال کردن smooth scroll
    html.style.scrollBehavior = "auto";

    const duration = 1400;
    const startTime = window.performance.now();

    // ========================================
    // Ease In Out
    // ========================================

    const easeInOut = (t) => {
      return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    };

    // ========================================
    // Animation
    // ========================================

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;

      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeInOut(progress);

      const currentPosition = startPosition * (1 - easedProgress);

      // حرکت صفحه
      window.scrollTo(0, currentPosition);

      // ارتفاع واقعی صفحه
      const scrollHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      const scrolledPercentage =
        scrollHeight > 0
          ? Math.min(100, Math.max(0, (currentPosition / scrollHeight) * 100))
          : 0;

      setStrokeOffset(100 - scrolledPercentage);

      // ادامه
      if (progress < 1) {
        animationRef.current = window.requestAnimationFrame(animate);

        return;
      }

      // ========================================
      // Animation Finished
      // ========================================

      window.scrollTo(0, 0);

      setStrokeOffset(100);
      setShow(false);

      isAnimatingRef.current = false;
      animationRef.current = null;

      // برگرداندن scroll behavior
      html.style.scrollBehavior = previousScrollBehaviorRef.current;
    };

    animationRef.current = window.requestAnimationFrame(animate);
  }, []);

  // ==========================================
  // Scroll Listener
  // ==========================================

  useEffect(() => {
    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);

      // لغو animation
      if (animationRef.current !== null) {
        window.cancelAnimationFrame(animationRef.current);
        animationRef.current = null;
      }

      isAnimatingRef.current = false;

      // حتماً scroll behavior را restore کن
      document.documentElement.style.scrollBehavior =
        previousScrollBehaviorRef.current || "";
    };
  }, [handleScroll]);

  // ==========================================
  // Render
  // ==========================================

  return (
    <>
      {show && (
        <IconButton
          size="large"
          onClick={handleClick}
          aria-label="بازگشت به بالای صفحه"
          sx={{
            position: "fixed",
            bottom: "2vh",
            right: 10,

            width: 50,
            height: 50,

            backgroundColor: "transparent",

            color: "primary.main",

            borderRadius: "50%",

            zIndex: 1300,

            "&:hover, &.Mui-focusVisible": {
              animation: `${myEffect} 1.6s ease-in-out`,
            },
          }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 36 36"
            width="100%"
            height="100%"
            style={{
              position: "absolute",
              inset: 0,
              transform: "rotate(-90deg)",
              pointerEvents: "none",
            }}
          >
            {/* Track */}

            <circle
              cx="18"
              cy="18"
              r={radius}
              stroke={theme.interaction.track}
              strokeWidth={2}
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={0}
            />

            {/* Progress */}

            <circle
              cx="18"
              cy="18"
              r={radius}
              stroke="currentColor"
              strokeWidth={2}
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={(circumference * strokeOffset) / 100}
            />
          </svg>

          <ExpandLess />
        </IconButton>
      )}
    </>
  );
};

export default BackToTop;
