import { useState, useEffect, useRef } from "react";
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

  // وضعیت انیمیشن
  const isAnimatingRef = useRef(false);

  // شناسه requestAnimationFrame
  const animationRef = useRef(null);

  const radius = 16;
  const circumference = 2 * Math.PI * radius;

  // ==========================================
  // Scroll Handler
  // ==========================================

  const handleScroll = () => {
    // وقتی BackToTop در حال اجراست،
    // خود انیمیشن مسئول حلقه است.
    if (isAnimatingRef.current) {
      return;
    }

    const scrollPosition = window.scrollY;

    const scrollHeight =
      document.documentElement.scrollHeight - window.innerHeight;

    const scrolledPercentage =
      scrollHeight > 0
        ? Math.min(100, Math.max(0, (scrollPosition / scrollHeight) * 100))
        : 0;

    setStrokeOffset(100 - scrolledPercentage);

    setShow(scrollPosition > showBelow);
  };

  // ==========================================
  // Back To Top
  // ==========================================

  const handleClick = () => {
    // جلوگیری از اجرای همزمان دو انیمیشن
    if (isAnimatingRef.current) {
      return;
    }

    const startPosition = window.scrollY;

    // اگر همین الان بالای صفحه هستیم
    if (startPosition <= 0) {
      setStrokeOffset(100);
      setShow(false);
      return;
    }

    // ========================================
    // شروع انیمیشن
    // ========================================

    isAnimatingRef.current = true;

    // ========================================
    // بسیار مهم:
    // Smooth Scroll موجود در CSS را موقتاً خاموش می‌کنیم
    // ========================================

    const html = document.documentElement;

    const previousScrollBehavior = html.style.scrollBehavior;

    html.style.scrollBehavior = "auto";

    // ========================================
    // مدت زمان حرکت
    // ========================================

    const duration = 1400;

    const startTime = performance.now();

    // ========================================
    // Ease In Out
    //
    // ابتدا آرام
    // وسط سریع
    // انتها آرام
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

      // موقعیت فعلی صفحه
      const currentPosition = startPosition * (1 - easedProgress);

      // ======================================
      // حرکت واقعی صفحه
      //
      // بدون smooth
      // ======================================

      window.scrollTo({
        top: currentPosition,
        behavior: "auto",
      });

      // ======================================
      // محاسبه درصد اسکرول
      // ======================================

      const scrollHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      const scrolledPercentage =
        scrollHeight > 0
          ? Math.min(100, Math.max(0, (currentPosition / scrollHeight) * 100))
          : 0;

      // ======================================
      // خالی شدن حلقه
      // ======================================

      setStrokeOffset(100 - scrolledPercentage);

      // ======================================
      // ادامه انیمیشن
      // ======================================

      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animate);

        return;
      }

      // ======================================
      // پایان کامل
      // ======================================

      // ابتدا مطمئن شو دقیقاً صفر هستیم
      window.scrollTo({
        top: 0,
        behavior: "auto",
      });

      // حلقه کاملاً خالی
      setStrokeOffset(100);

      // دکمه را مخفی کن
      setShow(false);

      // پایان انیمیشن
      isAnimatingRef.current = false;

      animationRef.current = null;

      // برگرداندن وضعیت قبلی scroll-behavior
      html.style.scrollBehavior = previousScrollBehavior;
    };

    animationRef.current = requestAnimationFrame(animate);
  };

  // ==========================================
  // Scroll Listener
  // ==========================================

  useEffect(() => {
    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);

      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }

      // در صورت خروج کامپوننت
      document.documentElement.style.scrollBehavior = "";
    };
  }, []);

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
          {/* ========================================
            Scroll Progress SVG
          ======================================== */}

          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 36 36"
            width="100%"
            height="100%"
            style={{
              position: "absolute",
              inset: 0,
              transform: "rotate(-90deg)",
            }}
          >
            {/* ======================================
              Track
            ====================================== */}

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

            {/* ======================================
              Progress
            ====================================== */}

            <circle
              cx="18"
              cy="18"
              r={radius}
              stroke="currentColor"
              strokeWidth={2}
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={(circumference * strokeOffset) / 100}
              style={{
                transition: "none",
              }}
            />
          </svg>

          <ExpandLess />
        </IconButton>
      )}
    </>
  );
};

export default BackToTop;
